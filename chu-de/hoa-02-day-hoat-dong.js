/* =========================================================
   HOÁ HỌC 2: DÃY HOẠT ĐỘNG HOÁ HỌC
   K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au
   ========================================================= */
(function () {
  const T = PTN.tienIch, H = PTN.hoa;
  const ID = 'hoa-day-hoat-dong';
  const MUOI = { Mg: 'MgSO4', Al: 'Al2(SO4)3', Zn: 'ZnSO4', Fe: 'FeSO4', Pb: 'Pb(NO3)2', Cu: 'CuSO4', Ag: 'AgNO3' };
  const klCuaMuoi = (m) => Object.keys(MUOI).find((k) => MUOI[k] === H.chuan(m));
  const NHAN = ['X', 'Y', 'Z'];
  const tt = { chon: 'Fe', bi: null, tn: [], nop: null, lamSach: null };
  let K = null, API = null;

  function taoBiAn() { const ds = T.xaoTron(['Mg', 'Zn', 'Fe', 'Cu', 'Ag']).slice(0, 3); tt.bi = { X: ds[0], Y: ds[1], Z: ds[2] }; tt.tn = []; tt.nop = null; }
  const thuTuDung = () => NHAN.slice().sort((a, b) => H.DAY.indexOf(tt.bi[a]) - H.DAY.indexOf(tt.bi[b]));

  function veHoc(khung, api) {
    K = khung; API = api;
    if (!tt.bi) taoBiAn();
    khung.innerHTML = `
      <div class="the"><h2>1. Dãy hoạt động hoá học</h2>
        <p style="font-size:1.15rem;font-weight:700;letter-spacing:.5px">K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au</p>
        <p>Mức độ hoạt động <b>giảm dần từ trái sang phải</b>. Ý nghĩa:</p>
        <ul><li>K, Na, Ca tác dụng với nước ở nhiệt độ thường, tạo base và H₂.</li>
          <li>Kim loại <b>đứng trước H</b> tác dụng với dung dịch HCl, H₂SO₄ loãng giải phóng H₂.</li>
          <li>Kim loại đứng trước (trừ K, Na, Ca) <b>đẩy được kim loại đứng sau</b> ra khỏi dung dịch muối.</li></ul></div>
      <div class="the khung-mo-phong"><h2>2. Bấm vào một kim loại</h2>
        <svg class="mo-phong" id="h2-day" viewBox="0 0 820 120" role="img" aria-label="Dãy hoạt động hoá học"></svg><p class="nhan-xet" id="h2-nx"></p></div>
      <div class="the khung-mo-phong" id="h2-bian"><h2>3. Bí ẩn ba kim loại X, Y, Z</h2>
        <p>Ba mẩu kim loại đã bị mất nhãn. Hãy làm thí nghiệm để sắp xếp chúng theo mức độ hoạt động.</p>
        <label class="o-chon">Kim loại <select id="h2-kl">${NHAN.map((n) => `<option>${n}</option>`).join('')}</select></label>
        <label class="o-chon">Nhúng vào <select id="h2-dd"><option value="HCl">dung dịch HCl</option>${NHAN.map((n) => `<option value="${n}">dung dịch muối của ${n}</option>`).join('')}</select></label>
        <button class="nut" id="h2-lam">🧪 Làm thí nghiệm</button>
        <div id="h2-kq"></div>
        <p><b>Thứ tự của em (mạnh → yếu):</b> ${[0, 1, 2].map((i) => `<label class="o-chon"><select id="h2-n${i}">${NHAN.map((n, j) => `<option${i === j ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`).join(' &gt; ')}
        <button class="nut phu" id="h2-nop">Nộp thứ tự</button> <button class="nut phu nho" id="h2-moi">🔀 Bộ mới</button></p><p class="nhan-xet" id="h2-bnx"></p></div>
      <div class="the khung-mo-phong"><h2>4. Làm sạch bột đồng</h2>
        <p>Bột đồng (Cu) bị lẫn bột sắt (Fe) và kẽm (Zn). Chọn dung dịch để ngâm hỗn hợp, sau đó lọc lấy chất rắn.</p>
        <label class="o-chon">Ngâm trong <select id="h2-ls"><option value="">-- chọn --</option><option value="H2O">nước</option><option value="HCl">dung dịch HCl dư</option><option value="CuSO4">dung dịch CuSO₄ dư</option><option value="AgNO3">dung dịch AgNO₃ dư</option><option value="ZnSO4">dung dịch ZnSO₄ dư</option></select></label>
        <p class="nhan-xet" id="h2-lsnx"></p></div>`;
    khung.querySelector('#h2-lam').onclick = lamTN;
    khung.querySelector('#h2-nop').onclick = () => { tt.nop = [0, 1, 2].map((i) => khung.querySelector('#h2-n' + i).value); veBiAn(); };
    khung.querySelector('#h2-moi').onclick = () => { taoBiAn(); veBiAn(); };
    khung.querySelector('#h2-ls').onchange = (e) => { lamSach(e.target.value); };
    veDay(); veBiAn(); lamSach(tt.lamSach || '');
  }
  function veDay() {
    let s = '';
    H.DAY.forEach((k, i) => { const x = 20 + i * 66, chon = k === tt.chon, sau = H.truoc(tt.chon, k);
      s += `<g style="cursor:pointer" data-kl="${k}"><rect x="${x}" y="30" width="58" height="46" rx="8" fill="${chon ? '#6a1b9a' : k === 'H' ? '#fff8e1' : sau && tt.chon !== 'H' && !H.tacDungNuoc(tt.chon) ? '#e1bee7' : '#f5f5f5'}" stroke="#6a1b9a"/><text x="${x + 29}" y="60" text-anchor="middle" font-weight="700" fill="${chon ? '#fff' : '#4a148c'}">${k}</text></g>`; });
    s += '<text x="20" y="100" font-size="12" fill="#6a1b9a">◀ hoạt động mạnh</text><text x="800" y="100" font-size="12" text-anchor="end" fill="#6a1b9a">hoạt động yếu ▶</text>';
    const svg = K.querySelector('#h2-day'); svg.innerHTML = s;
    svg.querySelectorAll('g[data-kl]').forEach((g) => (g.onclick = () => { tt.chon = g.dataset.kl; API && API.ghiHoatDongHoc('chon_kim_loai', tt.chon); veDay(); }));
    const k = tt.chon, sau = H.DAY.filter((x) => x !== 'H' && H.truoc(k, x));
    K.querySelector('#h2-nx').innerHTML = k === 'H' ? 'H không phải kim loại, nhưng được đặt vào dãy làm mốc: kim loại đứng trước H mới đẩy được H ra khỏi acid.' :
      `<b>${k} (${H.TEN_VN[k]})</b>: ${H.tacDungNuoc(k) ? 'tác dụng mạnh với nước ở nhiệt độ thường; trong dung dịch muối, nó phản ứng với nước trước nên <b>không đẩy</b> kim loại khác ra.' : sau.length ? `đẩy được <b>${sau.join(', ')}</b> ra khỏi dung dịch muối (ô tím nhạt).` : 'không đẩy được kim loại nào ra khỏi dung dịch muối.'} ${H.tacDungAcid(k) ? 'Tác dụng với dung dịch HCl, H₂SO₄ loãng giải phóng H₂.' : 'Không tác dụng với dung dịch HCl, H₂SO₄ loãng.'}`;
  }
  function lamTN() {
    const n = K.querySelector('#h2-kl').value, dd = K.querySelector('#h2-dd').value, kl = tt.bi[n];
    let co;
    if (dd === 'HCl') co = H.tacDungAcid(kl); else if (dd === n) { T.thongBao('Nhúng kim loại vào muối của chính nó sẽ không có gì xảy ra – thử cặp khác.'); return; } else co = H.dayMuoi(kl, tt.bi[dd]);
    tt.tn.push({ n, dd, co }); API && API.ghiHoatDongHoc('bi_an', n + '→' + dd); veBiAn();
  }
  function veBiAn() {
    if (!K) return;
    K.querySelector('#h2-kq').innerHTML = tt.tn.length ? T.bangSo(tt.tn.map((x) => [`${x.n} + ${x.dd === 'HCl' ? 'HCl' : 'muối của ' + x.dd}`, x.co ? (x.dd === 'HCl' ? '🫧 có khí thoát ra' : '✔ có kim loại bám vào') : '✘ không hiện tượng'])) + `<p><small>Đã làm ${tt.tn.length} thí nghiệm.</small></p>` : '<p><small>Chưa làm thí nghiệm nào.</small></p>';
    const dung = thuTuDung();
    K.querySelector('#h2-bnx').innerHTML = !tt.nop ? '' : tt.nop.join() === dung.join() ? `🎉 Đúng! ${dung.map((n) => `${n} = ${tt.bi[n]}`).join(', ')}.` : 'Chưa đúng. Hãy làm thêm thí nghiệm để kiểm tra từng cặp.';
  }
  const KQ_LAM_SACH = { '': null, H2O: ['Cu', 'Fe', 'Zn'], HCl: ['Cu'], CuSO4: ['Cu'], AgNO3: ['Ag'], ZnSO4: ['Cu', 'Fe', 'Zn'] };
  function lamSach(dd) {
    tt.lamSach = dd; if (!K) return;
    const r = KQ_LAM_SACH[dd];
    K.querySelector('#h2-lsnx').innerHTML = !r ? 'Chọn một dung dịch.' : `Chất rắn còn lại: <b>${r.join(', ')}</b>. ${dd === 'HCl' ? 'Fe và Zn đứng trước H nên tan hết; Cu không tan.' : dd === 'CuSO4' ? 'Fe, Zn đẩy Cu ra khỏi muối: chất rắn chỉ còn Cu (lại còn nhiều hơn!).' : dd === 'AgNO3' ? 'Cả Cu, Fe, Zn đều đẩy Ag ra – đồng cũng bị mất!' : dd === 'ZnSO4' ? 'Fe và Cu đều yếu hơn Zn nên không phản ứng: không làm sạch được.' : 'Không kim loại nào phản ứng với nước.'}`;
    if (dd) API && API.ghiHoatDongHoc('lam_sach', dd);
  }

  /* ---------- Kiểm chứng ---------- */
  const coKhong = (s) => { const c = String(s).trim().toLowerCase(); return c.startsWith('không') ? 'khong' : c.startsWith('có') ? 'co' : null; };
  const hopLeKL = (k) => H.DAY.includes(k) && k !== 'H';
  const sapXep = (ds) => ds.slice().sort((a, b) => H.DAY.indexOf(a) - H.DAY.indexOf(b));
  const chuanTT = (s) => String(s).replace(/\s+/g, '').replace(/[>→,]/g, '>');
  function kiemChung(cau, d) {
    const gt = String(cau.kiemChung.giaTri).trim();
    switch (cau.kiemChung.loai) {
      case 'day_muoi': { const b = klCuaMuoi(d.muoi); if (!hopLeKL(d.kl) || !b) return { hopLe: false, lyDo: 'Dữ liệu không hỗ trợ' }; const e = H.dayMuoi(d.kl, b) ? 'co' : 'khong'; if (gt !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => coKhong(s) === e, e); }
      case 'tac_dung_acid': { if (!hopLeKL(d.kl)) return { hopLe: false, lyDo: 'Kim loại không hỗ trợ' }; const e = H.tacDungAcid(d.kl) ? 'co' : 'khong'; if (gt !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => coKhong(s) === e, e); }
      case 'manh_nhat': { if (!Array.isArray(d.ds) || !d.ds.every(hopLeKL)) return { hopLe: false, lyDo: 'Danh sách không hỗ trợ' }; const e = sapXep(d.ds)[0]; if (gt !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => String(s).trim().split(/[\s(]/)[0] === e, e); }
      case 'sap_xep': { if (!Array.isArray(d.ds) || !d.ds.every(hopLeKL)) return { hopLe: false, lyDo: 'Danh sách không hỗ trợ' }; const e = sapXep(d.ds).join('>'); if (chuanTT(gt) !== e) return { hopLe: false, lyDo: 'Thứ tự đúng là ' + e }; return T.kiemLuaChon(cau, (s) => chuanTT(s) === e, e); }
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- Sinh câu hỏi ---------- */
  const MP = { moTa: 'Xem dãy hoạt động', thamSo: {} };
  function cauMuoi(kyNang, mucDo, kl, b) {
    const co = H.dayMuoi(kl, b), m = MUOI[b];
    const sai = co ? [[`Không, vì ${kl} yếu hơn ${b}`, 'NHAM_THU_TU'], ['Không, vì kim loại không phản ứng với dung dịch muối', 'NGHI_KHONG_PU'], [`Không, vì ${b} đứng trước ${kl}`, 'NHAM_THU_TU']]
      : H.tacDungNuoc(kl) ? [[`Có, ${kl} đẩy ${b} ra khỏi muối`, 'QUEN_KL_KIEM'], [`Có, vì ${kl} đứng trước ${b} trong dãy`, 'QUEN_KL_KIEM'], [`Có, tạo kim loại ${b} bám trên ${kl}`, 'QUEN_KL_KIEM']]
      : [[`Có, vì ${kl} mạnh hơn ${b}`, 'NHAM_THU_TU'], [`Có, ${b} bị đẩy ra và bám trên ${kl}`, 'NHAM_THU_TU'], ['Có, vì mọi kim loại đều phản ứng với muối', 'NGHI_KHONG_PU']];
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Ngâm ${kl} (${H.TEN_VN[kl]}) trong dung dịch ${H.ct(m)}. ${kl} có đẩy được ${b} ra khỏi dung dịch muối không?`, dung: co ? `Có, vì ${kl} đứng trước ${b} trong dãy hoạt động` : H.tacDungNuoc(kl) ? `Không, vì ${kl} tác dụng với nước trước, tạo base` : `Không, vì ${kl} đứng sau ${b} trong dãy hoạt động`, sai, goiY: 'Kim loại đứng trước (trừ K, Na, Ca) đẩy kim loại đứng sau.', giaiThich: co ? `${kl} hoạt động mạnh hơn ${b}.` : H.tacDungNuoc(kl) ? `${kl} phản ứng với nước tạo base, base tạo kết tủa với muối, không giải phóng ${b}.` : `${kl} yếu hơn ${b}.`, moPhong: MP, kiemChung: { loai: 'day_muoi', duLieu: { kl, muoi: m }, giaTri: co ? 'co' : 'khong' } });
  }
  function cauAcid(kyNang, mucDo, kl) {
    const co = H.tacDungAcid(kl);
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `${kl} (${H.TEN_VN[kl]}) có tác dụng với dung dịch HCl giải phóng khí H₂ không?`, dung: co ? `Có, vì ${kl} đứng trước H` : `Không, vì ${kl} đứng sau H`, sai: co ? [['Không, vì chỉ kim loại kiềm mới tác dụng với acid', 'NHAM_THU_TU'], [`Không, vì ${kl} đứng sau H`, 'NHAM_THU_TU'], ['Không, vì kim loại không tác dụng với acid', 'NGHI_KHONG_PU']] : [[`Có, vì ${kl} là kim loại`, 'NHAM_THU_TU'], [`Có, vì ${kl} đứng trước H`, 'NHAM_THU_TU'], ['Có, nhưng phản ứng chậm', 'NHAM_THU_TU']], goiY: 'Tìm vị trí của kim loại so với H.', giaiThich: co ? `${kl} đứng trước H.` : `${kl} đứng sau H.`, moPhong: MP, kiemChung: { loai: 'tac_dung_acid', duLieu: { kl }, giaTri: co ? 'co' : 'khong' } });
  }
  const NHOM = ['Mg', 'Al', 'Zn', 'Fe', 'Pb', 'Cu', 'Ag'];
  function cauSapXep(kyNang, mucDo, n) {
    const ds = T.xaoTron(NHOM).slice(0, n), dung = sapXep(ds);
    if (n === 1) return null;
    if (mucDo === 1) return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Trong các kim loại ${ds.join(', ')}, kim loại hoạt động hoá học mạnh nhất là:`, dung: dung[0], sai: dung.slice(1).map((k) => [k, 'NHAM_THU_TU']).concat([[T.chon(['Ag', 'Au', 'Cu'].filter((k) => !ds.includes(k))) || 'Au', 'NHAM_THU_TU']]), goiY: 'Kim loại đứng càng về bên trái càng mạnh.', giaiThich: 'Thứ tự: ' + dung.join(' > ') + '.', moPhong: MP, kiemChung: { loai: 'manh_nhat', duLieu: { ds }, giaTri: dung[0] } });
    const hv = new Set(), sai = [];
    hv.add(dung.join(' > ')); sai.push([dung.slice().reverse().join(' > '), 'NHAM_THU_TU']); hv.add(sai[0][0]);
    for (let i = 0; i < 30 && sai.length < 3; i++) { const p = T.xaoTron(dung).join(' > '); if (!hv.has(p)) { hv.add(p); sai.push([p, 'NHAM_THU_TU']); } }
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Sắp xếp các kim loại ${ds.join(', ')} theo chiều mức độ hoạt động hoá học giảm dần:`, dung: dung.join(' > '), sai, goiY: 'Nhớ dãy: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au.', giaiThich: dung.join(' > ') + '.', moPhong: MP, kiemChung: { loai: 'sap_xep', duLieu: { ds }, giaTri: dung.join('>') } });
  }
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'thu_tu': return cauSapXep(kyNang, mucDo, mucDo === 1 ? 3 : mucDo === 2 ? 3 : 4);
      case 'acid': return cauAcid(kyNang, mucDo, mucDo === 1 ? T.chon(['Mg', 'Zn', 'Cu', 'Ag']) : mucDo === 2 ? T.chon(['Fe', 'Al', 'Au', 'Cu']) : T.chon(['Pb', 'Cu', 'Ag', 'Fe']));
      case 'muoi': { const p = mucDo === 1 ? T.chon([['Fe', 'Cu'], ['Zn', 'Cu'], ['Cu', 'Fe'], ['Mg', 'Zn']]) : mucDo === 2 ? T.chon([['Cu', 'Ag'], ['Ag', 'Cu'], ['Fe', 'Pb'], ['Pb', 'Zn'], ['Al', 'Fe']]) : T.chon([['Na', 'Cu'], ['K', 'Fe'], ['Fe', 'Zn'], ['Cu', 'Ag'], ['Zn', 'Mg']]); return cauMuoi(kyNang, mucDo, p[0], p[1]); }
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'h2-', [
    ['suy_luan', 1, 'X tác dụng với dung dịch HCl giải phóng H₂, còn Y thì không. Kết luận đúng là:', 'X hoạt động mạnh hơn Y', [['Y hoạt động mạnh hơn X', 'NHAM_THU_TU'], ['X và Y mạnh như nhau', 'NHAM_THU_TU'], ['Không so sánh được', 'NGHI_KHONG_PU']], 'X đứng trước H, Y đứng sau H.', 'X trước H, Y sau H nên X mạnh hơn Y.'],
    ['suy_luan', 2, 'Ngâm X vào dung dịch muối của Y thấy Y bám lên X; ngâm Y vào dung dịch muối của Z không có hiện tượng. Thứ tự hoạt động giảm dần là:', 'X > Y, Z > Y (chưa biết X so với Z)', [['X > Y > Z', 'NHAM_THU_TU'], ['Z > X > Y', 'NHAM_THU_TU'], ['Y > X > Z', 'NHAM_THU_TU']], 'Mỗi thí nghiệm chỉ so sánh được hai kim loại.', 'X đẩy Y → X > Y; Y không đẩy Z → Z > Y. Chưa có thông tin so sánh X và Z.'],
    ['suy_luan', 3, 'Để biết kim loại nào mạnh hơn giữa Zn và Fe, thí nghiệm nào sau đây là hợp lí nhất?', 'Ngâm Zn vào dung dịch FeSO₄ xem có sắt bám lên không', [['Nhúng cả hai vào dung dịch HCl', 'NHAM_THU_TU'], ['Ngâm cả hai vào nước', 'NHAM_THU_TU'], ['Đốt cả hai trong không khí', 'NHAM_THU_TU']], 'Cả Zn và Fe đều đứng trước H.', 'Cả hai đều tan trong HCl nên khó so sánh; dùng phản ứng với muối.'],
    ['suy_luan', 2, 'Để làm sạch bột Cu có lẫn bột Fe, nên ngâm hỗn hợp trong:', 'Dung dịch HCl dư rồi lọc', [['Nước rồi lọc', 'NGHI_KHONG_PU'], ['Dung dịch AgNO₃ dư rồi lọc', 'NHAM_THU_TU'], ['Dung dịch FeSO₄ rồi lọc', 'NHAM_THU_TU']], 'Thử phần "Làm sạch bột đồng".', 'Fe tan trong HCl, Cu không tan.'],
    ['ung_dung', 1, 'Vì sao đồ trang sức thường làm bằng vàng, bạc?', 'Vì vàng, bạc rất kém hoạt động, khó bị oxi hoá, giữ được ánh kim', [['Vì vàng, bạc hoạt động mạnh', 'NHAM_THU_TU'], ['Vì vàng, bạc nhẹ', 'NHAM_THU_TU'], ['Vì vàng, bạc tan trong nước', 'NHAM_THU_TU']], 'Vàng, bạc đứng cuối dãy.', 'Kim loại cuối dãy bền với không khí và hoá chất.'],
    ['ung_dung', 2, 'Không nên đựng dung dịch CuSO₄ trong thùng bằng sắt vì:', 'Sắt đẩy đồng ra khỏi muối, thùng sẽ bị ăn mòn', [['Đồng làm sắt gỉ nhanh hơn trong không khí', 'NHAM_THU_TU'], ['CuSO₄ bay hơi', 'NGHI_KHONG_PU'], ['Không có lí do, có thể đựng được', 'NGHI_KHONG_PU']], 'Fe đứng trước Cu.', 'Fe + CuSO₄ → FeSO₄ + Cu.'],
    ['ung_dung', 3, 'Ở nhà máy, người ta thu hồi bạc từ dung dịch AgNO₃ thải bằng cách cho phản ứng với kim loại rẻ tiền. Kim loại phù hợp nhất là:', 'Sắt (Fe) hoặc đồng (Cu)', [['Natri (Na)', 'QUEN_KL_KIEM'], ['Vàng (Au)', 'NHAM_THU_TU'], ['Bạc (Ag)', 'NHAM_THU_TU']], 'Kim loại đứng trước Ag, rẻ, không phải kim loại kiềm.', 'Fe, Cu đẩy được Ag, rẻ và an toàn.'],
    ['thu_tu', 2, 'Trong dãy hoạt động hoá học, nguyên tố được dùng làm mốc so sánh nhưng không phải kim loại là:', 'H (hydrogen)', [['Fe (sắt)', 'NHAM_THU_TU'], ['Al (nhôm)', 'NHAM_THU_TU'], ['Au (vàng)', 'NHAM_THU_TU']], 'Mốc chia kim loại tác dụng hay không với acid.', 'H là phi kim, đặt trong dãy để làm mốc.']
  ], MP);

  const datBiAn = () => { taoBiAn(); veBiAn(); };
  const THU_THACH = [
    { ma: 'h2-tt1', kyNang: 'suy_luan', mucDo: 2, de: 'Làm thí nghiệm ở phần "Bí ẩn ba kim loại" rồi nộp thứ tự đúng của X, Y, Z (mạnh → yếu).', goiY: 'Nhúng một kim loại vào muối của kim loại khác: nếu có kim loại bám vào thì kim loại nhúng mạnh hơn.', giaiThich: 'Mỗi thí nghiệm kim loại – muối so sánh được hai kim loại.',
      batDau: datBiAn,
      kiemTra() { return tt.nop && tt.nop.join() === thuTuDung().join() ? { dat: true, phanHoi: 'Thứ tự đúng: ' + thuTuDung().map((n) => `${n} (${tt.bi[n]})`).join(' > ') } : { dat: false, phanHoi: tt.nop ? 'Thứ tự em nộp chưa đúng.' : 'Em chưa nộp thứ tự.' }; },
      giaiMau() { tt.tn.push({ n: 'X', dd: 'Y', co: true }); tt.nop = thuTuDung(); } },
    { ma: 'h2-tt2', kyNang: 'suy_luan', mucDo: 3, de: 'Nhà khoa học tiết kiệm: sắp xếp đúng X, Y, Z mà chỉ dùng TỐI ĐA 2 thí nghiệm kim loại – muối (không dùng HCl).', goiY: 'Thí nghiệm đầu cho biết thứ tự hai kim loại; chọn thí nghiệm thứ hai thật khéo.', giaiThich: 'Với ba kim loại, hai phép so sánh khéo léo có thể đủ (khi kết quả cho thứ tự bắc cầu).',
      batDau: datBiAn,
      kiemTra() { const muoi = tt.tn.filter((x) => x.dd !== 'HCl').length; if (tt.tn.some((x) => x.dd === 'HCl')) return { dat: false, phanHoi: 'Thử thách này không dùng HCl. Bấm "Làm lại".' }; if (!tt.nop) return { dat: false, phanHoi: 'Em chưa nộp thứ tự.' }; if (tt.nop.join() !== thuTuDung().join()) return { dat: false, phanHoi: 'Thứ tự chưa đúng.' }; return muoi <= 2 ? { dat: true, phanHoi: `Đúng với chỉ ${muoi} thí nghiệm!` } : { dat: false, phanHoi: `Đúng thứ tự nhưng em đã dùng ${muoi} thí nghiệm.` }; },
      giaiMau() { tt.tn = [{ n: 'X', dd: 'Y', co: true }, { n: 'Y', dd: 'Z', co: true }]; tt.nop = thuTuDung(); } },
    { ma: 'h2-tt3', kyNang: 'ung_dung', mucDo: 2, de: 'Thu được bột đồng tinh khiết từ hỗn hợp Cu, Fe, Zn (phần 4).', goiY: 'Dung dịch nào hoà tan được Fe, Zn mà không làm mất Cu?', giaiThich: 'HCl hoà tan Fe, Zn; hoặc CuSO₄ chuyển Fe, Zn thành Cu.',
      batDau() { lamSach(''); if (K) K.querySelector('#h2-ls').value = ''; },
      kiemTra() { const r = KQ_LAM_SACH[tt.lamSach || '']; return r && r.join() === 'Cu' ? { dat: true, phanHoi: 'Chất rắn chỉ còn Cu.' } : { dat: false, phanHoi: r ? 'Chất rắn còn: ' + r.join(', ') : 'Chưa chọn dung dịch.' }; },
      giaiMau() { tt.lamSach = 'HCl'; } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'thu_tu', ten: 'Thứ tự trong dãy', moTa: 'Nhớ và so sánh mức độ hoạt động' },
      { ma: 'acid', ten: 'Kim loại với acid', moTa: 'Đứng trước H thì giải phóng H₂' },
      { ma: 'muoi', ten: 'Kim loại với muối', moTa: 'Đẩy kim loại đứng sau; ngoại lệ K, Na, Ca' },
      { ma: 'suy_luan', ten: 'Suy luận từ thí nghiệm', moTa: 'Sắp xếp kim loại từ kết quả thí nghiệm' },
      { ma: 'ung_dung', ten: 'Ứng dụng', moTa: 'Làm sạch, thu hồi kim loại, chọn vật liệu' }
    ],
    maLoi: [
      { ma: 'NHAM_THU_TU', ten: 'Nhầm thứ tự trong dãy', giaiThich: 'K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au – mạnh đến yếu.', moPhongGoiY: { moTa: 'Bấm từng kim loại trong dãy', thamSo: {} } },
      { ma: 'QUEN_KL_KIEM', ten: 'Quên ngoại lệ K, Na, Ca', giaiThich: 'K, Na, Ca phản ứng với nước trong dung dịch nên không đẩy kim loại khác ra khỏi muối.', moPhongGoiY: { moTa: 'Bấm vào Na', thamSo: { kl: 'Na' } } },
      { ma: 'NGHI_KHONG_PU', ten: 'Nghĩ kim loại không phản ứng với dung dịch', giaiThich: 'Kim loại phản ứng được với acid, muối tuỳ vị trí trong dãy.', moPhongGoiY: { moTa: 'Bấm vào Fe', thamSo: { kl: 'Fe' } } }
    ],
    phamViKienThuc: 'KHTN 9 – Dãy hoạt động hoá học K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au; ý nghĩa: tác dụng với nước (K, Na, Ca), với acid (trước H), đẩy kim loại khỏi muối (trừ K, Na, Ca). Suy luận thứ tự từ thí nghiệm. Muối dùng: MgSO4, Al2(SO4)3, ZnSO4, FeSO4, Pb(NO3)2, CuSO4, AgNO3. moPhong.thamSo: {} hoặc {"kl":"Na"}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. day_muoi: {"kl":"Fe","muoi":"CuSO4"} → "co" | "khong" (lựa chọn đúng bắt đầu "Có"/"Không"). tac_dung_acid: {"kl":"Cu"} → "co" | "khong". manh_nhat: {"ds":["Fe","Cu","Mg"]} → kí hiệu mạnh nhất, vd "Mg"; mỗi lựa chọn bắt đầu bằng kí hiệu kim loại. sap_xep: {"ds":["Fe","Cu","Mg"]} → "Mg>Fe>Cu"; lựa chọn viết "Mg > Fe > Cu".',
    loaiKiemChung: ['day_muoi', 'tac_dung_acid', 'manh_nhat', 'sap_xep'],
    veHoc,
    moPhongTheo(ts) { if (!K) return; if (ts && ts.kl && H.DAY.includes(ts.kl)) { tt.chon = ts.kl; veDay(); T.nhay(K.querySelector('#h2-day')); } },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'tham_tu_kim_loai', ten: 'Thám tử kim loại' },
    kiemThu() {
      const ok = []; for (let i = 0; i < 30; i++) { taoBiAn(); const d = thuTuDung(); ok.push(H.truoc(tt.bi[d[0]], tt.bi[d[1]]) && H.truoc(tt.bi[d[1]], tt.bi[d[2]])); }
      return [
        { ten: 'Bí ẩn X, Y, Z: thứ tự đúng theo dãy', dat: ok.every(Boolean) },
        { ten: 'Na không đẩy Cu; Fe đẩy Cu; Cu đẩy Ag; Ag không đẩy Cu', dat: !H.dayMuoi('Na', 'Cu') && H.dayMuoi('Fe', 'Cu') && H.dayMuoi('Cu', 'Ag') && !H.dayMuoi('Ag', 'Cu') },
        { ten: 'Mọi muối dùng trong chủ đề có công thức hợp lệ', dat: Object.values(MUOI).every((m) => H.M(m) > 0) }
      ];
    }
  });
})();
