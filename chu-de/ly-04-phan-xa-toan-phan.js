/* =========================================================
   VẬT LÝ 4: PHẢN XẠ TOÀN PHẦN
   Ánh sáng từ môi trường chiết suất n ra không khí: sin r = n·sin i; có phản xạ toàn phần khi i ≥ i_gh, sin i_gh = 1/n
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'ly-phan-xa-toan-phan';
  const MT = { nuoc: { ten: 'Nước', n: 1.33, mau: '#b3e5fc' }, thuy_tinh: { ten: 'Thuỷ tinh', n: 1.5, mau: '#c5cae9' }, kim_cuong: { ten: 'Kim cương', n: 2.42, mau: '#e1f5fe' } };
  const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
  const gocToiHan = (n) => deg(Math.asin(1 / n));
  const coPXTP = (n, i) => n * Math.sin(rad(i)) >= 1;
  const gocLo = (n, i) => (coPXTP(n, i) ? null : deg(Math.asin(n * Math.sin(rad(i)))));

  const tt = { i: 30, mt: 'nuoc' };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Phản xạ toàn phần</h2>
        <p>Khi ánh sáng truyền từ môi trường chiết quang hơn (nước, thuỷ tinh) ra môi trường kém chiết quang hơn (không khí), góc khúc xạ <b>lớn hơn</b> góc tới. Tăng dần góc tới đến <b>góc tới hạn i<sub>gh</sub></b> (sin i<sub>gh</sub> = 1/n) thì tia khúc xạ đi sát mặt phân cách. Khi <b>i ≥ i<sub>gh</sub></b>, toàn bộ ánh sáng bị phản xạ trở lại – đó là <b>phản xạ toàn phần</b>.</p>
        <p><b>Hai điều kiện:</b> (1) ánh sáng đi từ môi trường chiết quang hơn sang môi trường kém chiết quang hơn; (2) góc tới lớn hơn hoặc bằng góc tới hạn.</p></div>
      <div class="the khung-mo-phong"><h2>2. Mô phỏng</h2>
        <div class="dieu-khien"><b>Ánh sáng đi từ:</b><div class="nhom-nut nho" id="l4-mt">${Object.entries(MT).map(([k, v]) => `<button data-mt="${k}">${v.ten} (n = ${String(v.n).replace('.', ',')})</button>`).join('')}</div><span>ra không khí</span></div>
        ${T.thanhTruot('l4-i', 'Góc tới i', 0, 89, 0.5, tt.i, '°')}
        <svg class="mo-phong" id="l4-svg" viewBox="0 0 820 360" role="img" aria-label="Tia sáng từ môi trường ra không khí"></svg>
        <div id="l4-so"></div><p class="nhan-xet" id="l4-nx"></p></div>
      <div class="the"><h2>3. Ứng dụng: cáp quang</h2>
        <svg class="mo-phong" viewBox="0 0 820 140" role="img" aria-label="Ánh sáng phản xạ toàn phần trong sợi quang"><rect x="20" y="40" width="780" height="60" rx="30" fill="#e1f5fe" stroke="#0288d1" stroke-width="3"/>
          <polyline points="20,70 110,45 200,95 290,45 380,95 470,45 560,95 650,45 740,95 800,70" fill="none" stroke="#e53935" stroke-width="3"/><text x="410" y="130" text-anchor="middle" font-size="13" fill="#37474f">Ánh sáng phản xạ toàn phần liên tiếp nên truyền đi rất xa trong sợi quang mà hầu như không thoát ra ngoài</text></svg>
        <p>Cáp quang dùng để truyền internet, truyền hình tốc độ cao và trong nội soi y học. Kim cương lấp lánh cũng nhờ góc tới hạn rất nhỏ (≈ 24°) nên ánh sáng bị phản xạ toàn phần nhiều lần bên trong.</p></div>`;
    khung.querySelectorAll('[data-mt]').forEach((b) => (b.onclick = () => { tt.mt = b.dataset.mt; ve(); API.ghiHoatDongHoc('doi_moi_truong', MT[tt.mt].ten); }));
    T.ganTruot(khung, 'l4-i', (v) => { tt.i = v; ve(); });
    ve();
  }
  function ve() {
    if (!K) return;
    const m = MT[tt.mt], igh = gocToiHan(m.n), r = gocLo(m.n, tt.i), O = [410, 180], L = 170, px = coPXTP(m.n, tt.i);
    K.querySelectorAll('[data-mt]').forEach((b) => b.classList.toggle('chon', b.dataset.mt === tt.mt));
    const toi = [O[0] - L * Math.sin(rad(tt.i)), O[1] + L * Math.cos(rad(tt.i))], pxa = [O[0] + L * Math.sin(rad(tt.i)), O[1] + L * Math.cos(rad(tt.i))];
    const lo = r != null ? [O[0] + L * Math.sin(rad(r)), O[1] - L * Math.cos(rad(r))] : null;
    const doSang = r == null ? 1 : Math.min(1, 0.15 + Math.pow(tt.i / igh, 6) * 0.7);
    const gh = [O[0] - L * Math.sin(rad(igh)), O[1] + L * Math.cos(rad(igh))];
    K.querySelector('#l4-svg').innerHTML = `<rect x="0" y="0" width="820" height="180" fill="#fafafa"/><rect x="0" y="180" width="820" height="180" fill="${m.mau}"/>
      <text x="20" y="30" font-size="14" fill="#607d8b">Không khí (n = 1)</text><text x="20" y="345" font-size="14" fill="#37474f">${m.ten} (n = ${String(m.n).replace('.', ',')})</text>
      <line x1="410" y1="10" x2="410" y2="350" stroke="#78909c" stroke-dasharray="6 4"/>
      <line x1="${gh[0]}" y1="${gh[1]}" x2="${O[0]}" y2="${O[1]}" stroke="#6a1b9a" stroke-dasharray="3 4"/><text x="${gh[0] - 4}" y="${gh[1] + 14}" font-size="11" fill="#6a1b9a" text-anchor="end">góc tới hạn ${T.soVN(igh, 1)}°</text>
      <line x1="${toi[0]}" y1="${toi[1]}" x2="${O[0]}" y2="${O[1]}" stroke="#e53935" stroke-width="4"/>
      <line x1="${O[0]}" y1="${O[1]}" x2="${pxa[0]}" y2="${pxa[1]}" stroke="#e53935" stroke-width="${1 + 3 * doSang}" opacity="${doSang}"/>
      ${lo ? `<line x1="${O[0]}" y1="${O[1]}" x2="${lo[0]}" y2="${lo[1]}" stroke="#e53935" stroke-width="${Math.max(1, 4 * (1 - doSang))}" opacity="${Math.max(0.25, 1 - doSang)}"/><text x="${lo[0] + 6}" y="${lo[1] + 14}" font-size="12" fill="#c62828">tia ló ra không khí</text>` : `<text x="560" y="90" font-size="16" font-weight="700" fill="#c62828">PHẢN XẠ TOÀN PHẦN!</text>`}
      <text x="${pxa[0] + 6}" y="${pxa[1]}" font-size="12" fill="#c62828">tia phản xạ</text>`;
    K.querySelector('#l4-so').innerHTML = T.bangSo([['Góc tới i', T.soVN(tt.i, 1) + '°'], ['Góc tới hạn', T.soVN(igh, 1) + '°'], ['Góc khúc xạ (ló)', r == null ? 'không có' : T.soVN(r, 1) + '°'], ['Kết quả', px ? 'Phản xạ toàn phần' : 'Khúc xạ + phản xạ một phần']]);
    K.querySelector('#l4-nx').innerHTML = px ? `i = ${T.soVN(tt.i, 1)}° ≥ i<sub>gh</sub> = ${T.soVN(igh, 1)}° nên <b>toàn bộ ánh sáng bị phản xạ</b> trở lại ${m.ten.toLowerCase()}.` : `i &lt; i<sub>gh</sub>: phần lớn ánh sáng ló ra không khí với góc khúc xạ <b>lớn hơn</b> góc tới (r = ${T.soVN(r, 1)}°).`;
  }

  const coKhong = (s) => { const c = String(s).trim().toLowerCase(); return c.startsWith('không') ? 'khong' : c.startsWith('có') ? 'co' : null; }; // xét từ đầu tiên
  function kiemChung(cau, d) {
    const n = +d.n, kc = cau.kiemChung;
    if (!(n > 1)) return { hopLe: false, lyDo: 'Chiết suất phải > 1' };
    switch (kc.loai) {
      case 'goc_toi_han': return T.kiemSo(cau, gocToiHan(n), '°');
      case 'goc_lo': { const r = gocLo(n, +d.i); return r == null ? { hopLe: false, lyDo: 'Góc tới này gây phản xạ toàn phần, không có tia ló' } : T.kiemSo(cau, r, '°'); }
      case 'phan_xa_toan_phan': { const e = coPXTP(n, +d.i) ? 'co' : 'khong'; if (String(kc.giaTri).trim() !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => coKhong(s) === e, e); }
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }
  const MP = (mt, i) => ({ moTa: 'Xem ánh sáng từ ' + MT[mt].ten.toLowerCase() + ' ra không khí', thamSo: { moiTruong: mt, i } });
  function taoCauHoi(kyNang, mucDo) {
    const mt = T.chon(Object.keys(MT)), M = MT[mt];
    switch (kyNang) {
      case 'goc_toi_han': { const e = gocToiHan(M.n); return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Góc tới hạn khi ánh sáng đi từ ${M.ten.toLowerCase()} (n = ${String(M.n).replace('.', ',')}) ra không khí là bao nhiêu (làm tròn 1 chữ số thập phân)?`, e, d: 1, donVi: '°', nhieu: [[90 - e, 'NHAM_TOI_HAN'], [deg(Math.asin(1 / (M.n + 0.5))), 'NHAM_TOI_HAN'], [90 / M.n, 'NHAM_TOI_HAN'], [e + 15, 'NHAM_TOI_HAN']], goiY: 'sin i_gh = 1/n.', giaiThich: `sin i_gh = 1/${String(M.n).replace('.', ',')} → i_gh ≈ ${T.soVN(e, 1)}°.`, moPhong: MP(mt, Math.round(e)), kiemChung: { loai: 'goc_toi_han', duLieu: { n: M.n } } }); }
      case 'du_doan': {
        const igh = gocToiHan(M.n), i = T.chon([Math.round(igh - 10), Math.round(igh + 5), Math.round(igh + 15), Math.round(igh - 3)]), co = coPXTP(M.n, i);
        return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Chiếu tia sáng từ ${M.ten.toLowerCase()} (góc tới hạn ≈ ${T.soVN(igh, 1)}°) ra không khí với góc tới ${i}°. Có xảy ra phản xạ toàn phần không?`, dung: co ? 'Có, vì góc tới lớn hơn góc tới hạn' : 'Không, vì góc tới nhỏ hơn góc tới hạn', sai: co ? [['Không, vì góc tới nhỏ hơn góc tới hạn', 'NHAM_DIEU_KIEN_GOC'], ['Không, vì ánh sáng không phản xạ toàn phần khi ra không khí', 'SAI_CHIEU_TRUYEN'], ['Không, vì cần góc tới bằng 90°', 'NHAM_TOI_HAN']] : [['Có, vì góc tới lớn hơn góc tới hạn', 'NHAM_DIEU_KIEN_GOC'], ['Có, vì mọi tia sáng từ ' + M.ten.toLowerCase() + ' ra không khí đều phản xạ toàn phần', 'SAI_CHIEU_TRUYEN'], ['Có, vì ' + M.ten.toLowerCase() + ' chiết quang hơn không khí là đủ', 'NHAM_DIEU_KIEN_GOC']], goiY: 'So sánh góc tới với góc tới hạn.', giaiThich: `${i}° ${co ? '≥' : '<'} ${T.soVN(igh, 1)}° → ${co ? 'có' : 'không có'} phản xạ toàn phần.`, moPhong: MP(mt, i), kiemChung: { loai: 'phan_xa_toan_phan', duLieu: { n: M.n, i }, giaTri: co ? 'co' : 'khong' } });
      }
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'l4-', [
    ['dieu_kien', 1, 'Phản xạ toàn phần chỉ xảy ra khi ánh sáng truyền:', 'Từ môi trường chiết quang hơn sang môi trường kém chiết quang hơn, với góc tới ≥ góc tới hạn', [['Từ không khí vào nước với góc tới bất kì', 'SAI_CHIEU_TRUYEN'], ['Từ nước ra không khí với góc tới bất kì', 'NHAM_DIEU_KIEN_GOC'], ['Trong chân không', 'SAI_CHIEU_TRUYEN']], 'Có 2 điều kiện.', 'Cần đủ cả hai điều kiện: chiều truyền và góc tới.'],
    ['dieu_kien', 2, 'Chiếu tia sáng từ không khí vào nước với góc tới 80°. Có phản xạ toàn phần không?', 'Không, vì ánh sáng đi từ môi trường kém chiết quang sang chiết quang hơn', [['Có, vì góc tới rất lớn', 'SAI_CHIEU_TRUYEN'], ['Có, vì 80° lớn hơn 48,8°', 'SAI_CHIEU_TRUYEN'], ['Chỉ có khi nước đục', 'NHAM_UNG_DUNG']], 'Kiểm tra điều kiện về chiều truyền.', 'Từ không khí vào nước không bao giờ có phản xạ toàn phần.'],
    ['dieu_kien', 3, 'Khi ánh sáng đi từ thuỷ tinh ra không khí, góc khúc xạ so với góc tới:', 'Lớn hơn góc tới', [['Nhỏ hơn góc tới', 'SAI_CHIEU_TRUYEN'], ['Bằng góc tới', 'SAI_CHIEU_TRUYEN'], ['Luôn bằng 0', 'NHAM_TOI_HAN']], 'Ngược với chiều không khí → thuỷ tinh.', 'Ra môi trường kém chiết quang: r > i, nên đến lúc r = 90°.'],
    ['goc_toi_han', 1, 'Góc tới hạn là góc tới mà tại đó:', 'Góc khúc xạ bằng 90°, tia ló đi sát mặt phân cách', [['Góc khúc xạ bằng 0°', 'NHAM_TOI_HAN'], ['Tia sáng truyền thẳng', 'NHAM_TOI_HAN'], ['Góc tới bằng 90°', 'NHAM_TOI_HAN']], 'Tia ló "là là" mặt nước.', 'Tại i = i_gh: r = 90°.'],
    ['goc_toi_han', 2, 'Môi trường có chiết suất càng lớn thì góc tới hạn khi ánh sáng đi ra không khí:', 'Càng nhỏ', [['Càng lớn', 'NHAM_TOI_HAN'], ['Không đổi', 'NHAM_TOI_HAN'], ['Luôn bằng 45°', 'NHAM_TOI_HAN']], 'sin i_gh = 1/n.', 'n lớn → 1/n nhỏ → i_gh nhỏ.'],
    ['du_doan', 1, 'Với nước (góc tới hạn ≈ 48,8°), chiếu tia sáng từ nước ra không khí với góc tới 60° thì:', 'Xảy ra phản xạ toàn phần', [['Tia sáng ló ra với góc 60°', 'NHAM_DIEU_KIEN_GOC'], ['Tia sáng truyền thẳng', 'NHAM_TOI_HAN'], ['Tia sáng ló ra với góc nhỏ hơn 60°', 'SAI_CHIEU_TRUYEN']], '60° > 48,8°.', 'Góc tới lớn hơn góc tới hạn → phản xạ toàn phần.'],
    ['ung_dung', 1, 'Ứng dụng quan trọng nhất của phản xạ toàn phần là:', 'Cáp quang (truyền tín hiệu, nội soi)', [['Kính lúp', 'NHAM_UNG_DUNG'], ['Gương phẳng trang điểm', 'NHAM_UNG_DUNG'], ['Bóng đèn sợi đốt', 'NHAM_UNG_DUNG']], 'Ánh sáng "bị nhốt" và truyền đi xa.', 'Cáp quang dẫn ánh sáng nhờ phản xạ toàn phần liên tiếp.'],
    ['ung_dung', 2, 'Vì sao kim cương được cắt mài nhiều mặt lại lấp lánh?', 'Vì góc tới hạn của kim cương rất nhỏ, ánh sáng bị phản xạ toàn phần nhiều lần bên trong rồi mới ló ra', [['Vì kim cương tự phát sáng', 'NHAM_UNG_DUNG'], ['Vì kim cương hấp thụ hết ánh sáng', 'NHAM_UNG_DUNG'], ['Vì kim cương có chiết suất nhỏ', 'NHAM_TOI_HAN']], 'n kim cương ≈ 2,42.', 'i_gh ≈ 24,4° nên ánh sáng dễ phản xạ toàn phần.'],
    ['ung_dung', 3, 'Trong nội soi y học, bác sĩ đưa sợi quang vào cơ thể để quan sát. Điều gì giúp ánh sáng đi theo sợi quang bị uốn cong?', 'Ánh sáng phản xạ toàn phần liên tiếp ở thành sợi quang', [['Ánh sáng tự uốn cong theo sợi', 'NHAM_UNG_DUNG'], ['Ánh sáng khúc xạ ra ngoài rồi quay lại', 'SAI_CHIEU_TRUYEN'], ['Sợi quang phát ra ánh sáng mới ở mỗi đoạn', 'NHAM_UNG_DUNG']], 'Xem hình cáp quang.', 'Lõi sợi quang chiết quang hơn lớp vỏ, góc tới lớn hơn góc tới hạn.'],
    ['so_sanh_phan_xa', 2, 'Phản xạ toàn phần khác phản xạ trên gương ở điểm:', 'Phản xạ toàn phần hắt lại gần như toàn bộ ánh sáng tại mặt phân cách hai môi trường trong suốt', [['Phản xạ toàn phần chỉ xảy ra trên mặt gương', 'NHAM_UNG_DUNG'], ['Phản xạ toàn phần không tuân theo định luật phản xạ', 'NHAM_UNG_DUNG'], ['Phản xạ toàn phần làm ánh sáng yếu đi nhiều', 'NHAM_UNG_DUNG']], 'So độ sáng tia phản xạ.', 'Phản xạ toàn phần: toàn bộ ánh sáng bị hắt lại, không có tia ló.']
  ], MP('nuoc', 50));
  const dat = (mt, i) => { tt.mt = mt; tt.i = i; if (K) { T.datTruot(K, 'l4-i', i); ve(); } };
  const THU_THACH = [
    { ma: 'l4-tt1', kyNang: 'goc_toi_han', mucDo: 2, de: 'Với ánh sáng đi từ nước, tìm góc tới NHỎ NHẤT trên thanh trượt mà xảy ra phản xạ toàn phần.', goiY: 'Tăng dần góc tới từng 0,5° và quan sát.', giaiThich: 'Góc tới hạn của nước ≈ 48,8°, nên góc nhỏ nhất trên thanh trượt là 49°.',
      batDau() { dat('nuoc', 30); },
      kiemTra() { if (tt.mt !== 'nuoc') return { dat: false, phanHoi: 'Hãy chọn nước.' }; const igh = gocToiHan(1.33); if (tt.i < igh) return { dat: false, phanHoi: 'Chưa xảy ra phản xạ toàn phần.' }; return tt.i - igh < 0.5 ? { dat: true, phanHoi: `i = ${T.soVN(tt.i, 1)}°, góc tới hạn ${T.soVN(igh, 1)}°.` } : { dat: false, phanHoi: 'Đã có phản xạ toàn phần nhưng góc tới chưa phải nhỏ nhất.' }; },
      giaiMau() { dat('nuoc', 49); } },
    { ma: 'l4-tt2', kyNang: 'du_doan', mucDo: 2, de: 'Tạo phản xạ toàn phần với góc tới trong khoảng 25° – 35°.', goiY: 'Cần môi trường có góc tới hạn nhỏ.', giaiThich: 'Chỉ kim cương (i_gh ≈ 24,4°) mới phản xạ toàn phần ở góc tới nhỏ như vậy.',
      batDau() { dat('nuoc', 30); },
      kiemTra() { if (tt.i < 25 || tt.i > 35) return { dat: false, phanHoi: 'Góc tới phải từ 25° đến 35°.' }; return coPXTP(MT[tt.mt].n, tt.i) ? { dat: true, phanHoi: `${MT[tt.mt].ten}: phản xạ toàn phần ở ${T.soVN(tt.i, 1)}°.` } : { dat: false, phanHoi: `${MT[tt.mt].ten} chưa phản xạ toàn phần ở góc này.` }; },
      giaiMau() { dat('kim_cuong', 30); } },
    { ma: 'l4-tt3', kyNang: 'dieu_kien', mucDo: 3, de: 'Với thuỷ tinh, chỉnh để tia ló ra không khí đi gần sát mặt phân cách (góc khúc xạ từ 80° đến dưới 90°).', goiY: 'Đặt góc tới ngay dưới góc tới hạn (≈ 41,8°).', giaiThich: 'Khi i tiến gần i_gh, góc khúc xạ tiến gần 90°.',
      batDau() { dat('thuy_tinh', 20); },
      kiemTra() { if (tt.mt !== 'thuy_tinh') return { dat: false, phanHoi: 'Hãy chọn thuỷ tinh.' }; const r = gocLo(1.5, tt.i); if (r == null) return { dat: false, phanHoi: 'Đang phản xạ toàn phần, không có tia ló.' }; return r >= 80 ? { dat: true, phanHoi: `Góc khúc xạ ${T.soVN(r, 1)}°.` } : { dat: false, phanHoi: `Góc khúc xạ mới ${T.soVN(r, 1)}°.` }; },
      giaiMau() { dat('thuy_tinh', 41.5); } }
  ];
  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'dieu_kien', ten: 'Điều kiện', moTa: 'Hai điều kiện xảy ra phản xạ toàn phần' },
      { ma: 'goc_toi_han', ten: 'Góc tới hạn', moTa: 'sin i_gh = 1/n' },
      { ma: 'du_doan', ten: 'Dự đoán', moTa: 'Có xảy ra phản xạ toàn phần không' },
      { ma: 'ung_dung', ten: 'Ứng dụng', moTa: 'Cáp quang, nội soi, kim cương' },
      { ma: 'so_sanh_phan_xa', ten: 'So sánh với phản xạ thường', moTa: 'Khác gì phản xạ trên gương' }
    ],
    maLoi: [
      { ma: 'SAI_CHIEU_TRUYEN', ten: 'Sai chiều truyền ánh sáng', giaiThich: 'Phản xạ toàn phần chỉ khi đi từ môi trường chiết quang hơn ra môi trường kém chiết quang hơn.', moPhongGoiY: { moTa: 'Ánh sáng từ nước ra không khí', thamSo: { moiTruong: 'nuoc', i: 30 } } },
      { ma: 'NHAM_DIEU_KIEN_GOC', ten: 'Sai điều kiện về góc', giaiThich: 'Cần góc tới ≥ góc tới hạn.', moPhongGoiY: { moTa: 'Tăng dần góc tới', thamSo: { moiTruong: 'nuoc', i: 45 } } },
      { ma: 'NHAM_TOI_HAN', ten: 'Hiểu sai góc tới hạn', giaiThich: 'sin i_gh = 1/n; tại i_gh góc khúc xạ = 90°.', moPhongGoiY: { moTa: 'Xem đường góc tới hạn', thamSo: { moiTruong: 'thuy_tinh', i: 41 } } },
      { ma: 'NHAM_UNG_DUNG', ten: 'Nhầm ứng dụng', giaiThich: 'Cáp quang, nội soi, kim cương lấp lánh dựa vào phản xạ toàn phần.', moPhongGoiY: { moTa: 'Xem kim cương', thamSo: { moiTruong: 'kim_cuong', i: 30 } } }
    ],
    phamViKienThuc: 'Ánh sáng từ môi trường chiết quang hơn ra không khí: r > i; góc tới hạn sin i_gh = 1/n (nước 1,33 → ≈ 48,8°; thuỷ tinh 1,5 → ≈ 41,8°; kim cương 2,42 → ≈ 24,4°); phản xạ toàn phần khi i ≥ i_gh; hai điều kiện; ứng dụng cáp quang, nội soi, kim cương. moPhong.thamSo dạng {"moiTruong":"nuoc","i":50}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. goc_toi_han: {"n":1.5} → "41.81". goc_lo: {"n":1.33,"i":30} → góc khúc xạ ra không khí (độ). phan_xa_toan_phan: {"n":1.33,"i":60} → "co" | "khong"; lựa chọn đúng bắt đầu bằng "Có" hoặc "Không".',
    loaiKiemChung: ['goc_toi_han', 'goc_lo', 'phan_xa_toan_phan'],
    veHoc, moPhongTheo(ts) { dat(MT[ts.moiTruong] ? ts.moiTruong : 'nuoc', Math.max(0, Math.min(89, +ts.i || 30))); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_pxtp', ten: 'Kĩ sư cáp quang' },
    kiemThu() { return [{ ten: 'Góc tới hạn: nước ≈ 48,8°, thuỷ tinh ≈ 41,8°', dat: Math.abs(gocToiHan(1.33) - 48.75) < 0.05 && Math.abs(gocToiHan(1.5) - 41.81) < 0.05 }]; }
  });
})();
