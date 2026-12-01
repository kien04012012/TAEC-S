/* =========================================================
   HOÁ HỌC 6: ALKANE – PHẢN ỨNG CHÁY
   CnH2n+2, methane, gas (propane, butane); cân bằng phương trình đốt cháy.
   ========================================================= */
(function () {
  const T = PTN.tienIch, H = PTN.hoa;
  const ID = 'hoa-alkane';
  const TEN = ['', 'methane', 'ethane', 'propane', 'butane', 'pentane', 'hexane', 'heptane', 'octane'];
  const ct = (n) => 'C' + (n > 1 ? n : '') + 'H' + (2 * n + 2);
  const _hs = {};
  // CnH2n+2 + (3n+1)/2 O2 -> n CO2 + (n+1) H2O; nhân 2 nếu hệ số O2 lẻ
  const heSo = (n) => (_hs[n] = _hs[n] || ((3 * n + 1) % 2 === 0 ? [1, (3 * n + 1) / 2, n, n + 1] : [2, 3 * n + 1, 2 * n, 2 * n + 2])).slice(); // [a, b, c, d]
  const ptChay = (n) => { const [a, b, c, d] = heSo(n); return `${a > 1 ? a : ''}${ct(n)} + ${b}O2 -> ${c > 1 ? c : ''}CO2 + ${d}H2O`; };
  const ucln = (a, b) => (b ? ucln(b, a % b) : a);

  const tt = { n: 1, nChay: 4, oxi: 60, cb: [1, 1, 1, 1], nCB: 3, ghi: null };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Alkane</h2>
        <p><b>Alkane</b> là hydrocarbon mạch hở, chỉ có <b>liên kết đơn</b>, công thức chung <b>C<sub>n</sub>H<sub>2n+2</sub></b> (n ≥ 1). Đơn giản nhất là methane CH₄ (có trong khí thiên nhiên, khí biogas).</p>
        <p>Alkane <b>cháy</b> toả nhiều nhiệt nên dùng làm nhiên liệu: CH₄ + 2O₂ → CO₂ + 2H₂O. Gas đun nấu (LPG) chủ yếu là propane và butane. Thiếu oxygen, alkane cháy không hoàn toàn tạo CO rất độc và muội than.</p></div>
      <div class="the khung-mo-phong"><h2>2. Dãy alkane</h2>${T.thanhTruot('h6-n', 'Số nguyên tử C (n)', 1, 8, 1, tt.n, '')}
        <svg class="mo-phong" id="h6-svg" viewBox="0 0 820 170" role="img" aria-label="Công thức cấu tạo alkane"></svg><div id="h6-so"></div></div>
      <div class="the khung-mo-phong" id="h6-bep"><h2>3. Bếp đốt</h2>
        ${T.thanhTruot('h6-nc', 'Nhiên liệu (n)', 1, 8, 1, tt.nChay, '')}${T.thanhTruot('h6-o', 'Oxygen cấp (% lượng cần)', 0, 150, 5, tt.oxi, '%')}
        <svg class="mo-phong" id="h6-bsvg" viewBox="0 0 820 170" role="img" aria-label="Ngọn lửa"></svg><p class="nhan-xet" id="h6-bnx"></p></div>
      <div class="the khung-mo-phong" id="h6-cb"><h2>4. Cân bằng phương trình đốt cháy</h2>
        <label class="o-chon">Alkane <select id="h6-cbn">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}">${TEN[n]}</option>`).join('')}</select></label>
        <div id="h6-pt" style="font-size:1.15rem;font-weight:700;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px"></div><div id="h6-dem"></div><p class="nhan-xet" id="h6-cbnx"></p></div>`;
    T.ganTruot(khung, 'h6-n', (v) => { tt.n = v; veDay(); });
    T.ganTruot(khung, 'h6-nc', (v) => { tt.nChay = v; veBep(); });
    T.ganTruot(khung, 'h6-o', (v) => { tt.oxi = v; veBep(); });
    khung.querySelector('#h6-cbn').value = tt.nCB;
    khung.querySelector('#h6-cbn').onchange = (e) => { tt.nCB = +e.target.value; tt.cb = [1, 1, 1, 1]; veCB(); };
    veDay(); veBep(); veCB();
  }
  function veDay() {
    if (!K) return;
    const n = tt.n, x0 = 410 - (n - 1) * 42;
    let s = '';
    for (let i = 0; i < n; i++) { const x = x0 + i * 84; if (i) s += `<line x1="${x - 84 + 16}" y1="85" x2="${x - 16}" y2="85" stroke="#333" stroke-width="2"/>`; s += `<text x="${x}" y="91" text-anchor="middle" font-size="20" font-weight="700">C</text><line x1="${x}" y1="70" x2="${x}" y2="50" stroke="#333" stroke-width="2"/><text x="${x}" y="44" text-anchor="middle" font-size="16">H</text><line x1="${x}" y1="98" x2="${x}" y2="118" stroke="#333" stroke-width="2"/><text x="${x}" y="134" text-anchor="middle" font-size="16">H</text>`; }
    s += `<line x1="${x0 - 16}" y1="85" x2="${x0 - 36}" y2="85" stroke="#333" stroke-width="2"/><text x="${x0 - 46}" y="91" text-anchor="middle" font-size="16">H</text><line x1="${x0 + (n - 1) * 84 + 16}" y1="85" x2="${x0 + (n - 1) * 84 + 36}" y2="85" stroke="#333" stroke-width="2"/><text x="${x0 + (n - 1) * 84 + 46}" y="91" text-anchor="middle" font-size="16">H</text>`;
    K.querySelector('#h6-svg').innerHTML = s;
    K.querySelector('#h6-so').innerHTML = T.bangSo([['Tên', TEN[n]], ['Công thức', H.ct(ct(n))], ['Khối lượng phân tử', H.M(ct(n)) + ' amu'], ['Ở nhiệt độ thường', n <= 4 ? 'chất khí' : 'chất lỏng']]);
    if (API && tt.ghi !== n) { tt.ghi = n; API.ghiHoatDongHoc('alkane', ct(n)); }
  }
  function veBep() {
    if (!K) return;
    const du = tt.oxi >= 100, o = tt.oxi;
    const cao = 30 + Math.min(o, 150) * 0.6;
    K.querySelector('#h6-bsvg').innerHTML = `<rect x="350" y="140" width="120" height="16" rx="4" fill="#546e7a"/>${o > 0 ? `<path d="M410 ${140 - cao} q-40 ${cao * 0.6} -20 ${cao} h40 q20 ${-cao * 0.4} -20 ${-cao}" fill="${du ? '#42a5f5' : '#ffb300'}" opacity=".85"><animate attributeName="opacity" values=".7;1;.7" dur=".5s" repeatCount="indefinite"/></path>` : ''}${o > 0 && !du ? Array.from({ length: 5 }, (_, i) => `<circle cx="${395 + i * 8}" cy="${120 - cao - i * 6}" r="${6 + i}" fill="#424242" opacity=".5"/>`).join('') : ''}<text x="600" y="60" font-size="13">Cần ${T.soVN(heSo(tt.nChay)[1] / heSo(tt.nChay)[0], 1)} phân tử O₂</text><text x="600" y="80" font-size="13">cho 1 phân tử ${H.ct(ct(tt.nChay))}</text>`;
    K.querySelector('#h6-bnx').innerHTML = o === 0 ? 'Không có oxygen thì không cháy.' : du ? `Đủ oxygen: <b>cháy hoàn toàn</b>, ngọn lửa xanh, chỉ tạo CO₂ và H₂O.<br><span class="pt-hoa">${H.hienPT(ptChay(tt.nChay))}</span>${o > 120 ? '<br>Cấp quá nhiều không khí làm lạnh ngọn lửa, lãng phí nhiệt.' : ''}` : 'Thiếu oxygen: <b>cháy không hoàn toàn</b>, lửa vàng, có muội than (C) và khí <b>CO rất độc</b>. Không đun bếp trong phòng kín!';
  }
  function veCB() {
    if (!K) return;
    const n = tt.nCB, ds = [ct(n), 'O2', 'CO2', 'H2O'];
    K.querySelector('#h6-pt').innerHTML = ds.map((f, i) => `${i === 2 ? '<span>→</span>' : i ? '<span>+</span>' : ''}<span style="display:inline-flex;align-items:center;gap:3px"><button class="nut phu nho" data-i="${i}" data-d="-1">−</button><b style="min-width:22px;text-align:center">${tt.cb[i]}</b><button class="nut phu nho" data-i="${i}" data-d="1">+</button>${H.ct(f)}</span>`).join(' ');
    K.querySelectorAll('#h6-pt [data-i]').forEach((b) => (b.onclick = () => { const i = +b.dataset.i; tt.cb[i] = Math.max(1, Math.min(30, tt.cb[i] + +b.dataset.d)); veCB(); }));
    const trai = [[tt.cb[0], ds[0]], [tt.cb[1], 'O2']], phai = [[tt.cb[2], 'CO2'], [tt.cb[3], 'H2O']];
    const dem = (ve) => { const d = { C: 0, H: 0, O: 0 }; ve.forEach(([k, f]) => Object.entries(H.phanTich(f)).forEach(([e, x]) => (d[e] += k * x))); return d; };
    const a = dem(trai), b = dem(phai);
    K.querySelector('#h6-dem').innerHTML = T.bangSo(['C', 'H', 'O'].map((e) => [`Số ${e}: trái / phải`, `${a[e]} / ${b[e]} ${a[e] === b[e] ? '✔' : '✘'}`]));
    const ok = H.canBang(trai, phai), toiGian = tt.cb.reduce(ucln) === 1;
    K.querySelector('#h6-cbnx').innerHTML = ok ? (toiGian ? '🎉 Phương trình đã cân bằng với hệ số tối giản!' : 'Đã cân bằng nhưng các hệ số còn chia hết cho nhau – hãy rút gọn.') : 'Bấm + / − để số nguyên tử mỗi nguyên tố hai vế bằng nhau. Mẹo: cân bằng C, rồi H, cuối cùng O.';
  }

  /* ---------- Kiểm chứng ---------- */
  const hopLeN = (n) => Number.isInteger(+n) && +n >= 1 && +n <= 10;
  function kiemChung(cau, d) {
    if (!hopLeN(d.n)) return { hopLe: false, lyDo: 'n không hỗ trợ' };
    const n = +d.n;
    switch (cau.kiemChung.loai) {
      case 'ct_alkane': { const e = ct(n); if (H.chuan(cau.kiemChung.giaTri) !== e) return { hopLe: false, lyDo: 'Công thức đúng là ' + e }; return T.kiemLuaChon(cau, H.khopCT(e), e); }
      case 'khoi_luong_pt': return T.kiemSo(cau, H.M(ct(n)), 'amu');
      case 'he_so_o2': { const [a, b] = heSo(n); return T.kiemSo(cau, b / a * (d.theoMol1 ? 1 : a), ''); }
      case 'the_tich_co2': return T.kiemSo(cau, n * +d.V, 'L');
      case 'the_tich_o2': { const [a, b] = heSo(n); return T.kiemSo(cau, (b / a) * +d.V, 'L'); }
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- Sinh câu hỏi ---------- */
  const MP = (n) => ({ moTa: 'Xem ' + TEN[n], thamSo: { n } });
  function taoCauHoi(kyNang, mucDo) {
    const n = mucDo === 1 ? T.ngauNhien(1, 3) : mucDo === 2 ? T.ngauNhien(2, 5) : T.ngauNhien(4, 8);
    if (kyNang === 'cong_thuc') {
      if (mucDo <= 2) { const e = ct(n); return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Công thức phân tử của ${TEN[n]} (alkane có ${n} nguyên tử C) là:`, dung: H.ct(e), sai: [[H.ct('C' + (n > 1 ? n : '') + 'H' + 2 * n), 'NHAM_CT_CHUNG'], [H.ct('C' + (n > 1 ? n : '') + 'H' + (2 * n + 1)), 'NHAM_CT_CHUNG'], [H.ct('C' + (n > 1 ? n : '') + 'H' + (2 * n - 2 || 4) ), 'NHAM_CT_CHUNG'], [H.ct('C' + (n + 1) + 'H' + (2 * n + 2)), 'NHAM_CT_CHUNG']], goiY: 'Công thức chung CₙH₂ₙ₊₂.', giaiThich: `n = ${n} → ${H.ct(e)}.`, moPhong: MP(n), kiemChung: { loai: 'ct_alkane', duLieu: { n }, giaTri: e } }); }
      const e = H.M(ct(n));
      return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Khối lượng phân tử của ${TEN[n]} (${H.ct(ct(n))}) là:`, e, d: 0, donVi: 'amu', nhieu: [[12 * n + 2 * n, 'NHAM_CT_CHUNG'], [14 * n + 4, 'TINH_SAI_M'], [12 * n + 1, 'TINH_SAI_M'], [n + 2 * n + 2, 'TINH_SAI_M']], goiY: 'M = 12n + (2n + 2) = 14n + 2.', giaiThich: `M = 14×${n} + 2 = ${e} amu.`, moPhong: MP(n), kiemChung: { loai: 'khoi_luong_pt', duLieu: { n } } });
    }
    if (kyNang === 'phan_ung_chay') {
      const [a, b, c, dd] = heSo(n);
      if (mucDo === 1) { const n1 = T.chon([1, 3]); const [a1, b1] = heSo(n1); return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Khi cân bằng phương trình: ${H.ct(ct(n1))} + ?O₂ → ${n1}CO₂ + ${n1 + 1}H₂O, hệ số của O₂ là:`, e: b1 / a1, d: 0, donVi: '', nhieu: [[b1 / a1 + 1, 'SAI_CAN_BANG'], [n1 + 1, 'SAI_CAN_BANG'], [2 * n1 + 2, 'SAI_CAN_BANG'], [b1 / a1 * 2, 'SAI_CAN_BANG'], [n1, 'SAI_CAN_BANG']], goiY: 'Đếm số O ở vế phải: 2 × số CO₂ + số H₂O.', giaiThich: `Vế phải có ${2 * n1 + n1 + 1} nguyên tử O → cần ${b1 / a1} phân tử O₂.`, moPhong: { moTa: 'Cân bằng phương trình', thamSo: { nCB: n1 } }, kiemChung: { loai: 'he_so_o2', duLieu: { n: n1, theoMol1: true } } }); }
      if (mucDo === 2) { const V = T.chon([1, 2, 5, 10]); return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Đốt cháy hoàn toàn ${V} L ${TEN[n]} (${H.ct(ct(n))}). Thể tích khí CO₂ thu được (cùng điều kiện) là:`, e: n * V, d: 2, donVi: 'L', nhieu: [[V, 'SAI_TI_LE_THE_TICH'], [(n + 1) * V, 'SAI_TI_LE_THE_TICH'], [(b / a) * V, 'SAI_TI_LE_THE_TICH'], [2 * n * V, 'SAI_TI_LE_THE_TICH'], [n * V * 22.4, 'SAI_TI_LE_THE_TICH']], goiY: '1 phân tử CₙH₂ₙ₊₂ tạo n phân tử CO₂; tỉ lệ thể tích khí = tỉ lệ mol.', giaiThich: `${H.hienPT(ptChay(n))} → V(CO₂) = ${n} × ${V} = ${n * V} L.`, moPhong: MP(n), kiemChung: { loai: 'the_tich_co2', duLieu: { n, V } } }); }
      const V = T.chon([2, 4, 10]);
      return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Thể tích oxygen cần để đốt cháy hoàn toàn ${V} L ${TEN[n]} (cùng điều kiện) là:`, e: (b / a) * V, d: 2, donVi: 'L', nhieu: [[b * V, 'SAI_CAN_BANG'], [n * V, 'SAI_TI_LE_THE_TICH'], [(n + 1) * V, 'SAI_TI_LE_THE_TICH'], [(b / a) * V * 2, 'SAI_CAN_BANG'], [(b / a) * V / 2, 'SAI_CAN_BANG']], goiY: 'Cân bằng phương trình, lấy tỉ lệ hệ số O₂ / alkane.', giaiThich: `${H.hienPT(ptChay(n))} → V(O₂) = ${T.soVN(b / a)} × ${V} = ${T.soVN((b / a) * V)} L.`, moPhong: { moTa: 'Cân bằng phương trình', thamSo: { nCB: n } }, kiemChung: { loai: 'the_tich_o2', duLieu: { n, V } } });
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'h6-', [
    ['cau_tao', 1, 'Trong phân tử alkane, các nguyên tử carbon liên kết với nhau bằng:', 'Chỉ liên kết đơn', [['Liên kết đôi', 'NHAM_LIEN_KET'], ['Liên kết ba', 'NHAM_LIEN_KET'], ['Cả liên kết đơn và đôi', 'NHAM_LIEN_KET']], 'Alkane là hydrocarbon no.', 'Alkane chỉ có liên kết đơn.'],
    ['cau_tao', 2, 'Methane (CH₄) có cấu tạo:', 'Một nguyên tử C liên kết với 4 nguyên tử H bằng liên kết đơn', [['Hai nguyên tử C liên kết đôi', 'NHAM_LIEN_KET'], ['Một C liên kết với 2 H', 'NHAM_CT_CHUNG'], ['Bốn C liên kết vòng', 'NHAM_LIEN_KET']], 'Xem n = 1.', 'CH₄: C hoá trị IV liên kết 4 H.'],
    ['cau_tao', 3, 'Chất nào sau đây KHÔNG phải alkane?', 'C₂H₄', [['C₃H₈', 'NHAM_CT_CHUNG'], ['CH₄', 'NHAM_CT_CHUNG'], ['C₅H₁₂', 'NHAM_CT_CHUNG']], 'Kiểm tra theo CₙH₂ₙ₊₂.', 'C₂H₄ có dạng CₙH₂ₙ (alkene).'],
    ['ung_dung', 1, 'Thành phần chính của khí biogas và khí thiên nhiên là:', 'Methane', [['Butane', 'NHAM_UNG_DUNG'], ['Ethylene', 'NHAM_UNG_DUNG'], ['Carbon dioxide', 'NHAM_UNG_DUNG']], 'Khí sinh ra từ phân huỷ chất thải.', 'Methane CH₄.'],
    ['ung_dung', 2, 'Gas đun nấu trong gia đình (LPG) chủ yếu gồm:', 'Propane và butane', [['Methane và ethane', 'NHAM_UNG_DUNG'], ['Oxygen và nitrogen', 'NHAM_UNG_DUNG'], ['Hydrogen và carbon monoxide', 'NHAM_UNG_DUNG']], 'Nén thành lỏng trong bình.', 'LPG: propane, butane.'],
    ['ung_dung', 3, 'Vì sao không nên đun bếp than, bếp gas trong phòng kín?', 'Vì thiếu oxygen, nhiên liệu cháy không hoàn toàn tạo khí CO rất độc', [['Vì bếp sẽ cháy mạnh hơn', 'NHAM_CHAY'], ['Vì tạo quá nhiều oxygen', 'NHAM_CHAY'], ['Vì CO₂ làm nổ bếp', 'NHAM_CHAY']], 'Thử giảm oxygen ở bếp đốt.', 'Cháy không hoàn toàn sinh CO.'],
    ['phan_ung_chay', 2, 'Sản phẩm khi đốt cháy hoàn toàn một alkane là:', 'CO₂ và H₂O', [['CO và H₂', 'NHAM_CHAY'], ['C và H₂O', 'NHAM_CHAY'], ['CO₂ và H₂', 'NHAM_CHAY']], 'Đủ oxygen.', 'Cháy hoàn toàn tạo CO₂ và H₂O.']
  ], MP(1));

  const THU_THACH = [
    { ma: 'h6-tt1', kyNang: 'cong_thuc', mucDo: 2, de: 'Tìm alkane có khối lượng phân tử 58 amu (thành phần của gas đun nấu) bằng thanh trượt ở phần 2.', goiY: 'M = 14n + 2.', giaiThich: '14n + 2 = 58 → n = 4: butane C₄H₁₀.',
      batDau() { tt.n = 1; if (K) { T.datTruot(K, 'h6-n', 1); veDay(); } }, kiemTra() { return H.M(ct(tt.n)) === 58 ? { dat: true, phanHoi: 'Butane C₄H₁₀.' } : { dat: false, phanHoi: `${TEN[tt.n]}: M = ${H.M(ct(tt.n))}.` }; }, giaiMau() { tt.n = 4; } },
    { ma: 'h6-tt2', kyNang: 'phan_ung_chay', mucDo: 3, de: 'Cân bằng phương trình đốt cháy propane (phần 4) với hệ số tối giản.', goiY: 'C₃H₈: 3 CO₂, 4 H₂O, rồi đếm O.', giaiThich: 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.',
      batDau() { tt.nCB = 3; tt.cb = [1, 1, 1, 1]; if (K) { K.querySelector('#h6-cbn').value = 3; veCB(); } },
      kiemTra() { if (tt.nCB !== 3) return { dat: false, phanHoi: 'Hãy chọn propane.' }; const ok = H.canBang([[tt.cb[0], ct(3)], [tt.cb[1], 'O2']], [[tt.cb[2], 'CO2'], [tt.cb[3], 'H2O']]); return ok && tt.cb.reduce(ucln) === 1 ? { dat: true, phanHoi: 'Hệ số: ' + tt.cb.join(', ') } : { dat: false, phanHoi: ok ? 'Đã cân bằng nhưng chưa tối giản.' : 'Phương trình chưa cân bằng.' }; },
      giaiMau() { tt.nCB = 3; tt.cb = heSo(3); } },
    { ma: 'h6-tt3', kyNang: 'ung_dung', mucDo: 2, de: 'Đốt butane (n = 4) cháy hoàn toàn mà không lãng phí: lượng oxygen cấp từ 100% đến 120%.', goiY: 'Ở phần 3, đặt n = 4 và chỉnh lượng oxygen.', giaiThich: 'Đủ oxygen thì cháy hoàn toàn; quá nhiều không khí làm lạnh ngọn lửa.',
      batDau() { tt.nChay = 1; tt.oxi = 60; if (K) { T.datTruot(K, 'h6-nc', 1); T.datTruot(K, 'h6-o', 60); veBep(); } },
      kiemTra() { if (tt.nChay !== 4) return { dat: false, phanHoi: 'Nhiên liệu chưa phải butane.' }; return tt.oxi >= 100 && tt.oxi <= 120 ? { dat: true, phanHoi: `Butane cháy hoàn toàn với ${tt.oxi}% oxygen.` } : { dat: false, phanHoi: tt.oxi < 100 ? 'Thiếu oxygen – cháy không hoàn toàn.' : 'Thừa quá nhiều không khí.' }; },
      giaiMau() { tt.nChay = 4; tt.oxi = 110; } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'cau_tao', ten: 'Cấu tạo alkane', moTa: 'Liên kết đơn, mạch hở, methane' },
      { ma: 'cong_thuc', ten: 'Công thức, tên gọi', moTa: 'CₙH₂ₙ₊₂, tên, khối lượng phân tử' },
      { ma: 'phan_ung_chay', ten: 'Phản ứng cháy', moTa: 'Cân bằng, tính thể tích O₂, CO₂' },
      { ma: 'ung_dung', ten: 'Ứng dụng, an toàn', moTa: 'Biogas, LPG, cháy không hoàn toàn' }
    ],
    maLoi: [
      { ma: 'NHAM_CT_CHUNG', ten: 'Nhầm công thức chung', giaiThich: 'Alkane: CₙH₂ₙ₊₂.', moPhongGoiY: { moTa: 'Kéo thanh n', thamSo: { n: 3 } } },
      { ma: 'NHAM_LIEN_KET', ten: 'Nhầm loại liên kết', giaiThich: 'Alkane chỉ có liên kết đơn.', moPhongGoiY: { moTa: 'Xem ethane', thamSo: { n: 2 } } },
      { ma: 'TINH_SAI_M', ten: 'Tính sai khối lượng phân tử', giaiThich: 'M = 14n + 2.', moPhongGoiY: { moTa: 'Xem butane', thamSo: { n: 4 } } },
      { ma: 'SAI_CAN_BANG', ten: 'Cân bằng sai phương trình', giaiThich: 'Cân bằng C, rồi H, cuối cùng O; nhân đôi nếu O₂ lẻ.', moPhongGoiY: { moTa: 'Cân bằng ethane', thamSo: { nCB: 2 } } },
      { ma: 'SAI_TI_LE_THE_TICH', ten: 'Sai tỉ lệ thể tích khí', giaiThich: 'Cùng điều kiện, tỉ lệ thể tích = tỉ lệ hệ số.', moPhongGoiY: { moTa: 'Cân bằng propane', thamSo: { nCB: 3 } } },
      { ma: 'NHAM_CHAY', ten: 'Nhầm sản phẩm cháy', giaiThich: 'Đủ O₂: CO₂ + H₂O; thiếu O₂: thêm CO, muội than.', moPhongGoiY: { moTa: 'Giảm oxygen ở bếp đốt', thamSo: { oxi: 50 } } },
      { ma: 'NHAM_UNG_DUNG', ten: 'Nhầm ứng dụng', giaiThich: 'Biogas, khí thiên nhiên: methane; LPG: propane, butane.', moPhongGoiY: { moTa: 'Xem methane', thamSo: { n: 1 } } }
    ],
    phamViKienThuc: 'KHTN 9 – Alkane: hydrocarbon mạch hở, chỉ liên kết đơn, công thức chung CnH2n+2; methane, ethane, propane, butane (n = 1–8). Phản ứng cháy hoàn toàn tạo CO2 và H2O, cháy không hoàn toàn tạo CO, muội than; ứng dụng làm nhiên liệu (biogas, khí thiên nhiên, LPG). moPhong.thamSo: {"n":3} hoặc {"nCB":3} hoặc {"oxi":50}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON, n là số nguyên tử C (1–10). ct_alkane: {"n":3} → "C3H8" (lựa chọn viết công thức). khoi_luong_pt: {"n":4} → 58. he_so_o2: {"n":3,"theoMol1":true} → số phân tử O₂ cho 1 phân tử alkane (vd 5; với ethane là 3,5). the_tich_co2: {"n":3,"V":2} → L CO₂. the_tich_o2: {"n":3,"V":2} → L O₂.',
    loaiKiemChung: ['ct_alkane', 'khoi_luong_pt', 'he_so_o2', 'the_tich_co2', 'the_tich_o2'],
    veHoc,
    moPhongTheo(ts) {
      if (!K || !ts) return;
      if (ts.n) { tt.n = +ts.n; T.datTruot(K, 'h6-n', tt.n); veDay(); }
      if (ts.nCB) { tt.nCB = +ts.nCB; tt.cb = [1, 1, 1, 1]; K.querySelector('#h6-cbn').value = tt.nCB; veCB(); K.querySelector('#h6-cb').scrollIntoView({ behavior: 'smooth' }); }
      if (ts.oxi != null) { tt.oxi = +ts.oxi; T.datTruot(K, 'h6-o', tt.oxi); veBep(); K.querySelector('#h6-bep').scrollIntoView({ behavior: 'smooth' }); }
    },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'bac_thay_dot_chay', ten: 'Bậc thầy cân bằng' },
    kiemThu() { return [{ ten: 'Phương trình cháy n = 1..8 cân bằng', dat: [1, 2, 3, 4, 5, 6, 7, 8].every((n) => H.ptCanBang(ptChay(n))) }, { ten: 'Hệ số khớp bộ tìm hệ số tổng quát (CH4, C2H6, C3H8)', dat: [1, 2, 3].every((n) => heSo(n).join() === H.timHeSo([ct(n), 'O2'], ['CO2', 'H2O'], 8).join()) }]; }
  });
})();
