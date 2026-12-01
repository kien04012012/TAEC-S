/* =========================================================
   HOÁ HỌC 4: SỰ KHÁC NHAU GIỮA KIM LOẠI VÀ PHI KIM
   Tính chất vật lí (dẫn điện, dát mỏng, ánh kim) và hoá học (oxide base / oxide acid).
   ========================================================= */
(function () {
  const T = PTN.tienIch, H = PTN.hoa;
  const ID = 'hoa-kim-loai-phi-kim';
  // Dữ liệu mẫu vật trong mô phỏng
  const MAU = {
    Cu: { ten: 'Đồng', loai: 'kim_loai', mau: '#d84315', dien: true, bua: 'dat', be: 'Đỏ, có ánh kim' },
    Al: { ten: 'Nhôm', loai: 'kim_loai', mau: '#cfd8dc', dien: true, bua: 'dat', be: 'Trắng bạc, có ánh kim' },
    Fe: { ten: 'Sắt', loai: 'kim_loai', mau: '#90a4ae', dien: true, bua: 'dat', be: 'Xám, có ánh kim' },
    Mg: { ten: 'Magnesium', loai: 'kim_loai', mau: '#eceff1', dien: true, bua: 'dat', be: 'Trắng bạc, có ánh kim' },
    S: { ten: 'Lưu huỳnh', loai: 'phi_kim', mau: '#fdd835', dien: false, bua: 'vo', be: 'Vàng, không có ánh kim' },
    P: { ten: 'Phosphorus đỏ', loai: 'phi_kim', mau: '#b71c1c', dien: false, bua: 'vo', be: 'Đỏ thẫm, dạng bột' },
    C: { ten: 'Than chì (carbon)', loai: 'phi_kim', mau: '#424242', dien: true, bua: 'vo', be: 'Xám đen, trơn, mềm' }
  };
  const OXIT = { Na2O: 'xanh', CaO: 'xanh', K2O: 'xanh', BaO: 'xanh', CO2: 'do', SO2: 'do', SO3: 'do', P2O5: 'do', CuO: 'khong_doi', Fe2O3: 'khong_doi' };
  const KL = ['Na', 'K', 'Mg', 'Al', 'Fe', 'Cu', 'Zn', 'Ag', 'Au', 'Hg', 'Ca'], PK = ['S', 'C', 'P', 'N', 'O', 'Cl', 'H', 'Br', 'I', 'Si'];
  const tt = { chon: 'Cu', ketQua: {}, oxit: 'Na2O', quy: null, dang: null };
  let K = null, API = null;

  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Kim loại và phi kim khác nhau thế nào?</h2>
        <table class="bang"><tr><th></th><th>Kim loại</th><th>Phi kim</th></tr>
          <tr><td>Trạng thái</td><td>Rắn (trừ thuỷ ngân lỏng)</td><td>Rắn (S, C, P), lỏng (bromine), khí (O₂, N₂, Cl₂)</td></tr>
          <tr><td>Dẫn điện, dẫn nhiệt</td><td>Tốt</td><td>Kém (trừ than chì dẫn điện)</td></tr>
          <tr><td>Ánh kim, dát mỏng</td><td>Có ánh kim, dẻo</td><td>Không có ánh kim, giòn</td></tr>
          <tr><td>Với oxygen</td><td>Tạo <b>oxide base</b> (vd Na₂O, CaO); oxide tan trong nước tạo base, quỳ tím hoá xanh</td><td>Tạo <b>oxide acid</b> (vd CO₂, SO₂, P₂O₅); tan trong nước tạo acid, quỳ tím hoá đỏ</td></tr>
          <tr><td>Kim loại + phi kim</td><td colspan="2">Tạo muối, vd 2Na + Cl₂ → 2NaCl; Fe + S → FeS</td></tr></table></div>
      <div class="the khung-mo-phong"><h2>2. Bàn thử nghiệm tính chất vật lí</h2>
        <div class="hang-nut" id="h4-mau">${Object.entries(MAU).map(([k, v]) => `<button class="nut phu nho" data-ng="${k}">${k} – ${v.ten}</button>`).join('')}</div>
        <div class="hang-nut"><button class="nut" id="h4-dien">💡 Thử dẫn điện</button><button class="nut" id="h4-bua">🔨 Đập búa</button><button class="nut" id="h4-be">🔍 Quan sát bề mặt</button></div>
        <svg class="mo-phong" id="h4-svg" viewBox="0 0 820 200" role="img" aria-label="Mẫu vật và mạch thử"></svg><p class="nhan-xet" id="h4-nx"></p><div id="h4-bang"></div></div>
      <div class="the khung-mo-phong" id="h4-oxit"><h2>3. Oxide + nước + quỳ tím</h2>
        <label class="o-chon">Oxide <select id="h4-ox">${Object.keys(OXIT).map((o) => `<option value="${o}">${H.ct(o)}</option>`).join('')}</select></label>
        <button class="nut" id="h4-quy">🧪 Hoà vào nước, nhúng quỳ tím</button>
        <svg class="mo-phong" id="h4-qsvg" viewBox="0 0 820 160" role="img" aria-label="Cốc nước và giấy quỳ"></svg><p class="nhan-xet" id="h4-qnx"></p></div>`;
    khung.querySelectorAll('#h4-mau [data-ng]').forEach((b) => (b.onclick = () => { tt.chon = b.dataset.ng; tt.dang = null; ve(); }));
    khung.querySelector('#h4-dien').onclick = () => thu('dien');
    khung.querySelector('#h4-bua').onclick = () => thu('bua');
    khung.querySelector('#h4-be').onclick = () => thu('be');
    khung.querySelector('#h4-ox').value = tt.oxit;
    khung.querySelector('#h4-ox').onchange = (e) => { tt.oxit = e.target.value; tt.quy = null; veQuy(); };
    khung.querySelector('#h4-quy').onclick = () => { tt.quy = { oxit: tt.oxit, mau: OXIT[tt.oxit] }; API && API.ghiHoatDongHoc('quy_tim', tt.oxit); veQuy(); };
    ve(); veQuy();
  }
  function thu(loai) {
    tt.dang = loai; (tt.ketQua[tt.chon] = tt.ketQua[tt.chon] || {})[loai] = true;
    API && API.ghiHoatDongHoc('thu_' + loai, tt.chon); ve();
  }
  function ve() {
    if (!K) return;
    const m = MAU[tt.chon], d = tt.dang;
    K.querySelectorAll('#h4-mau [data-ng]').forEach((b) => b.classList.toggle('phu', b.dataset.ng !== tt.chon));
    let s = '';
    if (d === 'bua') s += m.bua === 'dat' ? `<rect x="300" y="130" width="220" height="14" rx="3" fill="${m.mau}" stroke="#37474f"/><text x="410" y="175" text-anchor="middle">bị dát mỏng, không vỡ</text>` : Array.from({ length: 9 }, (_, i) => `<polygon points="${330 + i * 20},140 ${340 + i * 20},${125 + (i % 3) * 5} ${348 + i * 20},142" fill="${m.mau}" stroke="#37474f"/>`).join('') + '<text x="410" y="175" text-anchor="middle">vỡ vụn</text>';
    else s += `<rect x="350" y="90" width="120" height="50" rx="8" fill="${m.mau}" stroke="#37474f" stroke-width="2"/>${m.loai === 'kim_loai' && d === 'be' ? '<path d="M362 100 l30 0 M370 108 l20 0" stroke="#fff" stroke-width="4" opacity=".8"/>' : ''}`;
    if (d === 'dien') { const sang = m.dien; s += `<path d="M350 115 H230 V40 H600 V115 H470" fill="none" stroke="#455a64" stroke-width="3"/><rect x="380" y="28" width="40" height="24" fill="#fff" stroke="#37474f"/><text x="400" y="45" text-anchor="middle" font-size="11">pin</text><circle cx="530" cy="40" r="${sang ? 26 : 0}" fill="rgba(255,235,59,.6)"/><circle cx="530" cy="40" r="14" fill="${sang ? '#fff59d' : '#eeeeee'}" stroke="#f9a825" stroke-width="2"/>`; }
    s += `<text x="410" y="80" text-anchor="middle" font-weight="700">${tt.chon} – ${m.ten}</text>`;
    K.querySelector('#h4-svg').innerHTML = s;
    K.querySelector('#h4-nx').innerHTML = !d ? 'Chọn mẫu vật rồi bấm một phép thử.' : d === 'dien' ? (m.dien ? `Đèn sáng: ${m.ten} <b>dẫn điện</b>.${tt.chon === 'C' ? ' Than chì là phi kim nhưng dẫn điện – ngoại lệ đáng nhớ!' : ''}` : `Đèn không sáng: ${m.ten} <b>không dẫn điện</b>.`) : d === 'bua' ? (m.bua === 'dat' ? `${m.ten} <b>dát mỏng được</b> (tính dẻo).` : `${m.ten} <b>giòn, vỡ vụn</b>.`) : `Bề mặt: ${m.be}.`;
    const ds = Object.keys(tt.ketQua);
    K.querySelector('#h4-bang').innerHTML = ds.length ? '<table class="bang"><tr><th>Mẫu</th><th>Dẫn điện</th><th>Đập búa</th><th>Bề mặt</th></tr>' + ds.map((k) => { const r = tt.ketQua[k], v = MAU[k]; return `<tr><td>${k}</td><td>${r.dien ? (v.dien ? '✔' : '✘') : '?'}</td><td>${r.bua ? (v.bua === 'dat' ? 'dát mỏng' : 'vỡ vụn') : '?'}</td><td>${r.be ? v.be : '?'}</td></tr>`; }).join('') + '</table>' : '';
  }
  const MAU_QUY = { xanh: '#1e88e5', do: '#e53935', khong_doi: '#8e24aa' };
  function veQuy() {
    if (!K) return;
    const q = tt.quy;
    K.querySelector('#h4-qsvg').innerHTML = `<path d="M330 30 v100 a10 10 0 0 0 10 10 h140 a10 10 0 0 0 10 -10 v-100" fill="#e1f5fe" stroke="#78909c" stroke-width="3"/><rect x="520" y="40" width="26" height="90" rx="3" fill="${q ? MAU_QUY[q.mau] : '#8e24aa'}"/><text x="533" y="152" text-anchor="middle" font-size="12">quỳ tím</text><text x="410" y="90" text-anchor="middle" font-weight="700">${q ? H.ct(q.oxit) + ' + H₂O' : 'nước'}</text>`;
    const loai = (o) => (OXIT[o] === 'xanh' ? 'oxide base (của kim loại)' : OXIT[o] === 'do' ? 'oxide acid (của phi kim)' : 'oxide base không tan trong nước');
    K.querySelector('#h4-qnx').innerHTML = !q ? 'Chọn oxide rồi hoà vào nước.' : `${H.ct(q.oxit)} là ${loai(q.oxit)}. Quỳ tím ${q.mau === 'xanh' ? '<b>hoá xanh</b> (dung dịch base)' : q.mau === 'do' ? '<b>hoá đỏ</b> (dung dịch acid)' : '<b>không đổi màu</b> (oxide không tan)'}.`;
  }

  /* ---------- Kiểm chứng ---------- */
  const loaiNg = (ng) => (KL.includes(ng) ? 'kim_loai' : PK.includes(ng) ? 'phi_kim' : null);
  const nhanLoai = (s) => { const c = String(s).trim().toLowerCase(); return c.startsWith('kim loại') ? 'kim_loai' : c.startsWith('phi kim') ? 'phi_kim' : 'khac'; };
  const nhanQuy = (s) => { const c = String(s).toLowerCase(); const k = []; if (c.includes('xanh')) k.push('xanh'); if (c.includes('đỏ')) k.push('do'); if (c.includes('không đổi')) k.push('khong_doi'); return k.length === 1 ? k[0] : null; };
  const coKhong = (s) => { const c = String(s).trim().toLowerCase(); return c.startsWith('không') ? 'khong' : c.startsWith('có') ? 'co' : null; };
  function kiemChung(cau, d) {
    const gt = String(cau.kiemChung.giaTri).trim();
    switch (cau.kiemChung.loai) {
      case 'loai_nguyen_to': { const e = loaiNg(d.ng); if (!e) return { hopLe: false, lyDo: 'Nguyên tố không hỗ trợ' }; if (gt !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => nhanLoai(s) === e, e); }
      case 'mau_quy': { const e = OXIT[H.chuan(d.oxit)]; if (!e) return { hopLe: false, lyDo: 'Oxide không hỗ trợ' }; if (gt !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => nhanQuy(s) === e, e); }
      case 'dan_dien': { const m = MAU[d.ng]; if (!m) return { hopLe: false, lyDo: 'Mẫu không hỗ trợ' }; const e = m.dien ? 'co' : 'khong'; if (gt !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => coKhong(s) === e, e); }
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- Sinh câu hỏi ---------- */
  const TEN_NG = { Na: 'sodium', K: 'potassium', Mg: 'magnesium', Al: 'aluminium', Fe: 'sắt', Cu: 'đồng', Zn: 'kẽm', Ag: 'bạc', Au: 'vàng', Hg: 'thuỷ ngân (lỏng)', Ca: 'calcium', S: 'lưu huỳnh', C: 'carbon', P: 'phosphorus', N: 'nitrogen', O: 'oxygen', Cl: 'chlorine', H: 'hydrogen', Br: 'bromine (lỏng)', I: 'iodine', Si: 'silicon' };
  function cauLoai(kyNang, mucDo, ng) {
    const e = loaiNg(ng);
    const sai = e === 'kim_loai' ? [['Phi kim', ng === 'Hg' ? 'NHAM_THEO_TRANG_THAI' : 'NHAM_KL_PK'], ['Khí hiếm', 'NHAM_KL_PK'], ['Hợp chất, không phải nguyên tố', 'NHAM_KL_PK']] : [['Kim loại', ng === 'C' || ng === 'Br' ? 'NHAM_THEO_TRANG_THAI' : 'NHAM_KL_PK'], ['Khí hiếm', 'NHAM_KL_PK'], ['Hợp chất, không phải nguyên tố', 'NHAM_KL_PK']];
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Nguyên tố ${ng} (${TEN_NG[ng]}) thuộc loại:`, dung: e === 'kim_loai' ? 'Kim loại' : 'Phi kim', sai, goiY: ng === 'Hg' ? 'Thể lỏng nhưng có ánh kim, dẫn điện.' : ng === 'C' ? 'Than chì dẫn điện nhưng carbon vẫn là…' : 'Nhớ lại tính chất đặc trưng.', giaiThich: `${ng} là ${e === 'kim_loai' ? 'kim loại' : 'phi kim'}.`, moPhong: null, kiemChung: { loai: 'loai_nguyen_to', duLieu: { ng }, giaTri: e } });
  }
  function cauDien(kyNang, mucDo, ng) {
    const m = MAU[ng], co = m.dien;
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Nối ${m.ten} vào mạch điện có pin và bóng đèn. ${m.ten} có dẫn điện (đèn sáng) không?`, dung: co ? (m.loai === 'phi_kim' ? 'Có, than chì là phi kim đặc biệt dẫn điện được' : 'Có, vì kim loại dẫn điện tốt') : 'Không, vì phi kim này không dẫn điện', sai: co ? [['Không, vì là chất rắn', 'NHAM_THEO_TRANG_THAI'], ['Không, vì không có ánh kim', 'NHAM_KL_PK'], ['Không, vì mọi phi kim đều không dẫn điện', 'NHAM_KL_PK']] : [['Có, vì là chất rắn', 'NHAM_THEO_TRANG_THAI'], ['Có, vì mọi chất rắn đều dẫn điện', 'NHAM_THEO_TRANG_THAI'], ['Có, nhưng rất yếu như kim loại', 'NHAM_KL_PK']], goiY: 'Thử trên bàn thử nghiệm.', giaiThich: co ? `${m.ten} dẫn điện.` : `${m.ten} không dẫn điện.`, moPhong: { moTa: 'Thử dẫn điện', thamSo: { ng } }, kiemChung: { loai: 'dan_dien', duLieu: { ng }, giaTri: co ? 'co' : 'khong' } });
  }
  function cauQuy(kyNang, mucDo, oxit) {
    const e = OXIT[oxit], TXT = { xanh: 'Quỳ tím hoá xanh', do: 'Quỳ tím hoá đỏ', khong_doi: 'Quỳ tím không đổi màu' };
    const sai = Object.keys(TXT).filter((k) => k !== e).map((k) => [TXT[k], 'NHAM_OXIDE']); sai.push(['Quỳ tím bị mất màu hoàn toàn', 'NHAM_OXIDE']);
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Cho ${H.ct(oxit)} vào nước rồi nhúng giấy quỳ tím vào. Hiện tượng là:`, dung: TXT[e], sai, goiY: 'Oxide của kim loại hay của phi kim? Có tan trong nước không?', giaiThich: e === 'xanh' ? `${H.ct(oxit)} là oxide base tan, tạo dung dịch base.` : e === 'do' ? `${H.ct(oxit)} là oxide acid, tạo dung dịch acid.` : `${H.ct(oxit)} không tan trong nước.`, moPhong: { moTa: 'Thử oxide với quỳ tím', thamSo: { oxit } }, kiemChung: { loai: 'mau_quy', duLieu: { oxit }, giaTri: e } });
  }
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'phan_loai': return cauLoai(kyNang, mucDo, T.chon(mucDo === 1 ? ['Fe', 'Cu', 'S', 'O', 'Na', 'Cl'] : mucDo === 2 ? ['P', 'Mg', 'N', 'Zn', 'I', 'Ca'] : ['Hg', 'Br', 'C', 'Si']));
      case 'vat_ly': return cauDien(kyNang, mucDo, T.chon(mucDo === 1 ? ['Cu', 'Al', 'S'] : mucDo === 2 ? ['Fe', 'P', 'Mg', 'S'] : ['C', 'C', 'P']));
      case 'oxide': return cauQuy(kyNang, mucDo, T.chon(mucDo === 1 ? ['Na2O', 'SO2', 'CO2'] : mucDo === 2 ? ['CaO', 'P2O5', 'K2O', 'SO3'] : ['CuO', 'Fe2O3', 'BaO', 'P2O5']));
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'h4-', [
    ['hoa_hoc', 1, 'Sản phẩm của phản ứng giữa kim loại và phi kim (vd Na với Cl₂) là:', 'Muối', [['Acid', 'NHAM_OXIDE'], ['Base', 'NHAM_OXIDE'], ['Oxide acid', 'NHAM_OXIDE']], '2Na + Cl₂ → ?', '2Na + Cl₂ → 2NaCl (muối).'],
    ['hoa_hoc', 2, 'Lưu huỳnh cháy trong oxygen tạo SO₂. SO₂ thuộc loại:', 'Oxide acid', [['Oxide base', 'NHAM_OXIDE'], ['Muối', 'NHAM_OXIDE'], ['Base', 'NHAM_OXIDE']], 'S là phi kim.', 'Phi kim + O₂ → oxide acid.'],
    ['hoa_hoc', 2, 'Phi kim tác dụng với hydrogen tạo thành:', 'Hợp chất khí, vd H₂S, HCl', [['Muối', 'NHAM_OXIDE'], ['Oxide base', 'NHAM_OXIDE'], ['Kim loại', 'NHAM_KL_PK']], 'H₂ + Cl₂ → ?', 'H₂ + Cl₂ → 2HCl; H₂ + S → H₂S.'],
    ['hoa_hoc', 3, 'Sắt tác dụng với lưu huỳnh khi đun nóng tạo ra:', 'FeS (iron(II) sulfide)', [['FeSO₄', 'NHAM_OXIDE'], ['Fe₂O₃', 'NHAM_OXIDE'], ['SO₂ và Fe', 'NHAM_OXIDE']], 'Kim loại + phi kim → muối không có oxygen.', 'Fe + S → FeS.'],
    ['hoa_hoc', 1, 'Oxide của kim loại như Na₂O, CaO thường là:', 'Oxide base', [['Oxide acid', 'NHAM_OXIDE'], ['Muối', 'NHAM_OXIDE'], ['Phi kim', 'NHAM_KL_PK']], 'Tan trong nước tạo NaOH, Ca(OH)₂.', 'Oxide kim loại thường là oxide base.'],
    ['vat_ly', 2, 'Kim loại duy nhất ở thể lỏng ở nhiệt độ thường là:', 'Thuỷ ngân (Hg)', [['Bromine (Br₂)', 'NHAM_THEO_TRANG_THAI'], ['Natri (Na)', 'NHAM_THEO_TRANG_THAI'], ['Nhôm (Al)', 'NHAM_THEO_TRANG_THAI']], 'Có trong nhiệt kế cũ.', 'Hg là kim loại lỏng; bromine là phi kim lỏng.'],
    ['phan_loai', 3, 'Chỉ dựa vào tính dẫn điện, ta KHÔNG thể kết luận chắc chắn một chất là kim loại vì:', 'Than chì là phi kim nhưng dẫn điện', [['Mọi phi kim đều dẫn điện', 'NHAM_KL_PK'], ['Kim loại không dẫn điện', 'NHAM_KL_PK'], ['Không có chất nào dẫn điện', 'NHAM_KL_PK']], 'Thử than chì.', 'Cần kết hợp nhiều tính chất để phân loại.']
  ], null);

  const datLai = () => { tt.ketQua = {}; tt.dang = null; tt.quy = null; if (K) { ve(); veQuy(); } };
  const THU_THACH = [
    { ma: 'h4-tt1', kyNang: 'vat_ly', mucDo: 3, de: 'Tìm một PHI KIM dẫn được điện bằng phép thử dẫn điện.', goiY: 'Ruột bút chì làm bằng gì?', giaiThich: 'Than chì (carbon) là phi kim dẫn điện.',
      batDau: datLai, kiemTra() { return tt.ketQua.C && tt.ketQua.C.dien ? { dat: true, phanHoi: 'Than chì dẫn điện dù là phi kim.' } : { dat: false, phanHoi: 'Chưa tìm thấy phi kim dẫn điện.' }; }, giaiMau() { tt.ketQua.C = { dien: true }; } },
    { ma: 'h4-tt2', kyNang: 'oxide', mucDo: 2, de: 'Làm giấy quỳ tím hoá ĐỎ bằng oxide của một phi kim.', goiY: 'Oxide acid như CO₂, SO₂, P₂O₅.', giaiThich: 'Oxide acid tan trong nước tạo acid.',
      batDau: datLai, kiemTra() { return tt.quy && tt.quy.mau === 'do' ? { dat: true, phanHoi: H.ct(tt.quy.oxit) + ' làm quỳ hoá đỏ.' } : { dat: false, phanHoi: 'Quỳ tím chưa hoá đỏ.' }; }, giaiMau() { tt.quy = { oxit: 'SO2', mau: 'do' }; } },
    { ma: 'h4-tt3', kyNang: 'phan_loai', mucDo: 2, de: 'Làm cả phép thử dẫn điện và đập búa với ít nhất 2 kim loại và 2 phi kim để so sánh.', goiY: 'Bảng kết quả sẽ hiện bên dưới.', giaiThich: 'Kim loại: dẫn điện, dát mỏng; phi kim: thường không dẫn điện, giòn.',
      batDau: datLai,
      kiemTra() { const du = Object.keys(tt.ketQua).filter((k) => tt.ketQua[k].dien && tt.ketQua[k].bua); const kl = du.filter((k) => MAU[k].loai === 'kim_loai').length, pk = du.length - kl; return kl >= 2 && pk >= 2 ? { dat: true, phanHoi: `Đã thử đủ ${kl} kim loại và ${pk} phi kim.` } : { dat: false, phanHoi: `Mới thử đủ hai phép với ${kl} kim loại, ${pk} phi kim.` }; },
      giaiMau() { ['Cu', 'Fe', 'S', 'P'].forEach((k) => (tt.ketQua[k] = { dien: true, bua: true })); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'phan_loai', ten: 'Phân loại kim loại – phi kim', moTa: 'Nhận ra nguyên tố là kim loại hay phi kim' },
      { ma: 'vat_ly', ten: 'Tính chất vật lí', moTa: 'Dẫn điện, dát mỏng, ánh kim, trạng thái' },
      { ma: 'oxide', ten: 'Oxide base – oxide acid', moTa: 'Oxide tan trong nước làm đổi màu quỳ tím' },
      { ma: 'hoa_hoc', ten: 'Tính chất hoá học', moTa: 'Với oxygen, hydrogen; kim loại + phi kim' }
    ],
    maLoi: [
      { ma: 'NHAM_KL_PK', ten: 'Nhầm kim loại – phi kim', giaiThich: 'Kim loại: dẫn điện, dẻo, ánh kim; phi kim: thường ngược lại.', moPhongGoiY: { moTa: 'Thử dẫn điện với S', thamSo: { ng: 'S' } } },
      { ma: 'NHAM_THEO_TRANG_THAI', ten: 'Phân loại theo trạng thái/vẻ ngoài', giaiThich: 'Hg lỏng vẫn là kim loại; than chì dẫn điện vẫn là phi kim.', moPhongGoiY: { moTa: 'Thử dẫn điện với than chì', thamSo: { ng: 'C' } } },
      { ma: 'NHAM_OXIDE', ten: 'Nhầm oxide base – oxide acid', giaiThich: 'Oxide kim loại → base (quỳ xanh); oxide phi kim → acid (quỳ đỏ).', moPhongGoiY: { moTa: 'Thử SO₂ với quỳ', thamSo: { oxit: 'SO2' } } }
    ],
    phamViKienThuc: 'KHTN 9 – Sự khác nhau về tính chất vật lí (trạng thái, dẫn điện, dẫn nhiệt, ánh kim, tính dẻo) và tính chất hoá học (kim loại tạo oxide base, phi kim tạo oxide acid; phi kim + H2 tạo hợp chất khí; kim loại + phi kim tạo muối) giữa kim loại và phi kim. Ngoại lệ: Hg lỏng, than chì dẫn điện, bromine lỏng. moPhong.thamSo: {"ng":"C"} (Cu, Al, Fe, Mg, S, P, C) hoặc {"oxit":"SO2"}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. loai_nguyen_to: {"ng":"S"} → "kim_loai" | "phi_kim"; lựa chọn đúng bắt đầu bằng "Kim loại" hoặc "Phi kim". mau_quy: {"oxit":"SO2"} → "xanh" | "do" | "khong_doi" (oxit: Na2O, CaO, K2O, BaO, CO2, SO2, SO3, P2O5, CuO, Fe2O3); lựa chọn có cụm "hoá xanh", "hoá đỏ" hoặc "không đổi màu". dan_dien: {"ng":"C"} → "co" | "khong" (ng: Cu, Al, Fe, Mg, S, P, C).',
    loaiKiemChung: ['loai_nguyen_to', 'mau_quy', 'dan_dien'],
    veHoc,
    moPhongTheo(ts) { if (!K || !ts) return; if (ts.ng && MAU[ts.ng]) { tt.chon = ts.ng; thu('dien'); } if (ts.oxit && OXIT[ts.oxit]) { tt.oxit = ts.oxit; K.querySelector('#h4-ox').value = ts.oxit; tt.quy = { oxit: ts.oxit, mau: OXIT[ts.oxit] }; veQuy(); K.querySelector('#h4-oxit').scrollIntoView({ behavior: 'smooth' }); } },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'nha_phan_loai', ten: 'Nhà phân loại nguyên tố' },
    kiemThu() { return [{ ten: 'Mẫu vật khớp danh sách kim loại/phi kim', dat: Object.entries(MAU).every(([k, v]) => loaiNg(k) === v.loai) }, { ten: 'Chỉ than chì là phi kim dẫn điện', dat: Object.entries(MAU).filter(([, v]) => v.loai === 'phi_kim' && v.dien).map(([k]) => k).join() === 'C' }]; }
  });
})();
