import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonSegment, IonSegmentButton, IonLabel, IonToggle,
} from '@ionic/react';
import {
  folderOutline, syncOutline, textOutline, phonePortraitOutline, searchOutline, enterOutline, giftOutline,
} from 'ionicons/icons';
import { getRootUri, pickAndSaveRoot } from '../storage/repo';
import { readableTreePath } from '../storage/safPath';
import { getDeviceId } from '../reading/store';
import { getBaseScale, setBaseScale, SCALE_OPTIONS } from '../viewer/fontScale';
import SyncSettings from '../sync/SyncSettings';
import WhatsNewEntry from '../components/WhatsNewEntry';
import Row, { Chevron } from '../components/SettingsRow';
import { useSyncStatus } from '../sync/useSyncStatus';
import { clearIndex } from '../search/store';
import { assertKhoListed } from '../storage/khoRoot';
import { KhoUnreadableError, KHO_UNREADABLE_MESSAGE } from '../plugins/khoUnreadable';
import { useGuToast } from '../lib/useGuToast';
import { SYNC_MAP } from '../sync/syncLabels';
import { getOpeningEnabled, setOpeningEnabled } from '../opening/openingPref';
import { getHolidayEnabled, setHolidayEnabled } from '../season/holidayPref';
import SeasonDecor from '../season/SeasonDecor';
import { useActiveSeason } from '../season/seasonTheme';

// Settings: every item is a paper card (`SettingsRow`). Only the LOOK is shared: every behaviour
// (pick the folder, open the Sync/Perf modals, change the Viewer font size) stays here.
export default function SettingsPage() {
  const { toastResult, node: toastNode } = useGuToast();
  const [root, setRoot] = useState<string | null>(null);
  const [syncOpen, setSyncOpen] = useState(false);
  const [deviceId, setDeviceId] = useState<string>('');
  const [scale, setScale] = useState<string>('1');
  // null until read; a read error shows off, since the doors do not play then either.
  const [openingOn, setOpeningOn] = useState<boolean | null>(null);
  const [holidayOn, setHolidayOn] = useState<boolean | null>(null);
  const lastHolidayTap = useRef(0);
  // Trạng thái đồng bộ: dùng LẠI hook + bộ nhãn của SyncPill (cùng nguồn với đèn ở Home).
  const { light } = useSyncStatus();
  const sync = SYNC_MAP[light];

  useEffect(() => { getRootUri().then(setRoot); }, []);
  useEffect(() => {
    getDeviceId().then(setDeviceId).catch(() => setDeviceId(''));
    getBaseScale().then((v) => setScale(String(v))).catch(() => setScale('1'));
    getOpeningEnabled().then(setOpeningOn).catch(() => setOpeningOn(false));
    getHolidayEnabled().then(setHolidayOn).catch(() => setHolidayOn(false));
  }, []);

  const pick = async () => { await pickAndSaveRoot(); setRoot(await getRootUri()); };
  const changeScale = (v: string) => { setScale(v); setBaseScale(parseFloat(v)); };
  const toggleOpening = () => {
    if (openingOn === null) return;
    const next = !openingOn;
    setOpeningOn(next);
    setOpeningEnabled(next).catch(() => { /* the row shows it; next launch reads the old value */ });
  };

  const toggleHoliday = () => {
    if (holidayOn === null) return;
    const next = !holidayOn;
    const tap = ++lastHolidayTap.current;
    setHolidayOn(next);
    setHolidayEnabled(next).catch(async () => {
      const stored = await getHolidayEnabled().catch(() => false);
      if (tap === lastHolidayTap.current) setHolidayOn(stored);
    });
  };

  const season = useActiveSeason();
  const chevron = <Chevron />;

  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle className="gu-title">Cài đặt</IonTitle></IonToolbar></IonHeader>
      {/* `ion-padding` VÔ HIỆU trên IonContent (bài học v1.10.0) → lề qua biến --padding-*. */}
      <IonContent style={{ '--padding-start': '16px', '--padding-end': '16px', '--padding-top': '16px', '--padding-bottom': '16px' } as CSSProperties}>
        <Row
          icon={folderOutline} title="Folder kho"
          value={root ? readableTreePath(root) : 'Chưa chọn'}
          hint="Bấm để chọn / cấp lại quyền folder kho"
          trailing={chevron} onClick={pick}
        />

        <Row
          icon={syncOutline} tint="rgba(45,211,111,0.14)" iconColor="var(--ion-color-success)"
          title="Đồng bộ (Syncthing)" hint="API key + chọn Atomman"
          onClick={() => setSyncOpen(true)} trailing={chevron}
          value={
            /* Trạng thái để DƯỚI tiêu đề chứ không nhét bên phải: nhãn của app ("Đã đồng bộ",
               "Chưa thấy Atomman") dài hơn chữ "OK" ở bản vẽ nên tranh chỗ, làm tiêu đề gãy 2 dòng. */
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{
                width: 9, height: 9, borderRadius: '50%', flex: '0 0 auto',
                background: `var(--ion-color-${sync.color})`,
              }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--gu-brown-deep)' }}>{sync.label}</span>
            </span>
          }
        />

        <Row icon={textOutline} title="Cỡ chữ Viewer" hint="Cỡ mặc định khi mở tài liệu (vẫn pinch-zoom được)">
          <IonSegment
            value={scale} onIonChange={(e) => changeScale(String(e.detail.value ?? '1'))}
            style={{ marginTop: 12, '--background': 'var(--gu-cream)' } as CSSProperties}
          >
            {SCALE_OPTIONS.map((o) => (
              <IonSegmentButton key={o.value} value={String(o.value)}>
                <IonLabel style={{ textTransform: 'none', fontSize: 13.5 }}>{o.label}</IonLabel>
              </IonSegmentButton>
            ))}
          </IonSegment>
        </Row>

        {/* The whole card is the control; the toggle only shows the state. Takes effect next cold start. */}
        <Row
          icon={enterOutline} title="Hiệu ứng mở cửa" hint="Panda mở cửa thư viện mỗi lần khởi động app"
          onClick={toggleOpening}
          ariaLabel={openingOn === null ? 'Hiệu ứng mở cửa' : `Hiệu ứng mở cửa: ${openingOn ? 'bật' : 'tắt'}`}
          trailing={<IonToggle checked={openingOn === true} aria-hidden style={{ pointerEvents: 'none' }} />}
        />

        <Row
          icon={giftOutline} art={season === 'tet' ? <SeasonDecor slot="settingsEnvelopes" /> : undefined}
          title="Trang trí dịp lễ" hint="Đồ trang trí và clip mở app theo dịp lễ"
          onClick={toggleHoliday}
          ariaLabel={holidayOn === null ? 'Trang trí dịp lễ' : `Trang trí dịp lễ: ${holidayOn ? 'bật' : 'tắt'}`}
          trailing={<IonToggle checked={holidayOn === true} aria-hidden style={{ pointerEvents: 'none' }} />}
        />

        <Row
          icon={phonePortraitOutline} title="Thông tin máy này"
          value={<span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13 }}>{deviceId || '—'}</span>}
          hint="Khớp tên file _reading-<id>.json"
        />

        {/* Chỉ mục tìm kiếm là DỮ LIỆU PHÁI SINH (spec §4.3): hỏng/lệch thì xoá dựng lại, không
            có gì để mất. Đây là cần gạt đó — lần vào màn Tìm kế tiếp sẽ tự dựng lại từ đầu. */}
        <Row
          icon={searchOutline} title="Dựng lại chỉ mục tìm kiếm"
          hint="Dùng khi tìm ra kết quả cũ hoặc thiếu · lần vào màn Tìm sau sẽ đọc lại cả kho"
          trailing={chevron}
          onClick={async () => {
            // A kho Android is hiding reads as empty: clearing the index then leaves nothing to rebuild
            // it from, so keep it and say to restart the phone. Any other failure clears as before.
            // One root listing tells; the next visit to Tìm walks the kho anyway.
            try { const root = await getRootUri(); if (root) await assertKhoListed(root); } catch (err) {
              if (err instanceof KhoUnreadableError) { toastResult(KHO_UNREADABLE_MESSAGE, false); return; }
            }
            await clearIndex();
            toastResult('Đã xoá chỉ mục — mở màn Tìm để dựng lại', true);
          }}
        />

        <WhatsNewEntry />

        <SyncSettings isOpen={syncOpen} onClose={() => setSyncOpen(false)} />
        {toastNode}
      </IonContent>
    </IonPage>
  );
}
