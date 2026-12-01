/* =========================================================
   HOÁ HỌC 3: TÁCH KIM LOẠI, HỢP KIM
   Điện phân nóng chảy, nhiệt luyện, phương pháp vật lí; gang, thép, inox.
   ========================================================= */
(function () {
  const T = PTN.tienIch, H = PTN.hoa;
  const ID = 'hoa-tach-kim-loai';
  const CHAT = {
    NaCl: { kl: 'Na', ten: 'NaCl (muối ăn)', pp: 'dien_phan', pt: '2NaCl -> 2Na + Cl2' },
    MgCl2: { kl: 'Mg', ten: 'MgCl₂ (từ nước biển)', pp: 'dien_phan', pt: 'MgCl2 -> Mg + Cl2' },
    Al2O3: { kl: 'Al', ten: 'Al₂O₃ (quặng bauxite)', pp: 'dien_phan', pt: '2Al2O3 -> 4Al + 3O2' },
    ZnO: { kl: 'Zn', ten: 'ZnO', pp: 'nhiet_luyen', pt: 'ZnO + CO -> Zn + CO2' },
    Fe2O3: { kl: 'Fe', ten: 'Fe₂O₃ (quặng hematite)', pp: 'nhiet_luyen', pt: 'Fe2O3 + 3CO -> 2Fe + 3CO2' },
    CuO: { kl: 'Cu', ten: 'CuO', pp: 'nhiet_luyen', pt: 'CuO + H2 -> Cu + H2O' },
    Au: { kl: 'Au', ten: 'Vàng lẫn trong cát', pp: 'vat_ly', pt: null }
  };
  const PP = { dien_phan: 'Điện phân nóng chảy', nhiet_luyen: 'Nhiệt luyện (khử bằng C, CO, H₂ ở nhiệt độ cao)', vat_ly: 'Phương pháp vật lí (đãi, lọc)' };
  function ketQua(chat, pp) {
    const c = CHAT[chat];
    if (c.pp === pp) return { dat: true, nx: pp === 'vat_ly' ? 'Vàng tồn tại ở dạng tự do (đơn chất), chỉ cần đãi bằng nước để tách khỏi cát nhẹ hơn.' : `Thu được ${c.kl}. ${pp === 'dien_phan' ? 'Kim loại hoạt động mạnh chỉ tách được bằng điện phân nóng chảy.' : 'Kim loại hoạt động trung bình, yếu được tách bằng chất khử ở nhiệt độ cao.'}` };
    if (chat === 'Au') return { dat: false, nx: 'Vàng đã ở dạng đơn chất – không cần (và không nên) dùng phản ứng hoá học tốn kém.' };
    if (c.pp === 'dien_phan' && pp === 'nhiet_luyen') return { dat: false, nx: `C, CO, H₂ không khử được hợp chất của ${c.kl} – kim loại hoạt động mạnh. Không thu được ${c.kl}.` };
    if (c.pp === 'nhiet_luyen' && pp === 'dien_phan') return { dat: false, nx: `Về lí thuyết có thể thu được ${c.kl}, nhưng điện phân nóng chảy rất tốn năng lượng nên không dùng cho ${c.kl} trong công nghiệp.` };
    return { dat: false, nx: `${c.kl} ở dạng hợp chất, phương pháp vật lí không tách được.` };
  }
  // Phân loại hợp kim sắt
  const loaiHopKim = (C, Cr) => (C >= 2 && C <= 5 ? 'gang' : C < 2 ? (Cr >= 10.5 ? 'inox' : 'thep') : 'khac');
  const TEN_HK = { gang: 'Gang', thep: 'Thép', inox: 'Thép không gỉ (inox)', khac: 'Không phải gang hay thép' };

  const tt = { chat: 'Fe2O3', pp: 'nhiet_luyen', lan: null, C: 3.5, Cr: 0 };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Tách kim loại khỏi hợp chất</h2>
        <p>Trong tự nhiên, phần lớn kim loại ở dạng hợp chất trong quặng. Chọn phương pháp tách dựa vào <b>mức độ hoạt động</b> của kim loại:</p>
        <ul><li><b>K, Na, Ca, Mg, Al</b> (mạnh): điện phân nóng chảy hợp chất. Vd 2Al₂O₃ → 4Al + 3O₂ (điện phân nóng chảy, có cryolite).</li>
          <li><b>Zn, Fe, Pb, Cu</b> (trung bình, yếu): nhiệt luyện – dùng C, CO, H₂ khử oxide ở nhiệt độ cao. Vd Fe₂O₃ + 3CO → 2Fe + 3CO₂ (lò cao).</li>
          <li><b>Au, Pt</b>: có dạng tự do, tách bằng phương pháp vật lí (đãi vàng).</li></ul>
        <p><b>Hợp kim</b> là vật liệu gồm kim loại cơ bản và một số kim loại hoặc phi kim khác. <b>Gang</b>: sắt + 2–5% carbon (cứng, giòn). <b>Thép</b>: sắt + dưới 2% carbon (cứng, bền, dẻo). Thêm ≥ 10,5% chromium được <b>thép không gỉ (inox)</b>.</p></div>
      <div class="the khung-mo-phong"><h2>2. Nhà máy luyện kim</h2>
        <label class="o-chon">Nguyên liệu <select id="h3-chat">${Object.entries(CHAT).map(([k, v]) => `<option value="${k}">${v.ten}</option>`).join('')}</select></label>
        <label class="o-chon">Phương pháp <select id="h3-pp">${Object.entries(PP).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
        <div class="hang-nut"><button class="nut" id="h3-chay">🏭 Vận hành</button></div>
        <svg class="mo-phong" id="h3-svg" viewBox="0 0 820 220" role="img" aria-label="Nhà máy luyện kim"></svg><p class="nhan-xet" id="h3-nx"></p></div>
      <div class="the khung-mo-phong" id="h3-hk"><h2>3. Lò luyện hợp kim sắt</h2>
        ${T.thanhTruot('h3-c', 'Carbon', 0, 5, 0.1, tt.C, '%')}${T.thanhTruot('h3-cr', 'Chromium', 0, 20, 0.5, tt.Cr, '%')}
        <svg class="mo-phong" id="h3-hksvg" viewBox="0 0 820 160" role="img" aria-label="Thỏi hợp kim"></svg><p class="nhan-xet" id="h3-hknx"></p></div>`;
    khung.querySelector('#h3-chat').value = tt.chat; khung.querySelector('#h3-pp').value = tt.pp;
    khung.querySelector('#h3-chat').onchange = (e) => { tt.chat = e.target.value; tt.lan = null; veNM(); };
    khung.querySelector('#h3-pp').onchange = (e) => { tt.pp = e.target.value; tt.lan = null; veNM(); };
    khung.querySelector('#h3-chay').onclick = () => { tt.lan = { chat: tt.chat, pp: tt.pp, kq: ketQua(tt.chat, tt.pp) }; API && API.ghiHoatDongHoc('luyen_kim', tt.chat + '/' + tt.pp); veNM(); };
    T.ganTruot(khung, 'h3-c', (v) => { tt.C = v; veHK(); });
    T.ganTruot(khung, 'h3-cr', (v) => { tt.Cr = v; veHK(); API && API.ghiHoatDongHoc('hop_kim', tt.C + '%C ' + tt.Cr + '%Cr'); });
    veNM(); veHK();
  }
  function veNM() {
    if (!K) return;
    const l = tt.lan, c = CHAT[tt.chat];
    let s = `<rect x="60" y="70" width="140" height="90" rx="10" fill="#d7ccc8" stroke="#6d4c41" stroke-width="2"/><text x="130" y="120" text-anchor="middle" font-weight="700">${H.ct(tt.chat === 'Au' ? 'Au + cát' : tt.chat)}</text>
      <path d="M210 115 h90" stroke="#6d4c41" stroke-width="4" marker-end="url(#h3m)"/><defs><marker id="h3m" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#6d4c41"/></marker></defs>
      <rect x="310" y="40" width="200" height="150" rx="12" fill="${tt.pp === 'dien_phan' ? '#e3f2fd' : tt.pp === 'nhiet_luyen' ? '#ffe0b2' : '#e0f7fa'}" stroke="#455a64" stroke-width="2"/>
      <text x="410" y="70" text-anchor="middle" font-size="13" font-weight="700">${tt.pp === 'dien_phan' ? '⚡ Bể điện phân' : tt.pp === 'nhiet_luyen' ? '🔥 Lò nung + chất khử' : '💧 Máng đãi'}</text>
      ${tt.pp === 'dien_phan' ? '<rect x="360" y="90" width="14" height="80" fill="#424242"/><rect x="446" y="90" width="14" height="80" fill="#424242"/><text x="367" y="86" text-anchor="middle">−</text><text x="453" y="86" text-anchor="middle">+</text>' : tt.pp === 'nhiet_luyen' ? '<path d="M380 175 q15 -40 30 0 q15 -40 30 0" fill="#ff7043"/>' : '<path d="M340 150 q35 -20 70 0 t70 0" stroke="#0097a7" stroke-width="3" fill="none"/>'}
      <path d="M520 115 h90" stroke="#6d4c41" stroke-width="4" marker-end="url(#h3m)"/>`;
    if (l) s += l.kq.dat ? `<circle cx="680" cy="115" r="46" fill="${{ Na: '#eceff1', Mg: '#eceff1', Al: '#cfd8dc', Zn: '#b0bec5', Fe: '#78909c', Cu: '#d84315', Au: '#ffca28' }[c.kl]}" stroke="#37474f" stroke-width="2"/><text x="680" y="122" text-anchor="middle" font-size="20" font-weight="700">${c.kl}</text>` : `<text x="680" y="122" text-anchor="middle" font-size="40">✘</text>`;
    K.querySelector('#h3-svg').innerHTML = s;
    K.querySelector('#h3-nx').innerHTML = !l ? 'Chọn nguyên liệu và phương pháp rồi bấm <b>Vận hành</b>.' : (l.kq.dat ? '✔ ' : '✘ ') + l.kq.nx + (l.kq.dat && c.pt ? `<br><span class="pt-hoa">${H.hienPT(c.pt)}</span>` : '');
  }
  function veHK() {
    if (!K) return;
    const loai = loaiHopKim(tt.C, tt.Cr);
    const mau = loai === 'gang' ? '#546e7a' : loai === 'inox' ? '#cfd8dc' : '#90a4ae';
    K.querySelector('#h3-hksvg').innerHTML = `<path d="M200 50 h420 l40 60 h-500z" fill="${mau}" stroke="#263238" stroke-width="2"/><text x="410" y="95" text-anchor="middle" font-size="18" font-weight="700" fill="${loai === 'gang' ? '#fff' : '#263238'}">${TEN_HK[loai]}</text><text x="410" y="140" text-anchor="middle" font-size="13">Fe ${T.soVN(100 - tt.C - tt.Cr, 1)}% · C ${T.soVN(tt.C, 1)}% · Cr ${T.soVN(tt.Cr, 1)}%</text>`;
    K.querySelector('#h3-hknx').innerHTML = { gang: 'Gang: cứng, giòn, không rèn được; dùng đúc bệ máy, ống dẫn, nồi gang… và để luyện thép.', thep: 'Thép: cứng, bền, có thể rèn, cán; dùng làm khung nhà, đường ray, dụng cụ.', inox: 'Thép không gỉ (inox): bền, không bị gỉ; dùng làm dụng cụ nhà bếp, thiết bị y tế.', khac: 'Hàm lượng carbon quá cao, không thuộc gang hay thép.' }[loai] + (loai === 'gang' && tt.Cr >= 10.5 ? ' (Chromium không làm gang thành inox – cần giảm carbon xuống dưới 2%.)' : '');
  }

  /* ---------- Kiểm chứng ---------- */
  const nhanPP = (s) => { const c = String(s).toLowerCase(); const k = []; if (c.includes('điện phân')) k.push('dien_phan'); if (c.includes('nhiệt luyện') || /khử bằng|dùng c,|dùng co|dùng h/.test(c)) k.push('nhiet_luyen'); if (c.includes('vật lí') || c.includes('đãi')) k.push('vat_ly'); return k.length === 1 ? k[0] : null; };
  const nhanHK = (s) => { const c = String(s).trim().toLowerCase(); return c.startsWith('gang') ? 'gang' : c.startsWith('thép không gỉ') || c.startsWith('inox') ? 'inox' : c.startsWith('thép') ? 'thep' : 'khac'; };
  function kiemChung(cau, d) {
    const gt = String(cau.kiemChung.giaTri).trim();
    switch (cau.kiemChung.loai) {
      case 'phuong_phap': { const c = CHAT[d.chat]; if (!c) return { hopLe: false, lyDo: 'Chất không hỗ trợ' }; if (gt !== c.pp) return { hopLe: false, lyDo: 'Đáp án đúng là ' + c.pp }; return T.kiemLuaChon(cau, (s) => nhanPP(s) === c.pp, c.pp); }
      case 'khoi_luong_kl': { const c = CHAT[d.chat]; if (!c || !c.pt) return { hopLe: false, lyDo: 'Chất không hỗ trợ' }; const x = H.phanTich(d.chat)[c.kl], h = d.H == null ? 100 : +d.H; return T.kiemSo(cau, (+d.m * x * H.NTK[c.kl]) / H.M(d.chat) * (h / 100), 'tấn'); }
      case 'loai_hop_kim': { const e = loaiHopKim(+d.C, +(d.Cr || 0)); if (gt !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => nhanHK(s) === e, e); }
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- Sinh câu hỏi ---------- */
  const MP = (chat) => ({ moTa: 'Thử ở nhà máy luyện kim', thamSo: { chat } });
  const LUA_CHON_PP = { dien_phan: 'Điện phân nóng chảy', nhiet_luyen: 'Nhiệt luyện: khử bằng CO hoặc C ở nhiệt độ cao', vat_ly: 'Phương pháp vật lí: đãi bằng nước' };
  function cauPP(kyNang, mucDo, chat) {
    const c = CHAT[chat];
    const sai = Object.keys(LUA_CHON_PP).filter((k) => k !== c.pp).map((k) => [LUA_CHON_PP[k], k === 'dien_phan' ? 'NHAM_PHUONG_PHAP' : k === 'nhiet_luyen' ? 'KHU_KL_MANH' : 'NHAM_PHUONG_PHAP']);
    sai.push(['Cho tác dụng với nước', 'NHAM_PHUONG_PHAP']);
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: chat === 'Au' ? 'Vàng thường lẫn trong cát ở dạng hạt nhỏ. Phương pháp phù hợp để tách vàng là:' : `Phương pháp phù hợp để sản xuất ${c.kl} (${H.TEN_VN[c.kl]}) từ ${c.ten} trong công nghiệp là:`, dung: LUA_CHON_PP[c.pp], sai, goiY: 'Kim loại càng mạnh càng khó tách khỏi hợp chất.', giaiThich: c.pt ? H.hienPT(c.pt) : 'Vàng ở dạng tự do.', moPhong: MP(chat), kiemChung: { loai: 'phuong_phap', duLieu: { chat }, giaTri: c.pp } });
  }
  function cauKhoiLuong(kyNang, mucDo) {
    const chat = T.chon(['Fe2O3', 'Al2O3', 'CuO', 'ZnO']), c = CHAT[chat], m = T.chon([1, 2, 5, 10, 20]), h = mucDo === 3 ? T.chon([80, 85, 90]) : 100, x = H.phanTich(chat)[c.kl], tl = (x * H.NTK[c.kl]) / H.M(chat), e = m * tl * h / 100;
    return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Từ ${m} tấn ${H.ct(chat)} nguyên chất, ${h < 100 ? `với hiệu suất ${h}%,` : 'theo lí thuyết (hiệu suất 100%),'} khối lượng ${c.kl} thu được là:`, e, d: 3, donVi: 'tấn', nhieu: [[m * tl, 'QUEN_HIEU_SUAT'], [(m * H.NTK[c.kl]) / H.M(chat) * h / 100, 'SAI_TI_LE_KL'], [m * (1 - tl), 'SAI_TI_LE_KL'], [m * h / 100, 'SAI_TI_LE_KL'], [m * tl * 100 / h, 'QUEN_HIEU_SUAT'], [(m * H.M(chat)) / (x * H.NTK[c.kl]), 'SAI_TI_LE_KL'], [e / 2, 'SAI_TI_LE_KL']], goiY: `Trong ${H.M(chat)} tấn ${H.ct(chat)} có ${x * H.NTK[c.kl]} tấn ${c.kl}.`, giaiThich: `m(${c.kl}) = ${m} × ${x * H.NTK[c.kl]}/${H.M(chat)}${h < 100 ? ` × ${h}%` : ''} = ${T.soVN(e, 3)} tấn.`, moPhong: MP(chat), kiemChung: { loai: 'khoi_luong_kl', duLieu: { chat, m, H: h } } });
  }
  function cauHopKim(kyNang, mucDo) {
    const C = mucDo === 1 ? T.chon([0.5, 1, 3, 4]) : T.chon([0.2, 1.5, 2.5, 4.5, 0.8]), Cr = mucDo === 3 ? T.chon([0, 12, 18]) : 0, e = loaiHopKim(C, Cr);
    const ds = { gang: 'Gang', thep: 'Thép thường', inox: 'Thép không gỉ (inox)', nhom: 'Hợp kim nhôm (duralumin)' };
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Một hợp kim gồm sắt, ${T.soVN(C, 1)}% carbon${Cr ? ` và ${Cr}% chromium` : ''}. Hợp kim đó là:`, dung: ds[e], sai: Object.keys(ds).filter((k) => k !== e).map((k) => [ds[k], 'NHAM_GANG_THEP']), goiY: 'Gang 2–5% C; thép dưới 2% C; inox thêm ≥ 10,5% Cr.', giaiThich: `${T.soVN(C, 1)}% C${Cr ? `, ${Cr}% Cr` : ''} → ${TEN_HK[e]}.`, moPhong: { moTa: 'Thử lò luyện hợp kim', thamSo: { C, Cr } }, kiemChung: { loai: 'loai_hop_kim', duLieu: { C, Cr }, giaTri: e } });
  }
  function taoCauHoi(kyNang, mucDo) {
    if (kyNang === 'phuong_phap') return cauPP(kyNang, mucDo, mucDo === 1 ? T.chon(['NaCl', 'Al2O3', 'Fe2O3']) : mucDo === 2 ? T.chon(['MgCl2', 'CuO', 'ZnO']) : T.chon(['Au', 'Al2O3', 'ZnO']));
    if (kyNang === 'tinh_toan') return mucDo === 1 ? null : cauKhoiLuong(kyNang, mucDo);
    if (kyNang === 'hop_kim') return cauHopKim(kyNang, mucDo);
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'h3-', [
    ['quang', 1, 'Quặng bauxite là nguyên liệu chính để sản xuất kim loại:', 'Nhôm (Al)', [['Sắt (Fe)', 'NHAM_QUANG'], ['Đồng (Cu)', 'NHAM_QUANG'], ['Kẽm (Zn)', 'NHAM_QUANG']], 'Thành phần chính Al₂O₃.', 'Bauxite chứa Al₂O₃.'],
    ['quang', 2, 'Trong lò cao luyện gang, chất khử chủ yếu khử oxide sắt là:', 'Carbon monoxide (CO)', [['Oxygen (O₂)', 'NHAM_PHUONG_PHAP'], ['Nước (H₂O)', 'NHAM_PHUONG_PHAP'], ['Carbon dioxide (CO₂)', 'NHAM_PHUONG_PHAP']], 'Than cốc cháy tạo khí này.', 'C + O₂ → CO₂; CO₂ + C → 2CO; CO khử Fe₂O₃.'],
    ['quang', 3, 'Vì sao trong điện phân Al₂O₃ người ta trộn thêm cryolite?', 'Để hạ nhiệt độ nóng chảy của Al₂O₃, tiết kiệm năng lượng', [['Để làm chất khử Al₂O₃', 'KHU_KL_MANH'], ['Để nhôm không bị gỉ', 'NHAM_PHUONG_PHAP'], ['Để tạo hợp kim với nhôm', 'NHAM_GANG_THEP']], 'Al₂O₃ nóng chảy ở hơn 2000 °C.', 'Cryolite giúp hạ nhiệt độ nóng chảy xuống khoảng 900 °C.'],
    ['quang', 1, 'Phần lớn kim loại trong tự nhiên tồn tại ở dạng:', 'Hợp chất trong quặng', [['Đơn chất tinh khiết', 'NHAM_QUANG'], ['Hợp kim', 'NHAM_GANG_THEP'], ['Khí', 'NHAM_QUANG']], 'Chỉ một số ít như vàng ở dạng tự do.', 'Kim loại thường ở dạng oxide, muối trong quặng.'],
    ['phuong_phap', 3, 'Vì sao không dùng CO để khử Al₂O₃ thành nhôm?', 'Vì nhôm hoạt động mạnh, CO không khử được Al₂O₃', [['Vì CO đắt hơn điện', 'NHAM_PHUONG_PHAP'], ['Vì nhôm sinh ra bị cháy ngay', 'NHAM_PHUONG_PHAP'], ['Vì CO tác dụng với nhôm tạo hợp kim', 'NHAM_GANG_THEP']], 'Thử Al₂O₃ với nhiệt luyện.', 'Chỉ oxide của kim loại sau Al mới bị CO khử.'],
    ['hop_kim', 2, 'So với sắt nguyên chất, hợp kim thép thường:', 'Cứng và bền hơn', [['Mềm và dễ gỉ hơn', 'NHAM_GANG_THEP'], ['Dẫn điện tốt hơn', 'NHAM_GANG_THEP'], ['Nhẹ hơn rất nhiều', 'NHAM_GANG_THEP']], 'Hợp kim thường cứng hơn kim loại thành phần.', 'Thép cứng, bền hơn sắt.'],
    ['hop_kim', 3, 'Duralumin (hợp kim nhôm – đồng – magnesium…) dùng làm vỏ máy bay vì:', 'Nhẹ và bền', [['Nặng và cứng', 'NHAM_GANG_THEP'], ['Dẫn điện tốt nhất', 'NHAM_GANG_THEP'], ['Rẻ hơn sắt', 'NHAM_GANG_THEP']], 'Máy bay cần nhẹ.', 'Duralumin nhẹ như nhôm nhưng bền hơn nhiều.'],
    ['tinh_toan', 1, 'Trong 160 g Fe₂O₃ có bao nhiêu gam sắt?', '112 g', [['56 g', 'SAI_TI_LE_KL'], ['160 g', 'SAI_TI_LE_KL'], ['48 g', 'SAI_TI_LE_KL']], '1 phân tử Fe₂O₃ có 2 nguyên tử Fe.', '2 × 56 = 112 g.']
  ], MP('Fe2O3'));

  const datNM = () => { tt.lan = null; veNM(); };
  const THU_THACH = [
    { ma: 'h3-tt1', kyNang: 'phuong_phap', mucDo: 1, de: 'Vận hành nhà máy để sản xuất được nhôm.', goiY: 'Nhôm là kim loại hoạt động mạnh.', giaiThich: 'Điện phân nóng chảy Al₂O₃ (có cryolite).',
      batDau: datNM, kiemTra() { return tt.lan && tt.lan.kq.dat && CHAT[tt.lan.chat].kl === 'Al' ? { dat: true, phanHoi: 'Đã thu được nhôm.' } : { dat: false, phanHoi: 'Chưa thu được nhôm.' }; }, giaiMau() { tt.lan = { chat: 'Al2O3', pp: 'dien_phan', kq: ketQua('Al2O3', 'dien_phan') }; } },
    { ma: 'h3-tt2', kyNang: 'phuong_phap', mucDo: 2, de: 'Vận hành nhà máy để sản xuất sắt từ quặng hematite bằng phương pháp công nghiệp tiết kiệm năng lượng.', goiY: 'Lò cao dùng CO làm chất khử.', giaiThich: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂.',
      batDau: datNM, kiemTra() { return tt.lan && tt.lan.kq.dat && tt.lan.chat === 'Fe2O3' ? { dat: true, phanHoi: 'Đã thu được sắt bằng nhiệt luyện.' } : { dat: false, phanHoi: tt.lan && tt.lan.chat === 'Fe2O3' ? 'Phương pháp này chưa phù hợp.' : 'Chưa sản xuất sắt từ Fe₂O₃.' }; }, giaiMau() { tt.lan = { chat: 'Fe2O3', pp: 'nhiet_luyen', kq: ketQua('Fe2O3', 'nhiet_luyen') }; } },
    { ma: 'h3-tt3', kyNang: 'hop_kim', mucDo: 3, de: 'Chế tạo thép không gỉ (inox) để làm nồi nấu ăn.', goiY: 'Giảm carbon xuống dưới 2% và thêm đủ chromium.', giaiThich: 'Inox: thép (C < 2%) có ≥ 10,5% Cr.',
      batDau() { tt.C = 3.5; tt.Cr = 0; if (K) { T.datTruot(K, 'h3-c', 3.5); T.datTruot(K, 'h3-cr', 0); veHK(); } },
      kiemTra() { const l = loaiHopKim(tt.C, tt.Cr); return l === 'inox' ? { dat: true, phanHoi: `${T.soVN(tt.C, 1)}% C, ${T.soVN(tt.Cr, 1)}% Cr → inox.` } : { dat: false, phanHoi: 'Hợp kim hiện tại: ' + TEN_HK[l] + '.' }; },
      giaiMau() { tt.C = 0.5; tt.Cr = 18; } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'quang', ten: 'Quặng và nguyên liệu', moTa: 'Kim loại trong tự nhiên, quặng, lò cao' },
      { ma: 'phuong_phap', ten: 'Chọn phương pháp tách', moTa: 'Điện phân nóng chảy, nhiệt luyện, vật lí' },
      { ma: 'hop_kim', ten: 'Hợp kim', moTa: 'Gang, thép, inox, duralumin' },
      { ma: 'tinh_toan', ten: 'Tính lượng kim loại', moTa: 'Khối lượng kim loại từ quặng, hiệu suất' }
    ],
    maLoi: [
      { ma: 'NHAM_PHUONG_PHAP', ten: 'Chọn sai phương pháp tách', giaiThich: 'Kim loại mạnh: điện phân nóng chảy; trung bình, yếu: nhiệt luyện; vàng: vật lí.', moPhongGoiY: { moTa: 'Thử Al₂O₃', thamSo: { chat: 'Al2O3' } } },
      { ma: 'KHU_KL_MANH', ten: 'Nghĩ CO, C khử được oxide kim loại mạnh', giaiThich: 'C, CO, H₂ chỉ khử oxide của kim loại sau Al.', moPhongGoiY: { moTa: 'Thử Al₂O₃ với nhiệt luyện', thamSo: { chat: 'Al2O3', pp: 'nhiet_luyen' } } },
      { ma: 'NHAM_GANG_THEP', ten: 'Nhầm gang, thép, hợp kim', giaiThich: 'Gang 2–5% C, thép < 2% C, inox có thêm Cr.', moPhongGoiY: { moTa: 'Lò luyện hợp kim', thamSo: { C: 1 } } },
      { ma: 'NHAM_QUANG', ten: 'Nhầm quặng/dạng tồn tại', giaiThich: 'Bauxite → Al; hematite → Fe; vàng có dạng tự do.', moPhongGoiY: { moTa: 'Nhà máy luyện kim', thamSo: {} } },
      { ma: 'SAI_TI_LE_KL', ten: 'Tính sai tỉ lệ kim loại trong hợp chất', giaiThich: 'm(KL) = m(hợp chất) × x·A / M.', moPhongGoiY: { moTa: 'Thử Fe₂O₃', thamSo: { chat: 'Fe2O3' } } },
      { ma: 'QUEN_HIEU_SUAT', ten: 'Quên/dùng ngược hiệu suất', giaiThich: 'Lượng thực tế = lượng lí thuyết × H%.', moPhongGoiY: { moTa: 'Thử Fe₂O₃', thamSo: { chat: 'Fe2O3' } } }
    ],
    phamViKienThuc: 'KHTN 9 – Tách kim loại: điện phân nóng chảy (Na, Mg, Al), nhiệt luyện bằng C, CO, H2 (Zn, Fe, Cu), phương pháp vật lí (vàng). Lò cao, cryolite. Hợp kim: gang (2–5% C), thép (< 2% C), inox (thêm ≥ 10,5% Cr), duralumin. Tính khối lượng kim loại từ oxide với hiệu suất. moPhong.thamSo: {"chat":"Fe2O3","pp":"nhiet_luyen"} hoặc {"C":1,"Cr":0}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. phuong_phap: {"chat":"Al2O3"} → "dien_phan" | "nhiet_luyen" | "vat_ly" (chat: NaCl | MgCl2 | Al2O3 | ZnO | Fe2O3 | CuO | Au); mỗi lựa chọn chỉ nêu một phương pháp, có cụm "điện phân" hoặc "nhiệt luyện" hoặc "vật lí". khoi_luong_kl: {"chat":"Fe2O3","m":10,"H":80} → tấn kim loại. loai_hop_kim: {"C":1.5,"Cr":0} → "gang" | "thep" | "inox"; lựa chọn đúng bắt đầu bằng "Gang", "Thép", hoặc "Thép không gỉ".',
    loaiKiemChung: ['phuong_phap', 'khoi_luong_kl', 'loai_hop_kim'],
    veHoc,
    moPhongTheo(ts) {
      if (!K || !ts) return;
      if (ts.chat && CHAT[ts.chat]) { tt.chat = ts.chat; K.querySelector('#h3-chat').value = ts.chat; if (ts.pp && PP[ts.pp]) { tt.pp = ts.pp; K.querySelector('#h3-pp').value = ts.pp; } tt.lan = null; veNM(); }
      if (ts.C != null) { tt.C = +ts.C; tt.Cr = +(ts.Cr || 0); T.datTruot(K, 'h3-c', tt.C); T.datTruot(K, 'h3-cr', tt.Cr); veHK(); K.querySelector('#h3-hk').scrollIntoView({ behavior: 'smooth' }); }
    },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'ky_su_luyen_kim', ten: 'Kĩ sư luyện kim' },
    kiemThu() {
      return [
        { ten: 'Phương trình tách kim loại đều cân bằng', dat: Object.values(CHAT).filter((c) => c.pt).every((c) => H.ptCanBang(c.pt)) },
        { ten: 'Phân loại gang/thép/inox đúng', dat: loaiHopKim(3, 0) === 'gang' && loaiHopKim(1, 0) === 'thep' && loaiHopKim(0.5, 18) === 'inox' && loaiHopKim(4, 18) === 'gang' },
        { ten: 'Nhận diện phương pháp trong lựa chọn', dat: Object.entries(LUA_CHON_PP).every(([k, v]) => nhanPP(v) === k) }
      ];
    }
  });
})();
