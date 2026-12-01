/* =========================================================
   HOÁ HỌC 5: HỢP CHẤT HỮU CƠ, CÔNG THỨC PHÂN TỬ
   Phân loại hydrocarbon / dẫn xuất; khối lượng phân tử; phần trăm nguyên tố.
   ========================================================= */
(function () {
  const T = PTN.tienIch, H = PTN.hoa;
  const ID = 'hoa-chat-huu-co';
  const VO_CO = ['CO', 'CO2', 'H2CO3', 'Na2CO3', 'CaCO3', 'K2CO3', 'BaCO3', 'NaHCO3'];
  const TEN = { CH4: 'methane', C2H6: 'ethane', C2H4: 'ethylene', C2H2: 'acetylene', C3H8: 'propane', C4H10: 'butane', C2H6O: 'ethylic alcohol (C₂H₅OH)', C2H4O2: 'acetic acid (CH₃COOH)', CH4O: 'methanol (CH₃OH)', C6H12O6: 'glucose', CH2O2: 'formic acid (HCOOH)', C3H8O: 'propanol', CO2: 'carbon dioxide', CO: 'carbon monoxide', C6H6: 'benzene' };
  // Công thức theo thứ tự C, H, O
  const viet = (c, h, o) => (c ? 'C' + (c > 1 ? c : '') : '') + (h ? 'H' + (h > 1 ? h : '') : '') + (o ? 'O' + (o > 1 ? o : '') : '');
  function phanLoai(f) {
    const ct = H.chuan(f); if (VO_CO.includes(ct)) return 'vo_co';
    const a = H.phanTich(ct); if (!a.C) return 'vo_co';
    const ng = Object.keys(a); if (ng.length === 1) return 'don_chat';
    return ng.every((e) => e === 'C' || e === 'H') ? 'hydrocarbon' : 'dan_xuat';
  }
  const phanTramC = (f) => (H.phanTich(f).C * 12 * 100) / H.M(f);
  const hopLe = (c, h, o) => c >= 1 && h <= 2 * c + 2 && h % 2 === 0;
  const TEN_LOAI = { hydrocarbon: 'Hydrocarbon', dan_xuat: 'Dẫn xuất của hydrocarbon', vo_co: 'Chất vô cơ', don_chat: 'Đơn chất' };

  const tt = { c: 1, h: 4, o: 0 };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Hợp chất hữu cơ</h2>
        <p><b>Hợp chất hữu cơ</b> là hợp chất của carbon (trừ CO, CO₂, H₂CO₃, muối carbonate…). Gồm:</p>
        <ul><li><b>Hydrocarbon</b>: chỉ chứa C và H (CH₄, C₂H₄…).</li><li><b>Dẫn xuất của hydrocarbon</b>: ngoài C, H còn có O, N, Cl… (C₂H₅OH, CH₃COOH…).</li></ul>
        <p>Trong hợp chất hữu cơ, carbon luôn có <b>hoá trị IV</b>, hydrogen hoá trị I, oxygen hoá trị II. Các nguyên tử carbon liên kết với nhau tạo <b>mạch carbon</b> (thẳng, nhánh, vòng).</p>
        <p><b>Công thức phân tử</b> cho biết thành phần và số nguyên tử mỗi nguyên tố → tính được khối lượng phân tử và phần trăm khối lượng các nguyên tố.</p></div>
      <div class="the khung-mo-phong"><h2>2. Xưởng lắp ráp phân tử</h2>
        ${T.thanhTruot('h5-c', 'Số nguyên tử C', 1, 6, 1, tt.c, '')}${T.thanhTruot('h5-h', 'Số nguyên tử H', 0, 14, 1, tt.h, '')}${T.thanhTruot('h5-o', 'Số nguyên tử O', 0, 6, 1, tt.o, '')}
        <svg class="mo-phong" id="h5-svg" viewBox="0 0 820 200" role="img" aria-label="Mô hình phân tử"></svg>
        <div id="h5-so"></div><p class="nhan-xet" id="h5-nx"></p></div>`;
    T.ganTruot(khung, 'h5-c', (v) => { tt.c = v; ve(); });
    T.ganTruot(khung, 'h5-h', (v) => { tt.h = v; ve(); });
    T.ganTruot(khung, 'h5-o', (v) => { tt.o = v; ve(); });
    ve();
  }
  function ve() {
    if (!K) return;
    const { c, h, o } = tt, ct = viet(c, h, o), ok = hopLe(c, h, o);
    let s = '';
    const x0 = 410 - (c - 1) * 45;
    for (let i = 0; i < c; i++) s += `${i ? `<line x1="${x0 + (i - 1) * 90}" y1="100" x2="${x0 + i * 90}" y2="100" stroke="#424242" stroke-width="4"/>` : ''}`;
    for (let i = 0; i < o; i++) { const x = x0 + (i % c) * 90 + 30, y = i < c ? 40 : 160; s += `<line x1="${x0 + (i % c) * 90}" y1="100" x2="${x}" y2="${y}" stroke="#424242" stroke-width="3"/><circle cx="${x}" cy="${y}" r="16" fill="#e53935"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="#fff" font-weight="700">O</text>`; }
    const viTriH = []; for (let i = 0; i < c; i++) [[-28, -40], [28, -40], [-28, 40], [28, 40]].forEach(([dx, dy]) => viTriH.push([x0 + i * 90 + dx, 100 + dy, i])); viTriH.push([x0 - 50, 100, 0], [x0 + (c - 1) * 90 + 50, 100, c - 1]);
    viTriH.slice(0, h).forEach(([x, y, i]) => { s += `<line x1="${x0 + i * 90}" y1="100" x2="${x}" y2="${y}" stroke="#9e9e9e" stroke-width="2"/><circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#757575"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11">H</text>`; });
    for (let i = 0; i < c; i++) s += `<circle cx="${x0 + i * 90}" cy="100" r="20" fill="#212121"/><text x="${x0 + i * 90}" y="106" text-anchor="middle" fill="#fff" font-weight="700">C</text>`;
    K.querySelector('#h5-svg').innerHTML = s;
    const loai = phanLoai(ct);
    K.querySelector('#h5-so').innerHTML = T.bangSo([['Công thức phân tử', H.ct(ct)], ['Khối lượng phân tử', T.soVN(H.M(ct), 1) + ' amu'], ['% khối lượng C', T.soVN(phanTramC(ct), 1) + '%'], ['Loại', TEN_LOAI[loai]]]);
    K.querySelector('#h5-nx').innerHTML = !ok ? (h % 2 ? '⚠ Số nguyên tử H lẻ: với C (hoá trị IV), O (II), H (I) thì phân tử bền phải có số H chẵn.' : `⚠ Quá nhiều H: ${c} nguyên tử C chỉ liên kết tối đa ${2 * c + 2} nguyên tử H.`) : `✔ Phân tử hợp lí${TEN[ct] ? ': <b>' + TEN[ct] + '</b>' : ''}. ${loai === 'vo_co' ? 'Chứa carbon nhưng là <b>chất vô cơ</b> (ngoại lệ).' : loai === 'hydrocarbon' ? 'Chỉ có C và H → hydrocarbon.' : 'Có thêm O → dẫn xuất của hydrocarbon.'}`;
    if (API && tt.ghi !== ct) { tt.ghi = ct; API.ghiHoatDongHoc('lap_phan_tu', ct); }
  }

  /* ---------- Kiểm chứng ---------- */
  const nhanLoai = (s) => { const c = String(s).trim().toLowerCase(); return c.startsWith('hydrocarbon') ? 'hydrocarbon' : c.startsWith('dẫn xuất') ? 'dan_xuat' : c.startsWith('chất vô cơ') || c.startsWith('vô cơ') ? 'vo_co' : c.startsWith('đơn chất') ? 'don_chat' : null; };
  function kiemChung(cau, d) {
    let ct; try { ct = H.chuan(d.ct); H.M(ct); } catch (e) { return { hopLe: false, lyDo: 'Công thức không hợp lệ' }; }
    switch (cau.kiemChung.loai) {
      case 'khoi_luong_pt': return T.kiemSo(cau, H.M(ct), 'amu');
      case 'phan_tram_c': return T.kiemSo(cau, phanTramC(ct), '%');
      case 'so_nguyen_tu': { const n = H.phanTich(ct)[d.ng] || 0; return T.kiemSo(cau, n, ''); }
      case 'phan_loai': { const e = phanLoai(ct); if (String(cau.kiemChung.giaTri).trim() !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => nhanLoai(s) === e, e); }
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- Sinh câu hỏi ---------- */
  const MP = (ct) => { const a = H.phanTich(ct); return { moTa: 'Lắp phân tử ' + H.ct(ct), thamSo: { c: a.C || 1, h: a.H || 0, o: a.O || 0 } }; };
  const tenCT = (ct) => H.ct(ct) + (TEN[ct] ? ` (${TEN[ct]})` : '');
  function cauLoai(kyNang, mucDo, ct) {
    const e = phanLoai(ct);
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Chất ${tenCT(ct)} thuộc loại nào?`, dung: TEN_LOAI[e], sai: Object.keys(TEN_LOAI).filter((k) => k !== e).map((k) => [TEN_LOAI[k], e === 'vo_co' || k === 'vo_co' ? 'NHAM_VO_CO' : 'NHAM_HC_DX']), goiY: 'Có carbon không? Có phải CO, CO₂, muối carbonate? Ngoài C, H còn nguyên tố nào?', giaiThich: `${H.ct(ct)} → ${TEN_LOAI[e]}.`, moPhong: e === 'vo_co' ? null : MP(ct), kiemChung: { loai: 'phan_loai', duLieu: { ct }, giaTri: e } });
  }
  function cauM(kyNang, mucDo, ct) {
    const a = H.phanTich(ct), e = H.M(ct);
    return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Khối lượng phân tử của ${tenCT(ct)} là (C = 12, H = 1, O = 16):`, e, d: 0, donVi: 'amu', nhieu: [[12 + 1 + (a.O ? 16 : 0), 'TINH_SAI_M'], [(a.C || 0) + (a.H || 0) + (a.O || 0), 'TINH_SAI_M'], [e + 12, 'TINH_SAI_M'], [e - 16 * (a.O || 0) + (a.O ? 0 : 2), 'TINH_SAI_M'], [(a.C || 0) * 12 + (a.H || 0) * 1 + (a.O || 0) * 8, 'TINH_SAI_M']], goiY: 'M = số C × 12 + số H × 1 + số O × 16.', giaiThich: `M = ${a.C || 0}×12 + ${a.H || 0}×1${a.O ? ` + ${a.O}×16` : ''} = ${e} amu.`, moPhong: MP(ct), kiemChung: { loai: 'khoi_luong_pt', duLieu: { ct } } });
  }
  function cauPhanTram(kyNang, mucDo, ct) {
    const a = H.phanTich(ct), e = phanTramC(ct);
    return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Phần trăm khối lượng carbon trong ${tenCT(ct)} là:`, e, d: 1, donVi: '%', nhieu: [[(a.C / (a.C + a.H + (a.O || 0))) * 100, 'TINH_SAI_PHAN_TRAM'], [(12 * 100) / H.M(ct), 'TINH_SAI_PHAN_TRAM'], [100 - e, 'TINH_SAI_PHAN_TRAM'], [(a.C * 12 * 100) / (a.C * 12 + (a.O || 0) * 16 || 1) , 'TINH_SAI_PHAN_TRAM'], [e / 2, 'TINH_SAI_PHAN_TRAM']], goiY: '%C = (số C × 12) / M × 100%.', giaiThich: `%C = ${a.C}×12 / ${H.M(ct)} × 100% = ${T.soVN(e, 1)}%.`, moPhong: MP(ct), kiemChung: { loai: 'phan_tram_c', duLieu: { ct } } });
  }
  function cauDem(kyNang, mucDo, ct, ng) {
    const n = H.phanTich(ct)[ng] || 0, a = H.phanTich(ct);
    return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Một phân tử ${tenCT(ct)} có bao nhiêu nguyên tử ${ng}?`, e: n, d: 0, donVi: 'nguyên tử', nhieu: [[n + 1, 'DOC_SAI_CT'], [n - 1, 'DOC_SAI_CT'], [(a.C || 0) + (a.H || 0) + (a.O || 0), 'DOC_SAI_CT'], [n * 2, 'DOC_SAI_CT'], [n + 2, 'DOC_SAI_CT']], goiY: 'Đọc chỉ số dưới ngay sau kí hiệu nguyên tố.', giaiThich: `${H.ct(ct)} có ${n} nguyên tử ${ng}.`, moPhong: MP(ct), kiemChung: { loai: 'so_nguyen_tu', duLieu: { ct, ng } } });
  }
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'phan_loai': return cauLoai(kyNang, mucDo, T.chon(mucDo === 1 ? ['CH4', 'C2H6O', 'C2H4', 'C3H8'] : mucDo === 2 ? ['C2H4O2', 'C6H12O6', 'C4H10', 'CH4O'] : ['CO2', 'CaCO3', 'CO', 'Na2CO3', 'C2H6O']));
      case 'cong_thuc': return mucDo === 1 ? cauDem(kyNang, mucDo, T.chon(['C2H6', 'C3H8', 'C2H4O2', 'C6H12O6']), T.chon(['C', 'H'])) : cauM(kyNang, mucDo, T.chon(mucDo === 2 ? ['CH4', 'C2H4', 'C3H8', 'C4H10'] : ['C2H6O', 'C2H4O2', 'C6H12O6', 'CH4O']));
      case 'thanh_phan': return cauPhanTram(kyNang, mucDo, T.chon(mucDo === 1 ? ['CH4', 'C2H6'] : mucDo === 2 ? ['C2H4', 'C3H8', 'C4H10'] : ['C2H6O', 'C2H4O2', 'C6H12O6']));
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'h5-', [
    ['cau_tao', 1, 'Trong hợp chất hữu cơ, carbon luôn có hoá trị:', 'IV', [['II', 'SAI_HOA_TRI'], ['I', 'SAI_HOA_TRI'], ['III', 'SAI_HOA_TRI']], 'CH₄: 1 C liên kết 4 H.', 'Carbon hoá trị IV.'],
    ['cau_tao', 2, 'Phân tử nào sau đây KHÔNG thể tồn tại (theo hoá trị)?', 'C₂H₇', [['C₂H₆', 'SAI_HOA_TRI'], ['C₂H₄', 'SAI_HOA_TRI'], ['C₃H₈', 'SAI_HOA_TRI']], 'Số H tối đa = 2·C + 2, và phải chẵn.', '2 C liên kết tối đa 6 H, và số H lẻ là không hợp lí.'],
    ['cau_tao', 2, 'Công thức cấu tạo cho biết điều gì mà công thức phân tử không cho biết?', 'Thứ tự liên kết giữa các nguyên tử trong phân tử', [['Số nguyên tử mỗi nguyên tố', 'DOC_SAI_CT'], ['Khối lượng phân tử', 'TINH_SAI_M'], ['Tên các nguyên tố', 'DOC_SAI_CT']], 'C₂H₆O có hai chất khác nhau.', 'Cùng C₂H₆O: ethylic alcohol và dimethyl ether khác nhau về cấu tạo.'],
    ['cau_tao', 3, 'Các nguyên tử carbon có thể liên kết với nhau tạo thành:', 'Mạch thẳng, mạch nhánh và mạch vòng', [['Chỉ mạch thẳng', 'SAI_HOA_TRI'], ['Chỉ mạch vòng', 'SAI_HOA_TRI'], ['Không liên kết với nhau được', 'SAI_HOA_TRI']], 'Benzene có vòng 6 C.', 'Mạch carbon có 3 dạng.'],
    ['phan_loai', 1, 'Hợp chất hữu cơ là:', 'Hợp chất của carbon (trừ CO, CO₂, H₂CO₃, muối carbonate…)', [['Mọi hợp chất có chứa oxygen', 'NHAM_VO_CO'], ['Mọi hợp chất có chứa carbon, không có ngoại lệ', 'NHAM_VO_CO'], ['Chất chỉ có trong cơ thể sống', 'NHAM_VO_CO']], 'Nhớ các ngoại lệ.', 'Định nghĩa theo SGK.'],
    ['thanh_phan', 3, 'Đốt cháy một hydrocarbon chỉ thu được CO₂ và H₂O. Kết luận chắc chắn đúng là:', 'Phân tử chứa nguyên tố C và H', [['Phân tử chứa C, H và O', 'NHAM_HC_DX'], ['Phân tử chỉ chứa C', 'NHAM_HC_DX'], ['Phân tử chứa N', 'NHAM_HC_DX']], 'O có thể đến từ oxygen không khí.', 'C → CO₂, H → H₂O; oxygen có thể từ không khí.']
  ], null);

  const datLai = () => { tt.c = 1; tt.h = 4; tt.o = 0; if (K) { T.datTruot(K, 'h5-c', 1); T.datTruot(K, 'h5-h', 4); T.datTruot(K, 'h5-o', 0); ve(); } };
  const hienTai = () => viet(tt.c, tt.h, tt.o);
  const THU_THACH = [
    { ma: 'h5-tt1', kyNang: 'cong_thuc', mucDo: 2, de: 'Lắp một HYDROCARBON hợp lí có khối lượng phân tử 30 amu.', goiY: 'Chỉ dùng C và H; thử 2 nguyên tử C.', giaiThich: 'C₂H₆ (ethane): 2×12 + 6 = 30.',
      batDau: datLai, kiemTra() { const ct = hienTai(); return hopLe(tt.c, tt.h, tt.o) && tt.o === 0 && H.M(ct) === 30 ? { dat: true, phanHoi: H.ct(ct) + ' – M = 30.' } : { dat: false, phanHoi: `${H.ct(ct)}: M = ${H.M(ct)}${hopLe(tt.c, tt.h, tt.o) ? '' : ', chưa hợp lí'}${tt.o ? ', có O' : ''}.` }; }, giaiMau() { tt.c = 2; tt.h = 6; tt.o = 0; } },
    { ma: 'h5-tt2', kyNang: 'phan_loai', mucDo: 2, de: 'Lắp một DẪN XUẤT của hydrocarbon hợp lí có M = 46 amu (ví dụ có trong rượu).', goiY: 'Có O; thử C₂…O.', giaiThich: 'C₂H₆O (ethylic alcohol) hoặc CH₂O₂ (formic acid) đều có M = 46.',
      batDau: datLai, kiemTra() { const ct = hienTai(); return hopLe(tt.c, tt.h, tt.o) && tt.o > 0 && tt.h > 0 && H.M(ct) === 46 ? { dat: true, phanHoi: H.ct(ct) + ' – M = 46' + (TEN[ct] ? ', ' + TEN[ct] : '') + '.' } : { dat: false, phanHoi: `${H.ct(ct)}: M = ${H.M(ct)}.` }; }, giaiMau() { tt.c = 2; tt.h = 6; tt.o = 1; } },
    { ma: 'h5-tt3', kyNang: 'thanh_phan', mucDo: 3, de: 'Lắp phân tử có 2 nguyên tử C, có oxygen, M = 60 amu (thành phần chính của giấm).', goiY: '24 + số H + 16 × số O = 60.', giaiThich: 'C₂H₄O₂ (CH₃COOH): 24 + 4 + 32 = 60.',
      batDau: datLai, kiemTra() { const ct = hienTai(); return tt.c === 2 && tt.o > 0 && hopLe(tt.c, tt.h, tt.o) && H.M(ct) === 60 ? { dat: true, phanHoi: 'Acetic acid ' + H.ct(ct) + '.' } : { dat: false, phanHoi: `${H.ct(ct)}: M = ${H.M(ct)}.` }; }, giaiMau() { tt.c = 2; tt.h = 4; tt.o = 2; } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'phan_loai', ten: 'Phân loại chất', moTa: 'Hữu cơ/vô cơ; hydrocarbon/dẫn xuất' },
      { ma: 'cau_tao', ten: 'Hoá trị, mạch carbon', moTa: 'C hoá trị IV, công thức cấu tạo, mạch carbon' },
      { ma: 'cong_thuc', ten: 'Công thức phân tử, M', moTa: 'Đọc công thức, tính khối lượng phân tử' },
      { ma: 'thanh_phan', ten: 'Thành phần phần trăm', moTa: 'Phần trăm khối lượng nguyên tố' }
    ],
    maLoi: [
      { ma: 'NHAM_VO_CO', ten: 'Quên ngoại lệ chất vô cơ chứa carbon', giaiThich: 'CO, CO₂, H₂CO₃, muối carbonate là chất vô cơ.', moPhongGoiY: { moTa: 'Lắp CO₂ (1 C, 0 H, 2 O)', thamSo: { c: 1, h: 0, o: 2 } } },
      { ma: 'NHAM_HC_DX', ten: 'Nhầm hydrocarbon – dẫn xuất', giaiThich: 'Hydrocarbon chỉ có C, H; có thêm nguyên tố khác là dẫn xuất.', moPhongGoiY: { moTa: 'Lắp C₂H₆O', thamSo: { c: 2, h: 6, o: 1 } } },
      { ma: 'TINH_SAI_M', ten: 'Tính sai khối lượng phân tử', giaiThich: 'Nhân khối lượng nguyên tử với chỉ số rồi cộng lại.', moPhongGoiY: { moTa: 'Lắp C₂H₆', thamSo: { c: 2, h: 6, o: 0 } } },
      { ma: 'TINH_SAI_PHAN_TRAM', ten: 'Tính sai phần trăm khối lượng', giaiThich: '%C = khối lượng C trong phân tử / M × 100%.', moPhongGoiY: { moTa: 'Lắp CH₄', thamSo: { c: 1, h: 4, o: 0 } } },
      { ma: 'DOC_SAI_CT', ten: 'Đọc sai công thức', giaiThich: 'Chỉ số dưới cho biết số nguyên tử của nguyên tố đứng trước.', moPhongGoiY: { moTa: 'Lắp C₃H₈', thamSo: { c: 3, h: 8, o: 0 } } },
      { ma: 'SAI_HOA_TRI', ten: 'Sai hoá trị carbon', giaiThich: 'C hoá trị IV, H hoá trị I, O hoá trị II.', moPhongGoiY: { moTa: 'Thử thêm H vượt giới hạn', thamSo: { c: 2, h: 6, o: 0 } } }
    ],
    phamViKienThuc: 'KHTN 9 – Khái niệm hợp chất hữu cơ (trừ CO, CO2, H2CO3, muối carbonate), hydrocarbon và dẫn xuất của hydrocarbon; hoá trị C (IV), H (I), O (II); mạch carbon; công thức phân tử, công thức cấu tạo; khối lượng phân tử (C = 12, H = 1, O = 16); phần trăm khối lượng nguyên tố. moPhong.thamSo: {"c":2,"h":6,"o":1}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON, công thức viết liền không chỉ số dưới. khoi_luong_pt: {"ct":"C2H6O"} → M (amu). phan_tram_c: {"ct":"CH4"} → %C. so_nguyen_tu: {"ct":"C3H8","ng":"H"} → số nguyên tử. phan_loai: {"ct":"CO2"} → "hydrocarbon" | "dan_xuat" | "vo_co" | "don_chat"; lựa chọn đúng bắt đầu bằng "Hydrocarbon", "Dẫn xuất", "Chất vô cơ" hoặc "Đơn chất".',
    loaiKiemChung: ['khoi_luong_pt', 'phan_tram_c', 'so_nguyen_tu', 'phan_loai'],
    veHoc,
    moPhongTheo(ts) { if (!K || !ts || ts.c == null) return; tt.c = +ts.c; tt.h = +(ts.h || 0); tt.o = +(ts.o || 0); T.datTruot(K, 'h5-c', tt.c); T.datTruot(K, 'h5-h', tt.h); T.datTruot(K, 'h5-o', tt.o); ve(); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'kien_truc_su_phan_tu', ten: 'Kiến trúc sư phân tử' },
    kiemThu() { return [{ ten: 'Phân loại: CH4 hydrocarbon, C2H6O dẫn xuất, CO2 vô cơ, CaCO3 vô cơ', dat: phanLoai('CH4') === 'hydrocarbon' && phanLoai('C2H6O') === 'dan_xuat' && phanLoai('CO2') === 'vo_co' && phanLoai('CaCO3') === 'vo_co' }, { ten: 'M(C6H12O6) = 180; %C(CH4) = 75', dat: H.M('C6H12O6') === 180 && Math.abs(phanTramC('CH4') - 75) < 1e-9 }]; }
  });
})();
