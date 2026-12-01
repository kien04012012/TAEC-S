/* =========================================================
   HOÁ HỌC 7: ALKENE – ETHYLENE, PHẢN ỨNG CỘNG, TRÙNG HỢP
   ========================================================= */
(function () {
  const T = PTN.tienIch, H = PTN.hoa;
  const ID = 'hoa-alkene';
  const KHI = { CH4: { ten: 'methane', alkene: false }, C2H6: { ten: 'ethane', alkene: false }, C3H8: { ten: 'propane', alkene: false }, CO2: { ten: 'carbon dioxide', alkene: false }, C2H4: { ten: 'ethylene', alkene: true }, C3H6: { ten: 'propylene', alkene: true } };
  const TEN_ALKENE = ['', '', 'ethylene', 'propylene', 'butylene', 'pentene', 'hexene'];
  const ctAlkene = (n) => 'C' + n + 'H' + 2 * n;
  const V_CAN = 248; // mL alkene làm mất màu hết lượng bromine trong ống (0,01 mol)

  const tt = { khi: 'CH4', V: 0, nPE: 100 };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Ethylene và alkene</h2>
        <p><b>Ethylene</b> C₂H₄ (CH₂=CH₂) có một <b>liên kết đôi</b> C=C. Hydrocarbon mạch hở có một liên kết đôi gọi là <b>alkene</b>, công thức chung C<sub>n</sub>H<sub>2n</sub> (n ≥ 2).</p>
        <p>Liên kết đôi kém bền nên alkene có <b>phản ứng cộng</b>: làm <b>mất màu nước bromine</b> (CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br) – dùng để phân biệt alkene với alkane.</p>
        <p><b>Phản ứng trùng hợp</b>: nhiều phân tử ethylene nối với nhau tạo polyethylene (PE) làm túi nilon, màng bọc: nCH₂=CH₂ → (–CH₂–CH₂–)ₙ. Ethylene còn dùng kích thích quả mau chín.</p></div>
      <div class="the khung-mo-phong"><h2>2. Thử với nước bromine</h2>
        <label class="o-chon">Khí <select id="h7-khi">${Object.entries(KHI).map(([k, v]) => `<option value="${k}">${H.ct(k)} (${v.ten})</option>`).join('')}</select></label>
        ${T.thanhTruot('h7-v', 'Thể tích khí dẫn vào', 0, 500, 4, tt.V, 'mL')}
        <svg class="mo-phong" id="h7-svg" viewBox="0 0 820 220" role="img" aria-label="Ống nghiệm nước bromine"></svg><p class="nhan-xet" id="h7-nx"></p></div>
      <div class="the khung-mo-phong" id="h7-pe"><h2>3. Trùng hợp polyethylene</h2>${T.thanhTruot('h7-n', 'Số mắt xích n', 100, 3000, 100, tt.nPE, '')}
        <svg class="mo-phong" id="h7-psvg" viewBox="0 0 820 120" role="img" aria-label="Mạch polymer"></svg><div id="h7-pso"></div></div>`;
    khung.querySelector('#h7-khi').value = tt.khi;
    khung.querySelector('#h7-khi').onchange = (e) => { tt.khi = e.target.value; tt.V = 0; tt.ghi = null; T.datTruot(khung, 'h7-v', 0); ve(); };
    T.ganTruot(khung, 'h7-v', (v) => { tt.V = v; ve(); });
    T.ganTruot(khung, 'h7-n', (v) => { tt.nPE = v; vePE(); API && API.ghiHoatDongHoc('trung_hop', v); });
    ve(); vePE();
  }
  const conLai = () => (KHI[tt.khi].alkene ? Math.max(0, 1 - tt.V / V_CAN) : 1);
  function ve() {
    if (!K) return;
    const r = conLai(), mau = `rgba(230,120,20,${0.08 + 0.8 * r})`;
    K.querySelector('#h7-svg').innerHTML = `<path d="M380 20 v150 a30 30 0 0 0 60 0 v-150" fill="none" stroke="#78909c" stroke-width="3"/><path d="M382 70 v100 a28 28 0 0 0 56 0 v-100z" fill="${mau}"/>
      <path d="M200 40 H360 V185" fill="none" stroke="#90a4ae" stroke-width="4"/><text x="200" y="30" font-size="13">${H.ct(tt.khi)} (${KHI[tt.khi].ten})</text>
      ${tt.V > 0 ? Array.from({ length: 6 }, (_, i) => `<circle cx="${400 + (i % 3) * 8}" cy="190" r="4" fill="#fff" stroke="#90a4ae"><animate attributeName="cy" values="190;75" dur="${1 + (i % 3) * 0.3}s" begin="${i * 0.25}s" repeatCount="indefinite"/></circle>`).join('') : ''}
      <text x="520" y="90" font-size="14">Màu bromine còn lại: <tspan font-weight="700">${Math.round(r * 100)}%</tspan></text><rect x="520" y="105" width="200" height="16" rx="8" fill="#eceff1"/><rect x="520" y="105" width="${200 * r}" height="16" rx="8" fill="#ef6c00"/>`;
    const a = KHI[tt.khi].alkene;
    K.querySelector('#h7-nx').innerHTML = tt.V === 0 ? 'Chọn khí và kéo thanh để dẫn khí vào nước bromine (màu da cam).' : a ? (r > 0 ? `${H.ct(tt.khi)} có liên kết đôi: nước bromine đang <b>nhạt màu</b> dần.` : `Nước bromine <b>mất màu hoàn toàn</b>.${tt.V > V_CAN + 12 ? ' Khí dư thoát ra ngoài – lãng phí.' : ''}`) + `<br><span class="pt-hoa">${tt.khi === 'C2H4' ? 'CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br' : 'CH₂=CH–CH₃ + Br₂ → CH₂Br–CHBr–CH₃'}</span>` : `${H.ct(tt.khi)} không có liên kết đôi: nước bromine <b>không mất màu</b>, khí thoát ra.`;
    if (API && tt.V > 0 && tt.ghi !== tt.khi) { tt.ghi = tt.khi; API.ghiHoatDongHoc('nuoc_brom', tt.khi); }
  }
  function vePE() {
    if (!K) return;
    let s = '';
    for (let i = 0; i < 7; i++) { const x = 60 + i * 90; s += `<text x="${x}" y="65" font-size="15" font-weight="700">–CH₂–CH₂</text>`; }
    s += '<text x="752" y="65" font-size="18">…)ₙ</text><text x="40" y="65" font-size="30">(</text>';
    K.querySelector('#h7-psvg').innerHTML = s;
    K.querySelector('#h7-pso').innerHTML = T.bangSo([['Số mắt xích', tt.nPE], ['Phân tử khối PE', (28 * tt.nPE).toLocaleString('vi-VN') + ' amu'], ['Từ', tt.nPE + ' phân tử C₂H₄']]);
  }

  /* ---------- Kiểm chứng ---------- */
  const coKhong = (s) => { const c = String(s).trim().toLowerCase(); return c.startsWith('không') ? 'khong' : c.startsWith('có') ? 'co' : null; };
  function kiemChung(cau, d) {
    switch (cau.kiemChung.loai) {
      case 'mat_mau_brom': { const k = KHI[H.chuan(d.chat || '')]; if (!k) return { hopLe: false, lyDo: 'Chất không hỗ trợ' }; const e = k.alkene ? 'co' : 'khong'; if (String(cau.kiemChung.giaTri).trim() !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => coKhong(s) === e, e); }
      case 'ct_alkene': { const n = +d.n; if (!(n >= 2 && n <= 10)) return { hopLe: false, lyDo: 'n không hỗ trợ' }; const e = ctAlkene(n); if (H.chuan(cau.kiemChung.giaTri) !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, H.khopCT(e), e); }
      case 'khoi_luong_brom': return T.kiemSo(cau, (+d.m / 28) * 160, 'g');
      case 'phan_tu_khoi_pe': return T.kiemSo(cau, 28 * +d.n, 'amu');
      case 'so_mat_xich': return T.kiemSo(cau, +d.M / 28, '');
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- Sinh câu hỏi ---------- */
  const MP = (khi) => ({ moTa: 'Thử ' + H.ct(khi) + ' với nước bromine', thamSo: { khi } });
  function taoCauHoi(kyNang, mucDo) {
    if (kyNang === 'phan_ung_cong') {
      if (mucDo <= 2) {
        const khi = T.chon(mucDo === 1 ? ['CH4', 'C2H4', 'CO2'] : ['C2H6', 'C3H6', 'C3H8', 'C2H4']), co = KHI[khi].alkene;
        return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Dẫn khí ${H.ct(khi)} (${KHI[khi].ten}) vào nước bromine. Nước bromine có bị mất màu không?`, dung: co ? 'Có, vì phân tử có liên kết đôi C=C' : 'Không, vì phân tử không có liên kết đôi', sai: co ? [['Không, vì là hydrocarbon', 'NHAM_LIEN_KET'], ['Không, vì chỉ có liên kết đơn', 'NHAM_LIEN_KET'], ['Không, vì bromine không phản ứng với khí', 'NHAM_LIEN_KET']] : [['Có, vì mọi hydrocarbon làm mất màu bromine', 'NHAM_LIEN_KET'], ['Có, vì khí tan vào nước', 'NHAM_LIEN_KET'], ['Có, vì phân tử có liên kết đôi', 'NHAM_LIEN_KET']], goiY: 'Chỉ chất có liên kết đôi (alkene) mới cộng bromine.', giaiThich: co ? `${H.ct(khi)} là alkene.` : `${H.ct(khi)} không phải alkene.`, moPhong: MP(khi), kiemChung: { loai: 'mat_mau_brom', duLieu: { chat: khi }, giaTri: co ? 'co' : 'khong' } });
      }
      const m = T.chon([1.4, 2.8, 5.6, 0.56]), e = (m / 28) * 160;
      return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Dẫn ${T.soVN(m)} g ethylene vào dung dịch bromine dư. Khối lượng bromine (Br₂) đã phản ứng là (Br = 80):`, e, d: 2, donVi: 'g', nhieu: [[(m / 28) * 80, 'SAI_TI_LE_MOL'], [m * 160, 'SAI_TI_LE_MOL'], [(m / 28) * 160 * 2, 'SAI_TI_LE_MOL'], [m + 160, 'SAI_TI_LE_MOL']], goiY: 'C₂H₄ + Br₂ → C₂H₄Br₂, tỉ lệ 1 : 1. M(Br₂) = 160.', giaiThich: `n(C₂H₄) = ${T.soVN(m)}/28 = ${T.soVN(m / 28, 3)} mol → m(Br₂) = ${T.soVN(m / 28, 3)} × 160 = ${T.soVN(e)} g.`, moPhong: MP('C2H4'), kiemChung: { loai: 'khoi_luong_brom', duLieu: { m } } });
    }
    if (kyNang === 'cong_thuc') {
      const n = mucDo === 1 ? 2 : mucDo === 2 ? T.chon([3, 4]) : T.chon([5, 6]), e = ctAlkene(n);
      return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Alkene có ${n} nguyên tử carbon${TEN_ALKENE[n] ? ` (${TEN_ALKENE[n]})` : ''} có công thức phân tử là:`, dung: H.ct(e), sai: [[H.ct(`C${n}H${2 * n + 2}`), 'NHAM_CT_CHUNG'], [H.ct(`C${n}H${2 * n - 2}`), 'NHAM_CT_CHUNG'], [H.ct(`C${n}H${n}`), 'NHAM_CT_CHUNG'], [H.ct(`C${n}H${2 * n + 1}`), 'NHAM_CT_CHUNG']], goiY: 'Alkene: CₙH₂ₙ.', giaiThich: `${H.ct(e)}.`, moPhong: null, kiemChung: { loai: 'ct_alkene', duLieu: { n }, giaTri: e } });
    }
    if (kyNang === 'trung_hop') {
      if (mucDo === 1) return null;
      if (mucDo === 2) { const n = T.chon([500, 1000, 2000, 1500]), e = 28 * n; return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Một phân tử polyethylene có ${n} mắt xích. Phân tử khối của nó là:`, e, d: 0, donVi: 'amu', nhieu: [[14 * n, 'SAI_POLYMER'], [n + 28, 'SAI_POLYMER'], [30 * n, 'SAI_POLYMER'], [26 * n, 'SAI_POLYMER']], goiY: 'Mỗi mắt xích –CH₂–CH₂– có M = 28.', giaiThich: `M = 28 × ${n} = ${e}.`, moPhong: { moTa: 'Trùng hợp PE', thamSo: { nPE: Math.min(3000, n) } }, kiemChung: { loai: 'phan_tu_khoi_pe', duLieu: { n } } }); }
      const n = T.chon([1200, 2500, 4000, 5000]), M = 28 * n;
      return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Một mẫu polyethylene có phân tử khối trung bình ${M.toLocaleString('vi-VN')} amu. Số mắt xích trung bình là:`, e: n, d: 0, donVi: 'mắt xích', nhieu: [[M / 14, 'SAI_POLYMER'], [M / 30, 'SAI_POLYMER'], [M * 28, 'SAI_POLYMER'], [M / 26, 'SAI_POLYMER']], goiY: 'n = M / 28.', giaiThich: `n = ${M} / 28 = ${n}.`, moPhong: { moTa: 'Trùng hợp PE', thamSo: { nPE: Math.min(3000, n) } }, kiemChung: { loai: 'so_mat_xich', duLieu: { M } } });
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'h7-', [
    ['cau_tao', 1, 'Trong phân tử ethylene có:', 'Một liên kết đôi C=C', [['Chỉ liên kết đơn', 'NHAM_LIEN_KET'], ['Một liên kết ba', 'NHAM_LIEN_KET'], ['Hai liên kết đôi', 'NHAM_LIEN_KET']], 'CH₂=CH₂.', 'Ethylene có một liên kết đôi.'],
    ['cau_tao', 2, 'Vì sao ethylene dễ tham gia phản ứng cộng hơn ethane?', 'Vì liên kết đôi kém bền, dễ bị đứt một liên kết', [['Vì ethylene có nhiều H hơn', 'NHAM_LIEN_KET'], ['Vì ethylene là chất rắn', 'NHAM_LIEN_KET'], ['Vì ethane có liên kết đôi bền', 'NHAM_LIEN_KET']], 'So sánh liên kết.', 'Một liên kết trong liên kết đôi dễ đứt.'],
    ['cau_tao', 3, 'Để phân biệt khí methane và ethylene, nên dùng:', 'Nước bromine', [['Nước vôi trong', 'NHAM_LIEN_KET'], ['Quỳ tím', 'NHAM_LIEN_KET'], ['Đốt cháy rồi quan sát sản phẩm', 'NHAM_LIEN_KET']], 'Thử cả hai trong mô phỏng.', 'Ethylene làm mất màu nước bromine; methane thì không.'],
    ['trung_hop', 1, 'Polyethylene (PE) được tạo ra từ ethylene bằng phản ứng:', 'Trùng hợp', [['Thế', 'SAI_POLYMER'], ['Cháy', 'SAI_POLYMER'], ['Phân huỷ', 'SAI_POLYMER']], 'Nhiều phân tử nhỏ nối với nhau.', 'nCH₂=CH₂ → (–CH₂–CH₂–)ₙ.'],
    ['trung_hop', 2, 'Sản phẩm nào sau đây được làm từ polyethylene?', 'Túi nilon, màng bọc thực phẩm', [['Ống nước bằng gang', 'SAI_POLYMER'], ['Dây điện bằng đồng', 'SAI_POLYMER'], ['Cốc thuỷ tinh', 'SAI_POLYMER']], 'PE là chất dẻo.', 'PE dùng làm túi, màng bọc.'],
    ['ung_dung', 1, 'Ethylene được dùng trong nông nghiệp để:', 'Kích thích quả mau chín', [['Làm phân bón', 'NHAM_UNG_DUNG'], ['Diệt cỏ', 'NHAM_UNG_DUNG'], ['Tưới cây', 'NHAM_UNG_DUNG']], 'Chuối để cạnh táo chín nhanh hơn.', 'Ethylene là chất kích thích chín quả.'],
    ['ung_dung', 3, 'Vì sao rác thải túi nilon PE gây ô nhiễm lâu dài?', 'Vì PE rất bền, khó bị phân huỷ trong tự nhiên', [['Vì PE tan trong nước tạo acid', 'NHAM_UNG_DUNG'], ['Vì PE dễ cháy trong không khí', 'NHAM_UNG_DUNG'], ['Vì PE là chất khí độc', 'NHAM_UNG_DUNG']], 'Mạch polymer rất dài, chỉ có liên kết đơn.', 'PE tồn tại hàng trăm năm.'],
    ['ung_dung', 2, 'Đốt cháy hoàn toàn ethylene thu được:', 'CO₂ và H₂O', [['CO và H₂', 'NHAM_UNG_DUNG'], ['C₂H₄Br₂', 'NHAM_LIEN_KET'], ['Polyethylene', 'SAI_POLYMER']], 'Giống mọi hydrocarbon.', 'C₂H₄ + 3O₂ → 2CO₂ + 2H₂O.']
  ], MP('C2H4'));

  const datLai = () => { tt.khi = 'CH4'; tt.V = 0; if (K) { K.querySelector('#h7-khi').value = 'CH4'; T.datTruot(K, 'h7-v', 0); ve(); } };
  const THU_THACH = [
    { ma: 'h7-tt1', kyNang: 'phan_ung_cong', mucDo: 1, de: 'Làm nước bromine mất màu hoàn toàn.', goiY: 'Chọn khí có liên kết đôi.', giaiThich: 'Alkene cộng bromine làm mất màu.',
      batDau: datLai, kiemTra() { return conLai() === 0 ? { dat: true, phanHoi: 'Đã mất màu hoàn toàn với ' + H.ct(tt.khi) + '.' } : { dat: false, phanHoi: `Màu còn ${Math.round(conLai() * 100)}%.` }; }, giaiMau() { tt.khi = 'C2H4'; tt.V = 300; } },
    { ma: 'h7-tt2', kyNang: 'phan_ung_cong', mucDo: 3, de: 'Làm mất màu vừa hết nước bromine bằng ethylene, không để thừa quá 12 mL khí.', goiY: `Ống chứa 0,01 mol Br₂; 0,01 mol khí ở đkc chiếm 0,01 × 24,79 L.`, giaiThich: `Cần 0,01 mol C₂H₄ = 247,9 mL ≈ ${V_CAN} mL.`,
      batDau: datLai, kiemTra() { if (tt.khi !== 'C2H4') return { dat: false, phanHoi: 'Hãy dùng ethylene.' }; return tt.V >= V_CAN && tt.V <= V_CAN + 12 ? { dat: true, phanHoi: `${tt.V} mL – vừa đủ!` } : { dat: false, phanHoi: tt.V < V_CAN ? `Mới ${tt.V} mL, chưa mất màu hết.` : `${tt.V} mL – thừa khí.` }; }, giaiMau() { tt.khi = 'C2H4'; tt.V = V_CAN; } },
    { ma: 'h7-tt3', kyNang: 'trung_hop', mucDo: 2, de: 'Tạo phân tử polyethylene có phân tử khối 28 000 amu.', goiY: 'n = M / 28.', giaiThich: '28 000 / 28 = 1000 mắt xích.',
      batDau() { tt.nPE = 100; if (K) { T.datTruot(K, 'h7-n', 100); vePE(); } }, kiemTra() { return 28 * tt.nPE === 28000 ? { dat: true, phanHoi: '1000 mắt xích.' } : { dat: false, phanHoi: `M hiện tại ${28 * tt.nPE}.` }; }, giaiMau() { tt.nPE = 1000; } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'cau_tao', ten: 'Cấu tạo ethylene', moTa: 'Liên kết đôi, phân biệt với alkane' },
      { ma: 'cong_thuc', ten: 'Công thức alkene', moTa: 'CₙH₂ₙ' },
      { ma: 'phan_ung_cong', ten: 'Phản ứng cộng bromine', moTa: 'Làm mất màu nước bromine, tính lượng chất' },
      { ma: 'trung_hop', ten: 'Trùng hợp, polymer', moTa: 'Polyethylene, mắt xích, phân tử khối' },
      { ma: 'ung_dung', ten: 'Ứng dụng, môi trường', moTa: 'Kích thích chín quả, chất dẻo, rác thải nhựa' }
    ],
    maLoi: [
      { ma: 'NHAM_LIEN_KET', ten: 'Nhầm vai trò liên kết đôi', giaiThich: 'Chỉ chất có liên kết đôi C=C mới làm mất màu nước bromine.', moPhongGoiY: { moTa: 'Thử methane với nước bromine', thamSo: { khi: 'CH4' } } },
      { ma: 'NHAM_CT_CHUNG', ten: 'Nhầm công thức chung', giaiThich: 'Alkene CₙH₂ₙ; alkane CₙH₂ₙ₊₂.', moPhongGoiY: { moTa: 'Thử ethylene', thamSo: { khi: 'C2H4' } } },
      { ma: 'SAI_TI_LE_MOL', ten: 'Sai tỉ lệ mol khi tính', giaiThich: 'C₂H₄ + Br₂: tỉ lệ 1 : 1; M(Br₂) = 160.', moPhongGoiY: { moTa: 'Thử ethylene', thamSo: { khi: 'C2H4' } } },
      { ma: 'SAI_POLYMER', ten: 'Nhầm về polymer', giaiThich: 'Trùng hợp: n phân tử C₂H₄ → (–CH₂–CH₂–)ₙ, M = 28n.', moPhongGoiY: { moTa: 'Trùng hợp PE', thamSo: { nPE: 1000 } } },
      { ma: 'NHAM_UNG_DUNG', ten: 'Nhầm ứng dụng/tác động', giaiThich: 'Ethylene kích thích chín quả; PE khó phân huỷ.', moPhongGoiY: { moTa: 'Trùng hợp PE', thamSo: { nPE: 500 } } }
    ],
    phamViKienThuc: 'KHTN 9 – Ethylene C2H4 (CH2=CH2), alkene CnH2n có một liên kết đôi; phản ứng cộng bromine (làm mất màu nước bromine, phân biệt với alkane), phản ứng trùng hợp tạo polyethylene (PE, M = 28n), phản ứng cháy; ứng dụng kích thích quả chín, sản xuất chất dẻo; rác thải nhựa. moPhong.thamSo: {"khi":"C2H4"} (CH4, C2H6, C3H8, CO2, C2H4, C3H6) hoặc {"nPE":1000}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. mat_mau_brom: {"chat":"C2H4"} → "co" | "khong" (lựa chọn đúng bắt đầu "Có"/"Không"). ct_alkene: {"n":3} → "C3H6". khoi_luong_brom: {"m":2.8} → g Br₂ phản ứng với m g C₂H₄. phan_tu_khoi_pe: {"n":1000} → 28000. so_mat_xich: {"M":28000} → 1000.',
    loaiKiemChung: ['mat_mau_brom', 'ct_alkene', 'khoi_luong_brom', 'phan_tu_khoi_pe', 'so_mat_xich'],
    veHoc,
    moPhongTheo(ts) { if (!K || !ts) return; if (ts.khi && KHI[ts.khi]) { tt.khi = ts.khi; K.querySelector('#h7-khi').value = ts.khi; tt.V = 120; T.datTruot(K, 'h7-v', 120); ve(); } if (ts.nPE) { tt.nPE = Math.max(100, Math.min(3000, Math.round(ts.nPE / 100) * 100)); T.datTruot(K, 'h7-n', tt.nPE); vePE(); K.querySelector('#h7-pe').scrollIntoView({ behavior: 'smooth' }); } },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'phu_thuy_polymer', ten: 'Phù thuỷ polymer' },
    kiemThu() { return [{ ten: 'Phương trình cộng, cháy, ethylene cân bằng', dat: H.ptCanBang('C2H4 + Br2 -> C2H4Br2') && H.ptCanBang('C2H4 + 3O2 -> 2CO2 + 2H2O') }, { ten: 'Thể tích cần ≈ 0,01 × 24,79 L', dat: Math.abs(V_CAN - 0.01 * H.V_MOL * 1000) < 1 }]; }
  });
})();
