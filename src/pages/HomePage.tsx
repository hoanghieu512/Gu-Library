import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon, IonContent, useIonViewWillEnter,
} from '@ionic/react';
import { add, chevronForward } from 'ionicons/icons';

import { useHistory } from 'react-router-dom';
import { App } from '@capacitor/app';
import SyncPill from '../components/SyncPill';
import SearchShortcut from '../components/SearchShortcut';
import ContinueReadingCard from '../components/ContinueReadingCard';
import MonShelf from '../components/MonShelf';
import SeasonDecor from '../season/SeasonDecor';
import ReadingListSheet from '../reading/ReadingListSheet';
import CreateFolderModal from '../components/CreateFolderModal';
import RenameModal from '../components/RenameModal';
import DeleteFolderConfirm, { type DeleteTarget } from '../components/DeleteFolderConfirm';
import ColorPickerSheet from '../components/ColorPickerSheet';
import { useSyncStatus } from '../sync/useSyncStatus';
import { listMon, createMon, setMonColor } from '../storage/repo';
import { monColor } from '../lib/monColor';
import { UNFILED } from '../import/prefix';
import { renameFolder } from '../storage/folderRepo';
import { getRootUri } from '../storage/repo';
import type { ReadingItem } from '../reading/store';
import { listReading, removeReading } from '../reading/store';
import { migrateOnce } from '../reading/migrate';
import type { Mon } from '../storage/types';
import { onKhoChanged } from '../lib/khoEvents';
import { useGuToast } from '../lib/useGuToast';
import { countPrintFlagged } from '../print/printRepo';
import { encodeUriParam } from '../storage/uriParam';
import { perfColdReady, afterPaint } from '../perf/perf';
import { invalidateKho } from '../storage/khoSnapshot';
import { KhoUnreadableError } from '../plugins/khoUnreadable';
import { markHomeReady } from '../opening/homeReady';
import KhoUnreadableNotice from '../components/KhoUnreadableNotice';

export default function HomePage() {
  const history = useHistory();
  const { light } = useSyncStatus();
  const [mons, setMons] = useState<Mon[]>([]);
  const [hasRoot, setHasRoot] = useState<boolean | null>(null);
  const [reading, setReading] = useState<ReadingItem[]>([]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [createMonOpen, setCreateMonOpen] = useState(false);
  const [renameMon, setRenameMon] = useState<Mon | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [colorMon, setColorMon] = useState<Mon | null>(null);
  const { toastResult, node: toastNode } = useGuToast();
  const [printCount, setPrintCount] = useState(0);
  // Tăng mỗi reload → ép MonCard đếm lại số tài liệu (summarizeMon) khi foreground,
  // vì key=uri ổn định nên MonCard không tự remount.
  const [refreshTick, setRefreshTick] = useState(0);
  // Android is hiding the whole kho (plugins/khoUnreadable.ts): show "restart the phone" in place of the shelf.
  const [khoHidden, setKhoHidden] = useState(false);

  const reload = async () => {
    const root = await getRootUri();
    setHasRoot(!!root);
    await migrateOnce();
    let hidden = false;
    try { setReading(await listReading()); } catch (err) {
      setReading([]);
      hidden = err instanceof KhoUnreadableError;
    }
    if (root) {
      try { setMons(await listMon()); } catch (err) {
        setMons([]);
        hidden = hidden || err instanceof KhoUnreadableError;
      }
    } else {
      setMons([]);
    }
    setKhoHidden(hidden);
    try { setPrintCount(await countPrintFlagged()); } catch { setPrintCount(0); }
    setRefreshTick((t) => t + 1);
    // Cold start: Trang chủ vẽ xong danh sách lần đầu (perfColdReady chỉ tính 1 lần/phiên).
    // The same moment lets the opening clip fade once it is over (opening/homeReady.ts).
    afterPaint(() => { perfColdReady(); markHomeReady(); });
  };
  // MỘT trigger tải lúc vào màn (useIonViewWillEnter bắn cả lần đầu) → hết reload đúp.
  useIonViewWillEnter(() => { reload(); });
  useEffect(() => {
    // Refresh ngay khi có file mới vào kho (share/thao tác) dù đang ở Home (overlay sheet
    // dismiss không kích hoạt useIonViewWillEnter). Cache khoSnapshot đã bị bỏ ở tầng module
    // TRƯỚC handler này (đăng ký sớm hơn) → reload đọc cây mới.
    const off = onKhoChanged(() => { reload(); });
    // Về foreground: đổi từ máy khác (Syncthing rải về / worker) không phát khoChanged →
    // phải bỏ cache thủ công rồi tải lại để thấy thay đổi như trước.
    const sub = App.addListener('resume', () => { invalidateKho(); reload(); });
    return () => {
      off();
      sub.then((h) => h.remove());
    };
  }, []);

  const cont: ReadingItem | null = reading[0] ?? null;

  // Màu bìa card "đọc dở" = MIRROR màu gáy môn của tài liệu (cùng monColor với kệ). "Chưa phân loại"
  // (hoặc môn không còn trong danh sách) → undefined → card tự dùng màu trung tính.
  const monByName = new Map(mons.map((m) => [m.name, m] as const));
  const readingColor = (monName: string): string | undefined => {
    if (monName === UNFILED) return undefined;
    const m = monByName.get(monName);
    if (!m) return undefined;
    return monColor(monName, m.meta.color);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle className="gu-title">Gú's Library</IonTitle>
          <IonButtons slot="end">
            <SyncPill state={light} onClick={() => history.push('/settings')} />
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      {/* Padding qua biến --padding-* (class ion-padding VÔ HIỆU trên IonContent) → thẻ inset 16px
          khớp màn "Đi in". */}
      <IonContent style={{ '--padding-start': '16px', '--padding-end': '16px', '--padding-top': '16px', '--padding-bottom': '16px' } as CSSProperties}>
        <SearchShortcut />

        {cont && (
          <>
            {/* Heading = nhãn; action "Xem tất cả ›" nằm bên phải, đối xứng "+" của "Môn học".
                Chỉ hiện khi ≥2 tài liệu đang đọc dở — 1 cái đã nằm ở card, mở sheet 1 dòng là thừa.
                Chevron = ngôn ngữ "drill/mở list" (như cuối mỗi hàng môn), tách bạch với chip mũi tên
                "đọc tiếp" trên card. Card tự xử tap đọc-tiếp (stopPropagation) → bỏ lối "tap khu vực" cũ. */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
              <h2 className="gu-title" style={{ fontSize: 16, margin: 0, paddingInlineStart: 16, color: 'var(--gu-brown)', flex: 1 }}>
                Đang đọc dở
              </h2>
              {reading.length >= 2 && (
                <IonButton
                  fill="clear"
                  size="small"
                  onClick={() => setSheetOpen(true)}
                  aria-label="Xem tất cả tài liệu đang đọc dở"
                  style={{ '--color': 'var(--gu-brown)', textTransform: 'none' } as CSSProperties}
                >
                  Xem tất cả
                  <IonIcon icon={chevronForward} slot="end" />
                </IonButton>
              )}
            </div>
            <ContinueReadingCard
              item={cont}
              color={readingColor(cont.monName)}
              peekColors={reading.slice(1, 3).map((r) => readingColor(r.monName))}
            />
          </>
        )}

        {printCount > 0 && (
          // "Đi in" — card XẤP GIẤY CHỜ (Beat 3b): motif xấp tài liệu (3 tờ lệch, tờ trên có dòng chữ
          // giả) + pill đếm nâu. Giữ nguyên logic (chỉ hiện khi >0, đếm đúng).
          <div
            onClick={() => history.push('/print')}
            style={{
              display: 'flex', alignItems: 'center', gap: 14, background: 'var(--gu-paper-2)',
              borderRadius: 12, padding: '14px 16px', margin: '16px 0 0', cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(0,0,0,.12)',
            }}
          >
            {/* Xấp giấy: 3 tờ giấy kem lệch nhau, tờ trên cùng có 3 dòng "chữ" mảnh */}
            <div aria-hidden style={{ position: 'relative', width: 42, height: 46, flex: '0 0 auto' }}>
              {[2, 1, 0].map((i) => (
                <div key={i} style={{
                  position: 'absolute', left: i * 3, top: i * 2, width: 34, height: 44,
                  background: 'var(--gu-paper-2)', borderRadius: 3,
                  border: '1px solid rgba(85,59,8,.25)', boxShadow: '0 1px 2px rgba(0,0,0,.15)',
                }}>
                  {i === 0 && (
                    <div style={{ padding: '8px 5px' }}>
                      {[0, 1, 2].map((k) => (
                        <div key={k} style={{
                          height: 2, borderRadius: 2, margin: '4px 0',
                          background: 'rgba(85,59,8,.3)', width: k === 2 ? '60%' : '100%',
                        }} />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--gu-serif)', fontWeight: 700, color: 'var(--gu-brown-deep)', fontSize: 16 }}>
                Đi in
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--gu-grey)' }}>Tài liệu chờ in</div>
            </div>
            <span style={{
              background: 'var(--gu-brown)', color: '#fff', borderRadius: 999,
              padding: '3px 12px', fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap',
            }}>
              {printCount}
            </span>
          </div>
        )}

        {hasRoot === false && (
          <div style={{ textAlign: 'center', marginTop: 40, color: 'var(--gu-brown)' }}>
            <p>Chưa chọn folder kho.</p>
            <p style={{ fontSize: 14 }}>Vào <b>Cài đặt → Folder kho</b> để chọn folder Syncthing.</p>
          </div>
        )}

        {hasRoot && khoHidden && <KhoUnreadableNotice />}

        {hasRoot && !khoHidden && (
          <>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', marginTop: 16 }}>
              <h2 className="gu-title" style={{ fontSize: 18, margin: 0, paddingInlineStart: 16, flex: 1 }}>Môn học</h2>
              <IonButton fill="clear" onClick={() => setCreateMonOpen(true)} aria-label="Tạo môn mới">
                <IonIcon icon={add} />
              </IonButton>
              {mons.length > 0 && <SeasonDecor slot="shelfBranch" />}
            </div>
            {mons.length === 0
              ? <p style={{ color: 'var(--gu-grey)' }}>Chưa có môn nào trong kho.</p>
              : <MonShelf
                  mons={mons} refreshKey={refreshTick}
                  onOpen={(uri) => history.push(`/folder/${encodeUriParam(uri)}`)}
                  onRename={(m) => setRenameMon(m)}
                  onDelete={(m) => setDeleteTarget({ uri: m.uri, name: m.name, noun: 'môn' })}
                  onColor={(m) => setColorMon(m)}
                />}

          </>
        )}
      </IonContent>

      <ReadingListSheet
        isOpen={sheetOpen}
        items={reading}
        onOpen={(uri) => { setSheetOpen(false); history.push(`/viewer/${encodeUriParam(uri)}`); }}
        onRemove={async (path) => { await removeReading(path); reload(); }}
        onClose={() => setSheetOpen(false)}
      />

      <CreateFolderModal
        isOpen={createMonOpen}
        title="Môn mới"
        noun="môn"
        withColor
        existingNames={mons.map((m) => m.name)}
        onCreate={async (name, color) => { await createMon(name, color!); reload(); }}
        onClose={() => setCreateMonOpen(false)}
      />

      <RenameModal
        isOpen={!!renameMon}
        noun="môn"
        currentName={renameMon?.name ?? ''}
        onSave={async (newName) => {
          if (!renameMon) return null;
          const siblings = mons.filter((m) => m.uri !== renameMon.uri).map((m) => m.name);
          const r = await renameFolder(renameMon.uri, siblings, newName, 'môn');
          if (r.ok) toastResult('Đã đổi tên gòi nha!', true);
          return r.ok ? null : r.error; // emitKhoChanged trong renameFolder → Home tự reload
        }}
        onClose={() => setRenameMon(null)}
      />

      <DeleteFolderConfirm
        target={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onDeleted={() => { reload(); toastResult('Đã xóa môn gòi nha!', true); }}
      />

      <ColorPickerSheet
        isOpen={!!colorMon}
        monName={colorMon?.name ?? ''}
        current={colorMon?.meta.color}
        onPick={async (color) => {
          const m = colorMon; setColorMon(null);
          if (m) { await setMonColor(m.uri, color); reload(); toastResult('Đã đổi màu gòi nha!', true); }
        }}
        onClose={() => setColorMon(null)}
      />
      {toastNode}
    </IonPage>
  );
}
