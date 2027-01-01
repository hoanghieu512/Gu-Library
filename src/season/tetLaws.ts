import type { SearchIndex } from '../search/invertedIndex';
import { tokenize } from '../search/tokenize';

export interface TetLaw {
  id: string;
  question: string;
  at: string;
  law: string;
  lead?: string;
  quote: string[];
  pinned?: string;
}

export interface FoundLaw { law: TetLaw; pdfUri: string; page: number }

export const TET_LAWS: readonly TetLaw[] = [
  {
    id: 'tree',
    question: 'Cành mai nhà bên chìa sang, ai phải cắt?',
    at: 'Khoản 2 · Điều 175',
    law: 'Bộ luật Dân sự 2015',
    lead: 'Nhà có cây',
    quote: ['phải xén rễ, cắt, tỉa cành phần vượt quá'],
  },
  {
    id: 'gift-back',
    question: 'Lì xì rồi có đòi lại được không?',
    at: 'Khoản 1 · Điều 458',
    law: 'Bộ luật Dân sự 2015',
    lead: 'Tặng cho động sản',
    quote: ['có hiệu lực kể từ thời điểm bên được tặng cho nhận tài sản'],
    pinned: '2027-02-06',
  },
  {
    id: 'hen',
    question: 'Gà cúng nhà ai chạy lạc sang nhà mình?',
    at: 'Khoản 1 · Điều 232',
    law: 'Bộ luật Dân sự 2015',
    quote: ['phải thông báo công khai để chủ sở hữu gia cầm biết mà nhận lại'],
  },
  {
    id: 'deadline',
    question: 'Hạn chót rơi đúng mùng 1 thì sao?',
    at: 'Khoản 5 · Điều 148',
    law: 'Bộ luật Dân sự 2015',
    quote: ['kết thúc tại thời điểm kết thúc ngày làm việc tiếp theo ngày nghỉ đó'],
  },
  {
    id: 'hui',
    question: 'Chơi hụi cuối năm, lúc nào thì phạm luật?',
    at: 'Khoản 4 · Điều 471',
    law: 'Bộ luật Dân sự 2015',
    quote: ['Nghiêm cấm việc tổ chức họ dưới hình thức cho vay nặng lãi'],
  },
  {
    id: 'drink',
    question: 'Ép khách uống say rồi gây chuyện, ai đền?',
    at: 'Khoản 2 · Điều 596',
    law: 'Bộ luật Dân sự 2015',
    lead: 'Người cố ý dùng rượu',
    quote: ['làm cho người khác lâm vào tình trạng mất khả năng nhận thức', 'mà gây thiệt hại thì phải bồi thường'],
  },
  {
    id: 'promise',
    question: 'Hứa đậu đại học thì thưởng, có phải giữ lời?',
    at: 'Khoản 1 · Điều 570',
    law: 'Bộ luật Dân sự 2015',
    quote: ['Người đã công khai hứa thưởng phải trả thưởng'],
  },
  {
    id: 'gift-cond',
    question: 'Lì xì kèm điều kiện được không?',
    at: 'Khoản 1 · Điều 462',
    law: 'Bộ luật Dân sự 2015',
    lead: 'Bên tặng cho',
    quote: ['có thể yêu cầu bên được tặng cho thực hiện một hoặc nhiều nghĩa vụ'],
  },
  {
    id: 'found',
    question: 'Nhặt được bao lì xì thì làm gì?',
    at: 'Khoản 1 · Điều 230',
    law: 'Bộ luật Dân sự 2015',
    lead: 'Không biết của ai thì',
    quote: ['phải thông báo hoặc giao nộp cho Ủy ban nhân dân cấp xã hoặc công an cấp xã nơi gần nhất'],
  },
  {
    id: 'goat',
    question: 'Năm Mùi, dê nhà ai lạc sang nhà mình?',
    at: 'Khoản 1 · Điều 231',
    law: 'Bộ luật Dân sự 2015',
    quote: ['phải nuôi giữ và báo ngay cho Ủy ban nhân dân cấp xã'],
  },
  {
    id: 'fish',
    question: 'Cá nhà bên bơi sang ao mình là của ai?',
    at: 'Điều 233',
    law: 'Bộ luật Dân sự 2015',
    lead: 'Cá không có dấu hiệu riêng',
    quote: ['thì thuộc sở hữu của người có ruộng, ao, hồ đó'],
    pinned: '2027-01-30',
  },
  {
    id: 'dog',
    question: 'Chó nhà cắn khách tới chúc Tết, ai đền?',
    at: 'Khoản 1 · Điều 603',
    law: 'Bộ luật Dân sự 2015',
    quote: ['Chủ sở hữu súc vật phải bồi thường thiệt hại do súc vật gây ra cho người khác'],
  },
  {
    id: 'aodai',
    question: 'Mượn áo dài chụp hình, lỡ làm rách?',
    at: 'Khoản 4 · Điều 496',
    law: 'Bộ luật Dân sự 2015',
    lead: 'Bên mượn phải:',
    quote: ['Bồi thường thiệt hại, nếu làm mất, hư hỏng tài sản mượn'],
  },
  {
    id: 'keep',
    question: 'Về quê gửi chậu mai, lúc nhận thì héo?',
    at: 'Khoản 4 · Điều 557',
    law: 'Bộ luật Dân sự 2015',
    lead: 'Trừ khi bất khả kháng, bên giữ:',
    quote: ['Phải bồi thường thiệt hại, nếu làm mất, hư hỏng tài sản gửi giữ'],
  },
  {
    id: 'photo',
    question: 'Đăng hình họ hàng có phải hỏi trước?',
    at: 'Khoản 1 · Điều 32',
    law: 'Bộ luật Dân sự 2015',
    quote: ['Việc sử dụng hình ảnh của cá nhân phải được người đó đồng ý'],
  },
  {
    id: 'debt',
    question: 'Trả nợ cuối năm, ai phải tới nhà ai?',
    at: 'Khoản 3 · Điều 466',
    law: 'Bộ luật Dân sự 2015',
    quote: ['Địa điểm trả nợ là nơi cư trú hoặc nơi đặt trụ sở của bên cho vay'],
  },
  {
    id: 'interest',
    question: 'Vay tiêu Tết, lãi tối đa bao nhiêu?',
    at: 'Khoản 1 · Điều 468',
    law: 'Bộ luật Dân sự 2015',
    lead: 'Trừ khi luật khác quy định khác, lãi suất',
    quote: ['không được vượt quá 20%/năm của khoản tiền vay'],
  },
  {
    id: 'name',
    question: 'Đặt tên con là “2027” được không?',
    at: 'Khoản 3 · Điều 26',
    law: 'Bộ luật Dân sự 2015',
    quote: ['không đặt tên bằng số, bằng một ký tự mà không phải là chữ'],
  },
  {
    id: 'drunk',
    question: 'Say rồi phạm tội có được tha?',
    at: 'Điều 13',
    law: 'Bộ luật Hình sự 2015',
    quote: ['thì vẫn phải chịu trách nhiệm hình sự'],
  },
  {
    id: 'cracker',
    question: 'Bán pháo nổ dịp Tết được không?',
    at: 'Khoản 1 · Điều 6',
    law: 'Luật Đầu tư 2025',
    quote: ['Cấm các hoạt động đầu tư kinh doanh sau đây', 'Kinh doanh pháo nổ'],
    pinned: '2027-02-05',
  },
  {
    id: 'days',
    question: 'Tết này được nghỉ mấy ngày có lương?',
    at: 'Khoản 1 · Điều 112',
    law: 'Bộ luật Lao động 2019',
    quote: ['Tết Âm lịch: 05 ngày'],
  },
  {
    id: 'sunday',
    question: 'Ngày nghỉ Tết trùng Chủ nhật có được nghỉ bù?',
    at: 'Khoản 3 · Điều 111',
    law: 'Bộ luật Lao động 2019',
    quote: ['được nghỉ bù ngày nghỉ hằng tuần vào ngày làm việc kế tiếp'],
  },
  {
    id: 'pay',
    question: 'Tăng ca mùng 1, lương bao nhiêu?',
    at: 'Khoản 1 · Điều 98',
    law: 'Bộ luật Lao động 2019',
    quote: ['Vào ngày nghỉ lễ, tết, ngày nghỉ có hưởng lương, ít nhất bằng 300%'],
  },
  {
    id: 'overtime',
    question: 'Sếp gọi tăng ca ngày Tết, từ chối được không?',
    at: 'Khoản 2 · Điều 107',
    law: 'Bộ luật Lao động 2019',
    lead: 'Trừ trường hợp ở Điều 108:',
    quote: ['Phải được sự đồng ý của người lao động'],
  },
  {
    id: 'bonus',
    question: 'Công ty có phải thưởng Tết?',
    at: 'Khoản 2 · Điều 104',
    law: 'Bộ luật Lao động 2019',
    quote: ['Quy chế thưởng do người sử dụng lao động quyết định'],
  },
  {
    id: 'advance',
    question: 'Ứng lương tiêu Tết có bị tính lãi?',
    at: 'Khoản 1 · Điều 101',
    law: 'Bộ luật Lao động 2019',
    quote: ['được tạm ứng tiền lương theo điều kiện do hai bên thỏa thuận và không bị tính lãi'],
  },
  {
    id: 'leave',
    question: 'Dồn phép mấy năm về quê ăn Tết được không?',
    at: 'Khoản 4 · Điều 113',
    law: 'Bộ luật Lao động 2019',
    lead: 'Nếu công ty đồng ý:',
    quote: ['nghỉ gộp tối đa 03 năm một lần'],
  },
  {
    id: 'fired',
    question: 'Ham chơi Tết, bỏ làm mấy ngày thì bị sa thải?',
    at: 'Khoản 4 · Điều 125',
    law: 'Bộ luật Lao động 2019',
    quote: ['tự ý bỏ việc 05 ngày cộng dồn trong thời hạn 30 ngày'],
  },
  {
    id: 'fine',
    question: 'Đầu năm đi trễ, công ty phạt tiền được không?',
    at: 'Khoản 2 · Điều 127',
    law: 'Bộ luật Lao động 2019',
    lead: 'Nghiêm cấm:',
    quote: ['Phạt tiền, cắt lương thay việc xử lý kỷ luật lao động'],
  },
  {
    id: 'maid',
    question: 'Người giúp việc thôi việc về quê, ai trả tiền xe?',
    at: 'Khoản 6 · Điều 163',
    law: 'Bộ luật Lao động 2019',
    lead: 'Trừ khi nghỉ trước hạn hợp đồng, chủ nhà phải:',
    quote: ['Trả tiền tàu xe đi đường khi người giúp việc gia đình thôi việc về nơi cư trú'],
  },
  {
    id: 'hamper',
    question: 'Mua giỏ quà Tết được tặng kèm rượu mạnh?',
    at: 'Khoản 4 · Điều 100',
    law: 'Luật Thương mại 2005',
    lead: 'Cấm khuyến mại bằng',
    quote: ['rượu, bia có độ cồn từ 15 độ trở lên'],
  },
  {
    id: 'company',
    question: 'Mùng 1 nộp hồ sơ mở công ty thì sao?',
    at: 'Khoản 3 · Điều 38',
    law: 'Nghị định 168/2025',
    lead: 'Thời hạn trả kết quả',
    quote: ['được tính từ ngày làm việc kế tiếp của ngày hồ sơ được tiếp nhận'],
  },
];

export function findTetLaws(ix: SearchIndex): FoundLaw[] {
  const searches = TET_LAWS.map((law) => ({
    law,
    needles: law.quote.map((part) => ' ' + tokenize(part).join(' ') + ' '),
    pageByDoc: new Map<number, number | null>(),
  }));
  const byLabel = new Map<string, typeof searches>();
  for (const s of searches) byLabel.set(s.law.at, [...(byLabel.get(s.law.at) ?? []), s]);

  for (const u of ix.units) {
    const listed = byLabel.get(u.label);
    if (!listed) continue;
    const words = u.n + ' ';
    for (const s of listed) {
      if (!s.needles.every((needle) => words.includes(needle))) continue;
      s.pageByDoc.set(u.d, s.pageByDoc.has(u.d) ? null : u.page);
    }
  }

  const found: FoundLaw[] = [];
  for (const { law, pageByDoc } of searches) {
    let first: { d: number; page: number } | null = null;
    for (const [d, page] of pageByDoc) {
      if (page !== null && (!first || d < first.d)) first = { d, page };
    }
    if (first) found.push({ law, pdfUri: ix.docs[first.d].pdfUri, page: first.page });
  }
  return found;
}

const DAY_MS = 86_400_000;
const FIRST_DAY = Date.UTC(2026, 11, 31);

const dayNumber = (year: number, month: number, day: number) =>
  (Date.UTC(year, month - 1, day) - FIRST_DAY) / DAY_MS;

export function lawOfDay(found: readonly FoundLaw[], year: number, month: number, day: number): FoundLaw | null {
  const today = dayNumber(year, month, day);
  if (today < 0) return null;

  let earlierPinnedDays = 0;
  const rotation: FoundLaw[] = [];
  for (const f of found) {
    if (!f.law.pinned) {
      rotation.push(f);
      continue;
    }
    const [y, m, d] = f.law.pinned.split('-').map(Number);
    const pinnedDay = dayNumber(y, m, d);
    if (pinnedDay === today) return f;
    if (pinnedDay < today) earlierPinnedDays++;
  }
  if (rotation.length === 0) return null;
  return rotation[(today - earlierPinnedDays) % rotation.length];
}
