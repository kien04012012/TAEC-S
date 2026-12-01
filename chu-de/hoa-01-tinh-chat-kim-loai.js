/* =========================================================
   HOÁ HỌC 1: TÍNH CHẤT CHUNG CỦA KIM LOẠI
   Kim loại tác dụng với oxygen, nước, dung dịch acid, dung dịch muối.
   ========================================================= */
(function () {
  const T = PTN.tienIch, H = PTN.hoa;
  const ID = 'hoa-tinh-chat-kim-loai';
  const HOA_TRI = { K: 1, Na: 1, Mg: 2, Al: 3, Zn: 2, Fe: 2, Cu: 2, Ag: 1 };
  const GOC = { Cl: 1, SO4: 2, NO3: 1, O: 2, OH: 1 };
  const ucln = (a, b) => (b ? ucln(b, a % b) : a);
  // Lập công thức từ hoá trị: Al(III) + SO4(II) -> Al2(SO4)3
  const lapCT = (kl, ht, goc) => { const g = GOC[goc], l = (ht * g) / ucln(ht, g), a = l / ht, b = l / g; const gs = goc.length > 2 && /\d/.test(goc) || goc === 'OH' ? (b > 1 ? `(${goc})${b}` : goc) : goc + (b > 1 ? b : ''); return kl + (a > 1 ? a : '') + gs; };
  const GOC_CUA = { HCl: 'Cl', H2SO4: 'SO4', CuSO4: 'SO4', AgNO3: 'NO3', O2: 'O', H2O: 'OH' };
  const coPU = (kl, chat) => { const p = H.PU[chat][kl]; return p && p !== 'nguy'; };

  const tt = { kl: 'Zn', chat: 'HCl', lichSu: [], dang: null };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Kim loại có những tính chất hoá học nào?</h2>
        <p><b>Tác dụng với oxygen</b> tạo oxide: 2Mg + O₂ → 2MgO; 3Fe + 2O₂ → Fe₃O₄. Bạc, vàng không phản ứng.</p>
        <p><b>Tác dụng với nước</b>: K, Na, Ca phản ứng ở nhiệt độ thường tạo base và khí H₂: 2Na + 2H₂O → 2NaOH + H₂.</p>
        <p><b>Tác dụng với dung dịch acid</b> (HCl, H₂SO₄ loãng): kim loại đứng trước H tạo muối và khí H₂: Fe + 2HCl → FeCl₂ + H₂. Cu, Ag, Au không phản ứng.</p>
        <p><b>Tác dụng với dung dịch muối</b>: kim loại mạnh hơn đẩy kim loại yếu hơn ra khỏi muối: Fe + CuSO₄ → FeSO₄ + Cu.</p></div>
      <div class="the khung-mo-phong"><h2>2. Phòng thí nghiệm ảo</h2>
        <label class="o-chon">Kim loại <select id="h1-kl">${H.KL.map((k) => `<option value="${k}">${k} (${H.TEN_VN[k]})</option>`).join('')}</select></label>
        <label class="o-chon">Cho vào <select id="h1-chat">${Object.keys(H.PU).map((c) => `<option value="${c}">${H.TEN_CHAT[c]}</option>`).join('')}</select></label>
        <div class="hang-nut"><button class="nut" id="h1-lam">🧪 Tiến hành</button></div>
        <svg class="mo-phong" id="h1-svg" viewBox="0 0 820 240" role="img" aria-label="Ống nghiệm và kim loại"></svg>
        <p class="nhan-xet" id="h1-nx"></p><div id="h1-ls"></div></div>`;
    khung.querySelector('#h1-kl').value = tt.kl; khung.querySelector('#h1-chat').value = tt.chat;
    khung.querySelector('#h1-kl').onchange = (e) => { tt.kl = e.target.value; tt.dang = null; ve(); };
    khung.querySelector('#h1-chat').onchange = (e) => { tt.chat = e.target.value; tt.dang = null; ve(); };
    khung.querySelector('#h1-lam').onclick = lam;
    ve();
  }
  function lam() {
    const pt = H.PU[tt.chat][tt.kl];
    tt.dang = { kl: tt.kl, chat: tt.chat, co: !!pt && pt !== 'nguy', nguy: pt === 'nguy' };
    if (!tt.dang.nguy && !tt.lichSu.some((x) => x.kl === tt.kl && x.chat === tt.chat)) tt.lichSu.push(tt.dang);
    API && API.ghiHoatDongHoc('thi_nghiem', tt.kl + ' + ' + tt.chat);
    ve();
  }
  const MAU_DD = { O2: '#e3f2fd', H2O: '#e1f5fe', HCl: '#f1f8e9', H2SO4: '#f9fbe7', CuSO4: '#4fc3f7', AgNO3: '#fafafa' };
  function ve() {
    if (!K) return;
    const d = tt.dang, co = d && d.co, ch = tt.chat;
    let s = '';
    if (ch === 'O2') {
      s += `<path d="M300 60 v150 a20 20 0 0 0 20 20 h180 a20 20 0 0 0 20 -20 v-150" fill="#e3f2fd" stroke="#78909c" stroke-width="3"/><text x="410" y="50" text-anchor="middle" font-size="13">bình khí oxygen</text>
        <line x1="410" y1="20" x2="410" y2="140" stroke="#616161" stroke-width="3"/><rect x="395" y="140" width="30" height="40" rx="4" fill="${co ? '#ffcc80' : '#bdbdbd'}"/>
        ${co ? `<circle cx="410" cy="160" r="34" fill="rgba(255,193,7,.45)"><animate attributeName="r" values="28;38;28" dur="0.6s" repeatCount="indefinite"/></circle>` : ''}`;
    } else {
      const mau = co && ch === 'CuSO4' ? '#b3e5fc' : co && ch === 'AgNO3' && tt.kl === 'Cu' ? '#81d4fa' : co && ch === 'H2O' ? '#e8eaf6' : MAU_DD[ch];
      s += `<path d="M370 30 v170 a40 40 0 0 0 80 0 v-170" fill="none" stroke="#78909c" stroke-width="3"/><path d="M372 90 v110 a38 38 0 0 0 76 0 v-110 z" fill="${mau}"/>
        <rect x="400" y="60" width="20" height="150" rx="3" fill="#b0bec5"/>${co && ch === 'CuSO4' ? '<rect x="398" y="110" width="24" height="100" rx="3" fill="#c62828" opacity=".8"/>' : ''}${co && ch === 'AgNO3' ? '<rect x="398" y="110" width="24" height="100" rx="3" fill="#9e9e9e" opacity=".9"/>' : ''}
        ${co && H.molH2(tt.kl, ch) ? Array.from({ length: 8 }, (_, i) => `<circle cx="${388 + (i % 4) * 14}" cy="200" r="4" fill="#fff" stroke="#90a4ae"><animate attributeName="cy" values="205;95" dur="${1 + (i % 3) * 0.4}s" begin="${i * 0.2}s" repeatCount="indefinite"/></circle>`).join('') : ''}`;
    }
    s += `<text x="620" y="70" font-size="15" font-weight="700">${tt.kl} + ${ch === 'O2' ? 'O₂' : H.ct(ch)}</text>`;
    if (d) s += `<text x="620" y="100" font-size="14" fill="${d.co ? '#2e7d32' : '#c62828'}">${d.nguy ? '⚠ Nguy hiểm' : d.co ? '✔ Có phản ứng' : '✘ Không phản ứng'}</text>`;
    K.querySelector('#h1-svg').innerHTML = s;
    const pt = H.PU[ch][tt.kl];
    K.querySelector('#h1-nx').innerHTML = !d ? 'Chọn kim loại, chất phản ứng rồi bấm <b>Tiến hành</b>.' : `<b>Hiện tượng:</b> ${H.hienTuong(tt.kl, ch)}${d.co ? `<br><span class="pt-hoa">${H.hienPT(pt)}</span>` : ''}`;
    K.querySelector('#h1-ls').innerHTML = tt.lichSu.length ? T.bangSo(tt.lichSu.slice(-6).map((x) => [x.kl + ' + ' + H.ct(x.chat), x.co ? '✔ có phản ứng' : '✘ không'])) : '';
  }

  /* ---------- Kiểm chứng ---------- */
  const coKhong = (s) => { const c = String(s).trim().toLowerCase(); return c.startsWith('không') ? 'khong' : c.startsWith('có') ? 'co' : null; };
  const hopLeCap = (d) => d && H.PU[d.chat] && d.kl in H.PU[d.chat] && H.PU[d.chat][d.kl] !== 'nguy';
  function heSo(kl, chat) { const [t, p] = H.tachPT(H.PU[chat][kl]); return { kKL: t.find(([, f]) => f === kl)[0], kSP: p[0][0], sp: p[0][1] }; }
  function kiemChung(cau, d) {
    if (!hopLeCap(d)) return { hopLe: false, lyDo: 'Cặp chất không hỗ trợ' };
    switch (cau.kiemChung.loai) {
      case 'co_phan_ung': { const e = coPU(d.kl, d.chat) ? 'co' : 'khong'; if (String(cau.kiemChung.giaTri).trim() !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => coKhong(s) === e, e); }
      case 'san_pham': { const e = H.sanPham(d.kl, d.chat); if (!e) return { hopLe: false, lyDo: 'Không có phản ứng' }; if (H.chuan(cau.kiemChung.giaTri) !== e) return { hopLe: false, lyDo: 'Sản phẩm đúng là ' + e }; return T.kiemLuaChon(cau, H.khopCT(e), e); }
      case 'the_tich_h2': { const r = H.molH2(d.kl, d.chat); if (!r) return { hopLe: false, lyDo: 'Không tạo H2' }; return T.kiemSo(cau, (+d.m / H.NTK[d.kl]) * r * H.V_MOL, 'L'); }
      case 'khoi_luong_muoi': { if (!coPU(d.kl, d.chat)) return { hopLe: false, lyDo: 'Không có phản ứng' }; const h = heSo(d.kl, d.chat); return T.kiemSo(cau, (+d.m / H.NTK[d.kl]) * (h.kSP / h.kKL) * H.M(h.sp), 'g'); }
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- Sinh câu hỏi ---------- */
  const MP = (kl, chat) => ({ moTa: `Thử ${kl} với ${H.TEN_CHAT[chat]}`, thamSo: { kl, chat } });
  const tenPU = (kl, chat) => `${kl} (${H.TEN_VN[kl]}) ${chat === 'O2' ? 'được đốt trong oxygen' : 'được cho vào ' + H.TEN_CHAT[chat]}`;
  function cauCoKhong(kyNang, mucDo, kl, chat) {
    const co = coPU(kl, chat);
    const sai = co ? [['Không, vì kim loại này không đủ mạnh', 'NHAM_DAY_HOAT_DONG'], ['Không, vì cần đun nóng mạnh mới phản ứng', 'NGHI_KHONG_PU'], ['Không, vì kim loại không tác dụng với dung dịch', 'NGHI_KHONG_PU']] : [['Có, vì mọi kim loại đều phản ứng với chất này', 'NHAM_DAY_HOAT_DONG'], ['Có, tạo khí hydrogen', 'NHAM_DAY_HOAT_DONG'], ['Có, kim loại tan hết', 'NHAM_DAY_HOAT_DONG']];
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Khi ${tenPU(kl, chat)}, có xảy ra phản ứng hoá học không?`, dung: co ? 'Có, ' + ((x) => x[0].toLowerCase() + x.slice(1))(H.hienTuong(kl, chat).replace(/\.$/, '')) : 'Không, ' + (chat === 'CuSO4' || chat === 'AgNO3' ? `vì ${kl} hoạt động yếu hơn kim loại trong muối` : chat === 'O2' ? `vì ${kl} rất kém hoạt động` : chat === 'H2O' ? `vì ở nhiệt độ thường chỉ K, Na, Ca (đầu dãy) tác dụng với nước` : `vì ${kl} đứng sau H trong dãy hoạt động`), sai, goiY: 'Xem vị trí kim loại trong dãy hoạt động hoá học.', giaiThich: co ? H.hienPT(H.PU[chat][kl]) : 'Không xảy ra phản ứng.', moPhong: MP(kl, chat), kiemChung: { loai: 'co_phan_ung', duLieu: { kl, chat }, giaTri: co ? 'co' : 'khong' } });
  }
  function cauSanPham(kyNang, mucDo, kl, chat) {
    const e = H.sanPham(kl, chat), goc = GOC_CUA[chat];
    const sai = [1, 2, 3].filter((h) => lapCT(kl, h, goc) !== e).map((h) => [H.ct(lapCT(kl, h, goc)), 'NHAM_HOA_TRI']);
    if (chat === 'HCl' || chat === 'H2SO4') sai.push([H.ct(lapCT(kl, HOA_TRI[kl], goc === 'Cl' ? 'SO4' : 'Cl')), 'NHAM_SAN_PHAM']);
    if (chat === 'O2') sai.push(['Không tạo sản phẩm', 'NGHI_KHONG_PU']);
    if (chat === 'H2O') sai.push([H.ct(lapCT(kl, HOA_TRI[kl], 'O')), 'NHAM_SAN_PHAM'], ['Không tạo sản phẩm', 'NGHI_KHONG_PU']);
    sai.push([H.ct(lapCT(kl, HOA_TRI[kl], 'OH')), 'NHAM_SAN_PHAM']);
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Khi ${tenPU(kl, chat)}, ${chat === 'O2' ? 'oxide' : chat === 'H2O' ? 'base' : 'muối'} tạo thành có công thức là:`, dung: H.ct(e), sai: T.xaoTron(sai), goiY: kl === 'Fe' ? 'Sắt tạo muối sắt(II) với HCl, H₂SO₄ loãng, CuSO₄; đốt trong oxygen tạo oxide sắt từ.' : 'Dựa vào hoá trị của kim loại và của nhóm nguyên tử.', giaiThich: H.hienPT(H.PU[chat][kl]), moPhong: MP(kl, chat), kiemChung: { loai: 'san_pham', duLieu: { kl, chat }, giaTri: e } });
  }
  function cauTheTich(kyNang, mucDo) {
    const kl = T.chon(['Mg', 'Zn', 'Fe', 'Al']), chat = T.chon(['HCl', 'H2SO4']), nMol = T.chon([0.1, 0.2, 0.05, 0.3]), m = Math.round(nMol * H.NTK[kl] * 100) / 100, r = H.molH2(kl, chat), e = nMol * r * H.V_MOL;
    return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Cho ${T.soVN(m)} g ${kl} tác dụng hết với ${H.TEN_CHAT[chat]}. Thể tích khí H₂ thu được ở điều kiện chuẩn (25 °C, 1 bar) là:`, e, d: 3, donVi: 'L', nhieu: [[nMol * r * 22.4, 'TINH_SAI_MOL'], [nMol * H.V_MOL * (r === 1 ? 2 : 1), 'TINH_SAI_MOL'], [m * H.V_MOL, 'TINH_SAI_MOL'], [(nMol * H.V_MOL) / 2, 'TINH_SAI_MOL']], goiY: `n(${kl}) = m / M; xem tỉ lệ mol trong phương trình; V = n · 24,79.`, giaiThich: `${H.hienPT(H.PU[chat][kl])}. n(${kl}) = ${T.soVN(m)}/${H.NTK[kl]} = ${nMol} mol → n(H₂) = ${T.soVN(nMol * r, 3)} mol → V = ${T.soVN(e, 3)} L.`, moPhong: MP(kl, chat), kiemChung: { loai: 'the_tich_h2', duLieu: { kl, chat, m } } });
  }
  function cauMuoi(kyNang, mucDo) {
    const kl = T.chon(['Mg', 'Zn', 'Fe', 'Al']), chat = T.chon(['HCl', 'H2SO4', 'CuSO4']), nMol = T.chon([0.1, 0.2]), m = Math.round(nMol * H.NTK[kl] * 100) / 100, h = heSo(kl, chat), e = nMol * (h.kSP / h.kKL) * H.M(h.sp);
    return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Cho ${T.soVN(m)} g ${kl} phản ứng hết với ${H.TEN_CHAT[chat]}. Khối lượng muối ${H.ct(h.sp)} tạo thành là:`, e, d: 2, donVi: 'g', nhieu: [[nMol * H.M(h.sp), 'TINH_SAI_MOL'], [m + H.M(h.sp), 'TINH_SAI_MOL'], [e * 2, 'TINH_SAI_MOL'], [nMol * H.M(lapCT(kl, 3, GOC_CUA[chat])), 'NHAM_HOA_TRI']], goiY: `Viết phương trình, tính n(${kl}), suy ra n(muối), m = n · M.`, giaiThich: `${H.hienPT(H.PU[chat][kl])}. n(muối) = ${T.soVN(nMol * h.kSP / h.kKL, 3)} mol; M = ${H.M(h.sp)} → m = ${T.soVN(e)} g.`, moPhong: MP(kl, chat), kiemChung: { loai: 'khoi_luong_muoi', duLieu: { kl, chat, m } } });
  }
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'oxygen_nuoc': return mucDo === 1 ? cauCoKhong(kyNang, mucDo, T.chon(['Mg', 'Ag', 'Au', 'Cu', 'Al']), 'O2') : mucDo === 2 ? cauSanPham(kyNang, mucDo, T.chon(['Mg', 'Al', 'Zn', 'Cu', 'Na']), 'O2') : T.chon([() => cauSanPham(kyNang, mucDo, 'Fe', 'O2'), () => cauCoKhong(kyNang, mucDo, T.chon(['Na', 'K', 'Cu', 'Fe']), 'H2O'), () => cauSanPham(kyNang, mucDo, T.chon(['Na', 'K']), 'H2O')])();
      case 'acid': return mucDo === 1 ? cauCoKhong(kyNang, mucDo, T.chon(['Mg', 'Zn', 'Fe', 'Cu', 'Ag']), T.chon(['HCl', 'H2SO4'])) : cauSanPham(kyNang, mucDo, mucDo === 3 ? T.chon(['Fe', 'Al']) : T.chon(['Mg', 'Zn', 'Fe', 'Al']), T.chon(['HCl', 'H2SO4']));
      case 'muoi': return mucDo === 2 ? cauSanPham(kyNang, mucDo, ...T.chon([['Fe', 'CuSO4'], ['Zn', 'CuSO4'], ['Cu', 'AgNO3'], ['Mg', 'AgNO3'], ['Al', 'CuSO4']])) : cauCoKhong(kyNang, mucDo, ...T.chon(mucDo === 1 ? [['Fe', 'CuSO4'], ['Cu', 'CuSO4'], ['Zn', 'CuSO4'], ['Ag', 'CuSO4']] : [['Cu', 'AgNO3'], ['Ag', 'CuSO4'], ['Fe', 'AgNO3'], ['Au', 'AgNO3']]));
      case 'tinh_toan': return mucDo === 3 ? cauMuoi(kyNang, mucDo) : cauTheTich(kyNang, mucDo);
    }
    return null;
  }

  const NH = T.nganHangKhaiNiem(ID, 'h1-', [
    ['vat_ly', 1, 'Kim loại dẫn điện tốt nhất trong các kim loại sau là:', 'Bạc (Ag)', [['Sắt (Fe)', 'NHAM_TINH_CHAT_VL'], ['Nhôm (Al)', 'NHAM_TINH_CHAT_VL'], ['Chì (Pb)', 'NHAM_TINH_CHAT_VL']], 'Thứ tự dẫn điện: Ag > Cu > Au > Al > Fe.', 'Bạc dẫn điện tốt nhất, sau đó đến đồng.'],
    ['vat_ly', 1, 'Tính chất vật lí chung của kim loại gồm:', 'Tính dẻo, dẫn điện, dẫn nhiệt, có ánh kim', [['Giòn, không dẫn điện', 'NHAM_TINH_CHAT_VL'], ['Dẫn điện nhưng không dẫn nhiệt', 'NHAM_TINH_CHAT_VL'], ['Không có ánh kim', 'NHAM_TINH_CHAT_VL']], 'Nghĩ đến dây điện, nồi nấu, đồ trang sức.', 'Kim loại có tính dẻo, dẫn điện, dẫn nhiệt và ánh kim.'],
    ['vat_ly', 2, 'Vì sao dây điện trong nhà thường làm bằng đồng mà không bằng bạc?', 'Đồng dẫn điện tốt mà rẻ hơn bạc nhiều', [['Đồng dẫn điện tốt hơn bạc', 'NHAM_TINH_CHAT_VL'], ['Bạc không dẫn điện', 'NHAM_TINH_CHAT_VL'], ['Bạc quá cứng, không kéo sợi được', 'NHAM_TINH_CHAT_VL']], 'So sánh giá và khả năng dẫn điện.', 'Bạc dẫn điện tốt nhất nhưng đắt.'],
    ['vat_ly', 3, 'Nhôm được dùng làm giấy gói thực phẩm là nhờ tính chất:', 'Tính dẻo, dát mỏng được', [['Có ánh kim', 'NHAM_TINH_CHAT_VL'], ['Dẫn điện tốt', 'NHAM_TINH_CHAT_VL'], ['Khối lượng riêng lớn', 'NHAM_TINH_CHAT_VL']], 'Giấy bạc rất mỏng.', 'Kim loại dẻo, dát được thành lá mỏng.'],
    ['oxygen_nuoc', 2, 'Vì sao không cất natri (Na) trong lọ nước mà ngâm trong dầu hoả?', 'Vì Na phản ứng mạnh với nước và oxygen trong không khí', [['Vì Na tan trong dầu hoả', 'NGHI_KHONG_PU'], ['Vì Na nặng hơn nước', 'NHAM_TINH_CHAT_VL'], ['Vì nước làm Na bị gỉ chậm', 'NGHI_KHONG_PU']], 'Thử Na với nước trong phòng thí nghiệm ảo.', '2Na + 2H₂O → 2NaOH + H₂, phản ứng mãnh liệt.'],
    ['acid', 2, 'Kim loại nào sau đây KHÔNG tác dụng với dung dịch HCl?', 'Cu', [['Fe', 'NHAM_DAY_HOAT_DONG'], ['Zn', 'NHAM_DAY_HOAT_DONG'], ['Mg', 'NHAM_DAY_HOAT_DONG']], 'Kim loại đứng sau H.', 'Cu đứng sau H nên không đẩy được H ra khỏi acid.'],
    ['muoi', 3, 'Ngâm đinh sắt trong dung dịch CuSO₄ một thời gian. Hiện tượng đúng là:', 'Có lớp đồng đỏ bám trên đinh, màu xanh dung dịch nhạt dần', [['Đinh sắt tan, có khí thoát ra', 'NHAM_SAN_PHAM'], ['Không có hiện tượng gì', 'NHAM_DAY_HOAT_DONG'], ['Dung dịch chuyển sang màu đỏ', 'NHAM_SAN_PHAM']], 'Thử Fe với CuSO₄.', 'Fe + CuSO₄ → FeSO₄ + Cu.'],
    ['tinh_toan', 1, 'Ở điều kiện chuẩn (25 °C, 1 bar), 1 mol khí bất kì chiếm thể tích:', '24,79 L', [['22,4 L', 'TINH_SAI_MOL'], ['1 L', 'TINH_SAI_MOL'], ['2,479 L', 'TINH_SAI_MOL']], 'Điều kiện chuẩn theo SGK mới.', 'V = n × 24,79 L.']
  ], { moTa: 'Phòng thí nghiệm ảo', thamSo: {} });

  const xong = (dk) => tt.lichSu.some(dk);
  const THU_THACH = [
    { ma: 'h1-tt1', kyNang: 'acid', mucDo: 1, de: 'Điều chế khí hydrogen từ một kim loại và một dung dịch acid.', goiY: 'Chọn kim loại đứng trước H và dung dịch HCl hoặc H₂SO₄ loãng.', giaiThich: 'Kim loại đứng trước H tác dụng với acid giải phóng H₂.',
      batDau() { tt.lichSu = []; tt.dang = null; ve(); },
      kiemTra() { return xong((x) => x.co && (x.chat === 'HCl' || x.chat === 'H2SO4')) ? { dat: true, phanHoi: 'Đã thu được khí H₂.' } : { dat: false, phanHoi: 'Chưa có thí nghiệm nào tạo khí H₂ từ acid.' }; },
      giaiMau() { tt.lichSu.push({ kl: 'Zn', chat: 'HCl', co: true }); } },
    { ma: 'h1-tt2', kyNang: 'muoi', mucDo: 2, de: 'Mạ một lớp đồng màu đỏ lên bề mặt một kim loại khác.', goiY: 'Dùng dung dịch muối của đồng và một kim loại mạnh hơn đồng.', giaiThich: 'Kim loại mạnh hơn đẩy Cu ra khỏi dung dịch CuSO₄, Cu bám lên bề mặt.',
      batDau() { tt.lichSu = []; tt.dang = null; ve(); },
      kiemTra() { return xong((x) => x.co && x.chat === 'CuSO4') ? { dat: true, phanHoi: 'Lớp đồng đỏ đã bám lên kim loại.' } : { dat: false, phanHoi: 'Chưa có lớp đồng nào được tạo ra.' }; },
      giaiMau() { tt.lichSu.push({ kl: 'Fe', chat: 'CuSO4', co: true }); } },
    { ma: 'h1-tt3', kyNang: 'muoi', mucDo: 3, de: 'Tìm một kim loại KHÔNG tan trong dung dịch HCl nhưng lại phản ứng được với dung dịch AgNO₃. Làm cả hai thí nghiệm với kim loại đó để chứng minh.', goiY: 'Kim loại đứng sau H nhưng trước Ag.', giaiThich: 'Cu đứng sau H (không tác dụng HCl) nhưng trước Ag: Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag.',
      batDau() { tt.lichSu = []; tt.dang = null; ve(); },
      kiemTra() { const kl = H.KL.find((k) => xong((x) => x.kl === k && x.chat === 'HCl' && !x.co) && xong((x) => x.kl === k && x.chat === 'AgNO3' && x.co)); return kl ? { dat: true, phanHoi: `${kl}: không tan trong HCl, nhưng đẩy được Ag.` } : { dat: false, phanHoi: 'Chưa có kim loại nào được làm đủ hai thí nghiệm thoả mãn điều kiện.' }; },
      giaiMau() { tt.lichSu.push({ kl: 'Cu', chat: 'HCl', co: false }, { kl: 'Cu', chat: 'AgNO3', co: true }); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'vat_ly', ten: 'Tính chất vật lí', moTa: 'Dẻo, dẫn điện, dẫn nhiệt, ánh kim và ứng dụng' },
      { ma: 'oxygen_nuoc', ten: 'Với oxygen, nước', moTa: 'Tạo oxide; K, Na, Ca tác dụng với nước' },
      { ma: 'acid', ten: 'Với dung dịch acid', moTa: 'Kim loại trước H tạo muối và H₂' },
      { ma: 'muoi', ten: 'Với dung dịch muối', moTa: 'Kim loại mạnh đẩy kim loại yếu' },
      { ma: 'tinh_toan', ten: 'Tính theo phương trình', moTa: 'Thể tích H₂, khối lượng muối' }
    ],
    maLoi: [
      { ma: 'NHAM_DAY_HOAT_DONG', ten: 'Nhầm khả năng phản ứng', giaiThich: 'Kim loại sau H không tác dụng với acid; kim loại yếu không đẩy được kim loại mạnh.', moPhongGoiY: { moTa: 'Thử Cu với HCl', thamSo: { kl: 'Cu', chat: 'HCl' } } },
      { ma: 'NGHI_KHONG_PU', ten: 'Nghĩ là không phản ứng', giaiThich: 'Nhiều kim loại phản ứng ngay ở nhiệt độ thường.', moPhongGoiY: { moTa: 'Thử Fe với CuSO₄', thamSo: { kl: 'Fe', chat: 'CuSO4' } } },
      { ma: 'NHAM_HOA_TRI', ten: 'Lập sai công thức (hoá trị)', giaiThich: 'Fe tạo muối sắt(II) với HCl, H₂SO₄ loãng, CuSO₄; Al hoá trị III.', moPhongGoiY: { moTa: 'Thử Fe với HCl', thamSo: { kl: 'Fe', chat: 'HCl' } } },
      { ma: 'NHAM_SAN_PHAM', ten: 'Nhầm sản phẩm', giaiThich: 'Kim loại + acid → muối + H₂ (không tạo base, không tạo nước).', moPhongGoiY: { moTa: 'Thử Zn với HCl', thamSo: { kl: 'Zn', chat: 'HCl' } } },
      { ma: 'TINH_SAI_MOL', ten: 'Tính sai số mol/thể tích', giaiThich: 'n = m/M; theo tỉ lệ phương trình; V = n × 24,79 L ở điều kiện chuẩn.', moPhongGoiY: { moTa: 'Thử Al với HCl (tỉ lệ 2 : 3)', thamSo: { kl: 'Al', chat: 'HCl' } } },
      { ma: 'NHAM_TINH_CHAT_VL', ten: 'Nhầm tính chất vật lí', giaiThich: 'Kim loại dẻo, dẫn điện, dẫn nhiệt, có ánh kim.', moPhongGoiY: { moTa: 'Phòng thí nghiệm ảo', thamSo: {} } }
    ],
    phamViKienThuc: 'KHTN 9 – Tính chất chung của kim loại: tính chất vật lí (dẻo, dẫn điện, dẫn nhiệt, ánh kim); tác dụng với oxygen (Fe tạo Fe3O4, Ag và Au không phản ứng), với nước (K, Na, Ca), với dung dịch HCl, H2SO4 loãng (kim loại trước H, Fe tạo muối sắt(II)), với dung dịch muối (CuSO4, AgNO3). Tính thể tích khí ở điều kiện chuẩn 24,79 L/mol. Chỉ dùng các kim loại K, Na, Mg, Al, Zn, Fe, Cu, Ag, Au. Không dùng H2SO4 đặc, HNO3. moPhong.thamSo dạng {"kl":"Fe","chat":"CuSO4"} (chat: O2 | H2O | HCl | H2SO4 | CuSO4 | AgNO3).',
    quyUocKiemChung: 'duLieu là chuỗi JSON. co_phan_ung: {"kl":"Cu","chat":"HCl"} → "co" | "khong", lựa chọn đúng bắt đầu bằng "Có" hoặc "Không". san_pham: {"kl":"Fe","chat":"HCl"} → công thức chất sản phẩm đầu tiên (muối/oxide/base) viết thường không chỉ số dưới, vd "FeCl2"; lựa chọn viết công thức. the_tich_h2: {"kl":"Zn","chat":"HCl","m":6.5} → V (L) ở đkc. khoi_luong_muoi: {"kl","chat","m"} → khối lượng muối (g). Không dùng cặp kim loại kiềm với acid/muối.',
    loaiKiemChung: ['co_phan_ung', 'san_pham', 'the_tich_h2', 'khoi_luong_muoi'],
    veHoc,
    moPhongTheo(ts) { if (!K || !ts) return; if (ts.kl && H.KL.includes(ts.kl)) { tt.kl = ts.kl; K.querySelector('#h1-kl').value = ts.kl; } if (ts.chat && H.PU[ts.chat]) { tt.chat = ts.chat; K.querySelector('#h1-chat').value = ts.chat; } if (ts.kl && ts.chat) lam(); else ve(); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_kim_loai', ten: 'Thợ luyện kim nhí' },
    kiemThu() {
      const pts = Object.values(H.PU).flatMap((o) => Object.values(o)).filter((p) => p && p !== 'nguy');
      return [
        { ten: `${pts.length} phương trình trong bảng phản ứng đều cân bằng`, dat: pts.every(H.ptCanBang) },
        { ten: 'Lập công thức theo hoá trị: Al2(SO4)3, FeCl3, Cu(NO3)2', dat: lapCT('Al', 3, 'SO4') === 'Al2(SO4)3' && lapCT('Fe', 3, 'Cl') === 'FeCl3' && lapCT('Cu', 2, 'NO3') === 'Cu(NO3)2' && lapCT('Na', 1, 'OH') === 'NaOH' && lapCT('Fe', 3, 'OH') === 'Fe(OH)3' },
        { ten: 'Sản phẩm bảng phản ứng khớp lập công thức theo hoá trị', dat: ['HCl', 'H2SO4', 'CuSO4', 'AgNO3'].every((c) => ['Mg', 'Al', 'Zn', 'Fe'].every((k) => H.sanPham(k, c) === lapCT(k, HOA_TRI[k], GOC_CUA[c]))) }
      ];
    }
  });
})();
