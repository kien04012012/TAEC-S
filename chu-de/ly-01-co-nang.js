/* =========================================================
   VẬT LÝ 1: ĐỘNG NĂNG, THẾ NĂNG, CƠ NĂNG
   Wđ = ½·m·v²;  Wt = P·h = 10·m·h (lấy g = 10 m/s²);  W = Wđ + Wt
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'ly-co-nang';

  /* ---------- 1. Kiến thức nền ---------- */
  const theNang = (m, h) => 10 * m * h;
  const dongNang = (m, v) => 0.5 * m * v * v;
  const vanTocCham = (h) => Math.sqrt(20 * h); // rơi tự do từ độ cao h (bỏ qua lực cản)

  /* ---------- 2. Phần Học ---------- */
  const tt = { m: 2, h: 10, y: 10, can: false, chay: null, daCham: false };
  let K = null, API = null;
  const coNangLuc = () => { const W0 = theNang(tt.m, tt.h); return tt.can ? W0 - 0.3 * 10 * tt.m * (tt.h - tt.y) : W0; };

  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Cơ năng của vật</h2>
        <ul><li><b>Động năng</b> là năng lượng vật có do chuyển động: <b>Wđ = ½·m·v²</b> (m: kg, v: m/s, Wđ: J).</li>
          <li><b>Thế năng trọng trường</b> là năng lượng vật có do ở độ cao h so với mặt đất (chọn làm gốc): <b>Wt = P·h = 10·m·h</b> (J).</li>
          <li><b>Cơ năng</b> W = Wđ + Wt. Khi vật chuyển động chỉ chịu tác dụng của trọng lực (bỏ qua lực cản), <b>cơ năng được bảo toàn</b>: thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu.</li></ul></div>
      <div class="the khung-mo-phong"><h2>2. Mô phỏng vật rơi</h2>
        ${T.thanhTruot('l1-m', 'Khối lượng m', 0.5, 5, 0.5, tt.m, 'kg')}
        ${T.thanhTruot('l1-h', 'Độ cao thả h', 1, 20, 1, tt.h, 'm')}
        ${T.thanhTruot('l1-y', 'Độ cao hiện tại', 0, 10, 0.5, tt.y, 'm')}
        <div class="dieu-khien"><button class="nut" id="l1-tha">▶ Thả vật</button><button class="nut phu" id="l1-lai">↺ Đưa lên lại</button><label class="cong-tac"><input type="checkbox" id="l1-can"> Có lực cản không khí</label></div>
        <svg class="mo-phong" id="l1-svg" viewBox="0 0 820 330" role="img" aria-label="Vật rơi và biểu đồ năng lượng"></svg>
        <div id="l1-so"></div><p class="nhan-xet" id="l1-nx"></p></div>`;
    T.ganTruot(khung, 'l1-m', (v) => { tt.m = v; ve(); });
    T.ganTruot(khung, 'l1-h', (v) => { tt.h = v; tt.y = v; tt.daCham = false; capNhatTruotY(); ve(); });
    T.ganTruot(khung, 'l1-y', (v) => { tt.y = Math.min(v, tt.h); ve(); });
    khung.querySelector('#l1-can').onchange = (e) => { tt.can = e.target.checked; ve(); };
    khung.querySelector('#l1-tha').onclick = tha;
    khung.querySelector('#l1-lai').onclick = () => { dung(); tt.y = tt.h; tt.daCham = false; capNhatTruotY(); ve(); };
    ve();
  }
  function capNhatTruotY() { const o = K.querySelector('#l1-y'); o.max = tt.h; T.datTruot(K, 'l1-y', tt.y); }
  function dung() { clearInterval(tt.chay); tt.chay = null; }
  function tha() {
    dung(); if (tt.y <= 0) tt.y = tt.h;
    let v = 0;
    tt.chay = setInterval(() => {
      v += 0.35; tt.y = Math.max(0, tt.y - v * 0.12);
      if (tt.y <= 0) { tt.y = 0; tt.daCham = true; dung(); API.ghiHoatDongHoc('tha_vat', `m = ${tt.m} kg, h = ${tt.h} m${tt.can ? ', có lực cản' : ''}`); }
      T.datTruot(K, 'l1-y', Math.round(tt.y * 2) / 2); ve();
    }, 40);
  }
  function ve() {
    if (!K) return;
    const W = coNangLuc(), Wt = theNang(tt.m, tt.y), Wd = Math.max(0, W - Wt), v = Math.sqrt((2 * Wd) / tt.m), Wmax = theNang(5, 20);
    const yPx = (h) => 290 - (h / 20) * 260;
    let s = `<rect x="0" y="290" width="820" height="40" fill="#a5d6a7"/><line x1="60" y1="${yPx(20)}" x2="60" y2="290" stroke="#90a4ae"/>`;
    for (let i = 0; i <= 20; i += 5) s += `<line x1="55" x2="65" y1="${yPx(i)}" y2="${yPx(i)}" stroke="#90a4ae"/><text x="50" y="${yPx(i) + 4}" font-size="11" text-anchor="end" fill="#78909c">${i} m</text>`;
    s += `<line x1="90" x2="260" y1="${yPx(tt.h)}" y2="${yPx(tt.h)}" stroke="#ef6c00" stroke-dasharray="5 4"/><text x="265" y="${yPx(tt.h) + 4}" font-size="11" fill="#ef6c00">h = ${tt.h} m</text>`;
    const r = 10 + tt.m * 3;
    s += `<circle cx="170" cy="${yPx(tt.y) - r}" r="${r}" fill="#1565c0"/><text x="170" y="${yPx(tt.y) - r + 4}" text-anchor="middle" font-size="11" fill="#fff">${tt.m}kg</text>`;
    // Biểu đồ cột năng lượng
    const cot = (x, gt, mau, ten) => { const cao = (gt / Wmax) * 250; return `<rect x="${x}" y="${290 - cao}" width="70" height="${cao}" fill="${mau}" rx="4"/><text x="${x + 35}" y="${285 - cao}" text-anchor="middle" font-size="12" font-weight="700">${T.soVN(gt, 0)} J</text><text x="${x + 35}" y="310" text-anchor="middle" font-size="12">${ten}</text>`; };
    s += cot(430, Wt, '#ef6c00', 'Thế năng') + cot(530, Wd, '#43a047', 'Động năng') + cot(630, W, '#6a1b9a', 'Cơ năng');
    if (tt.can) s += `<text x="530" y="30" text-anchor="middle" font-size="12" fill="#c62828">Một phần cơ năng chuyển thành nhiệt do lực cản</text>`;
    K.querySelector('#l1-svg').innerHTML = s;
    K.querySelector('#l1-so').innerHTML = T.bangSo([['Độ cao', T.soVN(tt.y, 1) + ' m'], ['Vận tốc', T.soVN(v, 2) + ' m/s'], ['Thế năng Wt', T.soVN(Wt, 1) + ' J'], ['Động năng Wđ', T.soVN(Wd, 1) + ' J'], ['Cơ năng W', T.soVN(W, 1) + ' J']]);
    K.querySelector('#l1-nx').innerHTML = tt.y >= tt.h ? 'Ở độ cao thả, vật đứng yên: <b>động năng = 0</b>, cơ năng bằng thế năng.' : tt.y <= 0 ? `Chạm đất: thế năng = 0, ${tt.can ? 'một phần cơ năng đã chuyển thành nhiệt nên động năng nhỏ hơn thế năng ban đầu.' : '<b>toàn bộ thế năng đã chuyển thành động năng</b>.'}` : 'Khi vật rơi, thế năng giảm dần, động năng tăng dần' + (tt.can ? ', nhưng cơ năng giảm do lực cản.' : ', cơ năng giữ nguyên.');
  }

  /* ---------- 3. Kiểm chứng ---------- */
  function kiemChung(cau, d) {
    const n = (k) => +d[k];
    switch (cau.kiemChung.loai) {
      case 'dong_nang': return T.kiemSo(cau, dongNang(n('m'), n('v')), 'J');
      case 'the_nang': return T.kiemSo(cau, theNang(n('m'), n('h')), 'J');
      case 'co_nang': return T.kiemSo(cau, theNang(n('m'), n('h')) + dongNang(n('m'), n('v')), 'J');
      case 'van_toc_cham_dat': return T.kiemSo(cau, vanTocCham(n('h')), 'm/s');
      case 'do_cao': return T.kiemSo(cau, n('Wt') / (10 * n('m')), 'm');
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- 4. Bộ sinh câu hỏi ---------- */
  const cauSo = (o) => T.cauSo(Object.assign({ chuDe: ID, moPhong: { moTa: 'Thả vật trên mô phỏng', thamSo: { m: o.m || 2, h: o.h || 10 } } }, o));
  function taoCauHoi(kyNang, mucDo) {
    const m = T.chon([0.5, 1, 2, 4, 5]), v = T.chon([2, 4, 6, 10]), h = T.chon([2, 5, 8, 10, 12]);
    switch (kyNang) {
      case 'tinh_dong_nang': {
        if (mucDo === 3) { const v2 = v * 2; return cauSo({ kyNang, mucDo, noiDung: `Một ô tô đang chạy với vận tốc v. Nếu vận tốc tăng lên gấp đôi thì động năng của ô tô tăng lên bao nhiêu lần?`, e: 4, donVi: 'lần', d: 0, nhieu: [[2, 'QUEN_BINH_PHUONG_V'], [8, 'QUEN_BINH_PHUONG_V'], [1, 'NHAM_DONG_THE']], goiY: 'Wđ tỉ lệ với v².', giaiThich: 'Wđ = ½mv²; v tăng 2 lần → v² tăng 4 lần.', m: 2, h: 10 + v2 * 0 }); }
        const e = dongNang(m, v);
        return cauSo({ kyNang, mucDo, noiDung: `Một vật khối lượng ${T.soVN(m)} kg chuyển động với vận tốc ${v} m/s. Động năng của vật là:`, e, donVi: 'J', nhieu: [[m * v, 'QUEN_BINH_PHUONG_V'], [m * v * v, 'QUEN_BINH_PHUONG_V'], [0.5 * m * v, 'QUEN_BINH_PHUONG_V'], [10 * m * v, 'NHAM_DONG_THE']], goiY: 'Wđ = ½·m·v².', giaiThich: `Wđ = ½ × ${T.soVN(m)} × ${v}² = ${T.soVN(e)} J.`, kiemChung: { loai: 'dong_nang', duLieu: { m, v } }, m });
      }
      case 'tinh_the_nang': {
        if (mucDo === 3) { const Wt = theNang(m, h); return cauSo({ kyNang, mucDo, noiDung: `Một vật ${T.soVN(m)} kg có thế năng ${T.soVN(Wt)} J so với mặt đất. Vật đang ở độ cao bao nhiêu?`, e: h, donVi: 'm', nhieu: [[Wt / m, 'QUEN_NHAN_10'], [Wt * 10 * m, 'QUEN_NHAN_10'], [h * 10, 'DOI_DON_VI'], [h / 2, 'NHAM_DONG_THE']], goiY: 'h = Wt / (10·m).', giaiThich: `h = ${T.soVN(Wt)} / (10 × ${T.soVN(m)}) = ${h} m.`, kiemChung: { loai: 'do_cao', duLieu: { m, Wt } }, m, h }); }
        const hh = mucDo === 1 ? h : h * 100, e = theNang(m, h);
        return cauSo({ kyNang, mucDo, noiDung: `Một vật khối lượng ${T.soVN(m)} kg ở độ cao ${mucDo === 1 ? h + ' m' : hh + ' cm'} so với mặt đất. Thế năng trọng trường của vật là (lấy P = 10·m):`, e, donVi: 'J', nhieu: [[m * h, 'QUEN_NHAN_10'], [10 * m * hh, 'DOI_DON_VI'], [0.5 * m * h * h, 'NHAM_DONG_THE'], [5 * m * h, 'NHAM_DONG_THE']], goiY: mucDo === 2 ? 'Đổi cm sang m trước.' : 'Wt = 10·m·h.', giaiThich: `Wt = 10 × ${T.soVN(m)} × ${h} = ${T.soVN(e)} J.`, kiemChung: { loai: 'the_nang', duLieu: { m, h } }, m, h });
      }
      case 'bao_toan': {
        if (mucDo === 1) { const e = theNang(m, h); return cauSo({ kyNang, mucDo, noiDung: `Thả rơi một vật ${T.soVN(m)} kg từ độ cao ${h} m (bỏ qua lực cản). Ngay trước khi chạm đất, động năng của vật bằng:`, e, donVi: 'J', nhieu: [[0, 'NHAM_DONG_THE'], [e / 2, 'NGHI_CO_NANG_MAT'], [m * h, 'QUEN_NHAN_10'], [e * 2, 'NHAM_DONG_THE']], goiY: 'Cơ năng bảo toàn: thế năng ban đầu chuyển hết thành động năng.', giaiThich: `Wđ = Wt ban đầu = 10 × ${T.soVN(m)} × ${h} = ${T.soVN(e)} J.`, kiemChung: { loai: 'the_nang', duLieu: { m, h } }, m, h }); }
        if (mucDo === 2) { const y = h / 2, e = theNang(m, h) - theNang(m, y); return cauSo({ kyNang, mucDo, noiDung: `Thả rơi một vật ${T.soVN(m)} kg từ độ cao ${h} m (bỏ qua lực cản). Khi vật ở độ cao ${T.soVN(y)} m, động năng của vật là:`, e, donVi: 'J', nhieu: [[theNang(m, h), 'NHAM_DONG_THE'], [0, 'NGHI_CO_NANG_MAT'], [m * y, 'QUEN_NHAN_10'], [e * 2, 'NHAM_DONG_THE']], goiY: 'Wđ = W − Wt = 10mh − 10m·(độ cao hiện tại).', giaiThich: `Wđ = ${T.soVN(theNang(m, h))} − ${T.soVN(theNang(m, y))} = ${T.soVN(e)} J.`, kiemChung: null, m, h }); }
        const e = vanTocCham(h);
        return cauSo({ kyNang, mucDo, noiDung: `Thả rơi một hòn đá từ độ cao ${h} m (bỏ qua lực cản, g = 10 m/s²). Vận tốc của hòn đá ngay trước khi chạm đất là:`, e, donVi: 'm/s', nhieu: [[20 * h, 'QUEN_BINH_PHUONG_V'], [10 * h, 'QUEN_NHAN_10'], [Math.sqrt(10 * h), 'QUEN_BINH_PHUONG_V'], [2 * h, 'QUEN_BINH_PHUONG_V']], goiY: '10·m·h = ½·m·v² → v = √(20h).', giaiThich: `v = √(20 × ${h}) ≈ ${T.soVN(e)} m/s.`, kiemChung: { loai: 'van_toc_cham_dat', duLieu: { h } }, m: 2, h });
      }
    }
    return null;
  }

  /* ---------- 5. Ngân hàng câu khái niệm ---------- */
  const MP = { moTa: 'Thả vật trên mô phỏng', thamSo: { m: 2, h: 10 } };
  const NH = T.nganHangKhaiNiem(ID, 'l1-', [
    ['khai_niem', 1, 'Động năng của vật phụ thuộc vào những yếu tố nào?', 'Khối lượng và vận tốc của vật', [['Khối lượng và độ cao của vật', 'NHAM_DONG_THE'], ['Chỉ phụ thuộc độ cao', 'NHAM_DONG_THE'], ['Chỉ phụ thuộc hình dạng vật', 'NHAM_DONG_THE']], 'Động năng gắn với chuyển động.', 'Wđ = ½mv² phụ thuộc m và v.'],
    ['khai_niem', 1, 'Thế năng trọng trường của vật phụ thuộc vào:', 'Khối lượng của vật và độ cao của vật so với mốc', [['Vận tốc của vật', 'NHAM_DONG_THE'], ['Chỉ khối lượng', 'QUEN_NHAN_10'], ['Nhiệt độ của vật', 'NHAM_DONG_THE']], 'Vật càng cao, càng nặng thì sao?', 'Wt = 10mh phụ thuộc m và h.'],
    ['khai_niem', 2, 'Một vật nằm yên trên mặt đất (chọn mặt đất làm mốc thế năng). Nhận định nào đúng?', 'Động năng và thế năng của vật đều bằng 0', [['Thế năng lớn nhất', 'NHAM_DONG_THE'], ['Động năng lớn nhất', 'NHAM_DONG_THE'], ['Cơ năng luôn lớn hơn 0', 'NGHI_CO_NANG_MAT']], 'v = 0 và h = 0.', 'v = 0 → Wđ = 0; h = 0 → Wt = 0.'],
    ['khai_niem', 3, 'Vì sao một viên đạn nhỏ bay rất nhanh có thể gây sát thương lớn?', 'Vì vận tốc rất lớn nên động năng rất lớn (Wđ tỉ lệ với v²)', [['Vì khối lượng viên đạn rất lớn', 'NHAM_DONG_THE'], ['Vì thế năng của viên đạn lớn', 'NHAM_DONG_THE'], ['Vì viên đạn ở độ cao lớn', 'NHAM_DONG_THE']], 'v xuất hiện dưới dạng bình phương.', 'Động năng tăng theo bình phương vận tốc.'],
    ['chuyen_hoa', 1, 'Khi một vật rơi tự do từ trên cao xuống (bỏ qua lực cản):', 'Thế năng giảm, động năng tăng', [['Thế năng tăng, động năng giảm', 'NHAM_DONG_THE'], ['Cả hai cùng tăng', 'NGHI_CO_NANG_MAT'], ['Cả hai cùng giảm', 'NGHI_CO_NANG_MAT']], 'Độ cao giảm, vận tốc tăng.', 'Thế năng chuyển hoá thành động năng.'],
    ['chuyen_hoa', 2, 'Ném một quả bóng thẳng đứng lên cao. Khi bóng đang đi lên:', 'Động năng chuyển hoá dần thành thế năng', [['Thế năng chuyển hoá thành động năng', 'NHAM_DONG_THE'], ['Cơ năng tăng dần', 'NGHI_CO_NANG_MAT'], ['Động năng không đổi', 'NHAM_DONG_THE']], 'Bóng chậm dần, lên cao dần.', 'Đi lên: v giảm, h tăng → động năng chuyển thành thế năng.'],
    ['chuyen_hoa', 3, 'Ở thuỷ điện, nước từ hồ cao chảy xuống làm quay tuabin. Chuỗi chuyển hoá năng lượng là:', 'Thế năng của nước → động năng của nước → năng lượng quay tuabin → điện năng', [['Điện năng → thế năng → động năng', 'NHAM_DONG_THE'], ['Động năng → thế năng → nhiệt năng', 'NHAM_DONG_THE'], ['Nhiệt năng → động năng → điện năng', 'NHAM_DONG_THE']], 'Bắt đầu từ nước ở trên cao.', 'Nước trên cao có thế năng, chảy xuống thành động năng, làm quay máy phát tạo điện.'],
    ['bao_toan', 1, 'Khi nào cơ năng của vật được bảo toàn?', 'Khi vật chỉ chịu tác dụng của trọng lực (bỏ qua lực cản, ma sát)', [['Khi vật chuyển động bất kì', 'NGHI_CO_NANG_MAT'], ['Khi có lực ma sát lớn', 'NGHI_CO_NANG_MAT'], ['Khi vật đứng yên trên mặt đất', 'NHAM_DONG_THE']], 'Thử bật/tắt lực cản trên mô phỏng.', 'Không có lực cản thì tổng Wđ + Wt không đổi.'],
    ['bao_toan', 2, 'Khi có lực cản không khí, cơ năng của vật rơi thay đổi thế nào?', 'Giảm dần, một phần chuyển thành nhiệt năng', [['Tăng dần', 'NGHI_CO_NANG_MAT'], ['Không đổi', 'NGHI_CO_NANG_MAT'], ['Bằng 0 ngay lập tức', 'NGHI_CO_NANG_MAT']], 'Năng lượng không mất đi mà chuyển dạng.', 'Lực cản làm cơ năng giảm, chuyển thành nhiệt.'],
    ['thuc_te', 1, 'Tại sao nói búa đóng đinh có thể sinh công khi đang chuyển động?', 'Vì búa đang chuyển động có động năng', [['Vì búa có thế năng đàn hồi', 'NHAM_DONG_THE'], ['Vì búa nặng nên luôn sinh công', 'QUEN_NHAN_10'], ['Vì búa nóng lên', 'NHAM_DONG_THE']], 'Vật chuyển động có năng lượng gì?', 'Búa chuyển động có động năng nên có khả năng sinh công.'],
    ['thuc_te', 2, 'Vì sao đường cấm xe chạy quá tốc độ, nhất là xe tải lớn?', 'Vì động năng tăng theo khối lượng và bình phương vận tốc, va chạm gây hậu quả nặng', [['Vì thế năng của xe tăng khi chạy nhanh', 'NHAM_DONG_THE'], ['Vì xe chạy nhanh làm khối lượng tăng', 'QUEN_BINH_PHUONG_V'], ['Vì động năng không phụ thuộc vận tốc', 'QUEN_BINH_PHUONG_V']], 'Wđ = ½mv².', 'Xe nặng, chạy nhanh có động năng rất lớn.'],
    ['thuc_te', 3, 'Một vận động viên nhảy sào: chạy đà rồi bật lên cao. Năng lượng nào giúp vận động viên lên cao?', 'Động năng khi chạy đà chuyển hoá thành thế năng (qua thế năng đàn hồi của sào)', [['Thế năng chuyển thành động năng', 'NHAM_DONG_THE'], ['Nhiệt năng của cơ thể', 'NHAM_DONG_THE'], ['Không cần năng lượng', 'NGHI_CO_NANG_MAT']], 'Chạy nhanh rồi lên cao.', 'Động năng chạy đà → thế năng đàn hồi của sào → thế năng trọng trường.']
  ], MP);

  /* ---------- 6. Thử thách trong mô phỏng ---------- */
  const datLai = (m, h) => { dung(); tt.m = m; tt.h = h; tt.y = h; tt.can = false; tt.daCham = false; if (K) { T.datTruot(K, 'l1-m', m); T.datTruot(K, 'l1-h', h); capNhatTruotY(); K.querySelector('#l1-can').checked = false; ve(); } };
  const THU_THACH = [
    { ma: 'l1-tt1', kyNang: 'tinh_the_nang', mucDo: 2, de: 'Chỉnh khối lượng và độ cao thả sao cho thế năng ban đầu của vật đúng 200 J.', goiY: 'Wt = 10·m·h = 200 → m·h = 20.', giaiThich: 'Ví dụ m = 2 kg, h = 10 m hoặc m = 1 kg, h = 20 m.',
      batDau() { datLai(3, 5); },
      kiemTra() { const W = theNang(tt.m, tt.h); return W === 200 ? { dat: true, phanHoi: `m = ${tt.m} kg, h = ${tt.h} m → 200 J.` } : { dat: false, phanHoi: `Thế năng ban đầu đang là ${T.soVN(W)} J.` }; },
      giaiMau() { datLai(2, 10); } },
    { ma: 'l1-tt2', kyNang: 'bao_toan', mucDo: 3, de: 'Không bật lực cản. Đưa vật tới vị trí mà động năng bằng thế năng.', goiY: 'Khi đó mỗi loại bằng một nửa cơ năng.', giaiThich: 'Wđ = Wt = W/2 → vật ở độ cao h/2.',
      batDau() { datLai(2, 12); },
      kiemTra() { if (tt.can) return { dat: false, phanHoi: 'Hãy tắt lực cản.' }; const Wt = theNang(tt.m, tt.y), Wd = coNangLuc() - Wt; return Math.abs(Wd - Wt) < 1e-6 ? { dat: true, phanHoi: `Ở độ cao ${tt.y} m: Wđ = Wt = ${T.soVN(Wt)} J.` } : { dat: false, phanHoi: `Wđ = ${T.soVN(Wd)} J, Wt = ${T.soVN(Wt)} J.` }; },
      giaiMau() { tt.y = tt.h / 2; T.datTruot(K, 'l1-y', tt.y); ve(); } },
    { ma: 'l1-tt3', kyNang: 'chuyen_hoa', mucDo: 2, de: 'Bật lực cản không khí rồi thả vật chạm đất. Quan sát cơ năng lúc chạm đất so với lúc đầu.', goiY: 'Tích vào "Có lực cản không khí" rồi bấm "Thả vật".', giaiThich: 'Có lực cản: cơ năng giảm, phần mất đi chuyển thành nhiệt năng.',
      batDau() { datLai(2, 10); },
      kiemTra() { return tt.can && tt.y === 0 ? { dat: true, phanHoi: `Cơ năng còn ${T.soVN(coNangLuc())} J / ${T.soVN(theNang(tt.m, tt.h))} J ban đầu.` } : { dat: false, phanHoi: tt.can ? 'Vật chưa chạm đất.' : 'Chưa bật lực cản.' }; },
      giaiMau() { tt.can = true; tt.y = 0; ve(); } }
  ];

  /* ---------- 7. Đăng ký ---------- */
  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'khai_niem', ten: 'Khái niệm', moTa: 'Động năng, thế năng, cơ năng phụ thuộc vào gì' },
      { ma: 'tinh_dong_nang', ten: 'Tính động năng', moTa: 'Wđ = ½·m·v²' },
      { ma: 'tinh_the_nang', ten: 'Tính thế năng', moTa: 'Wt = 10·m·h, đổi đơn vị' },
      { ma: 'chuyen_hoa', ten: 'Chuyển hoá năng lượng', moTa: 'Động năng ↔ thế năng' },
      { ma: 'bao_toan', ten: 'Bảo toàn cơ năng', moTa: 'Điều kiện, tính toán với bảo toàn cơ năng' },
      { ma: 'thuc_te', ten: 'Vận dụng thực tế', moTa: 'Giải thích hiện tượng' }
    ],
    maLoi: [
      { ma: 'QUEN_BINH_PHUONG_V', ten: 'Quên bình phương vận tốc', giaiThich: 'Wđ = ½·m·v² – vận tốc được bình phương.', moPhongGoiY: { moTa: 'Thả vật và xem động năng', thamSo: { m: 2, h: 10 } } },
      { ma: 'QUEN_NHAN_10', ten: 'Dùng khối lượng thay trọng lượng', giaiThich: 'Wt = P·h với P = 10·m (N), không phải m·h.', moPhongGoiY: { moTa: 'Xem thế năng theo m và h', thamSo: { m: 2, h: 10 } } },
      { ma: 'NHAM_DONG_THE', ten: 'Nhầm động năng với thế năng', giaiThich: 'Động năng do chuyển động (v), thế năng do độ cao (h).', moPhongGoiY: { moTa: 'Quan sát hai cột năng lượng', thamSo: { m: 2, h: 10 } } },
      { ma: 'NGHI_CO_NANG_MAT', ten: 'Hiểu sai bảo toàn cơ năng', giaiThich: 'Bỏ qua lực cản: cơ năng không đổi; có lực cản: cơ năng giảm thành nhiệt.', moPhongGoiY: { moTa: 'So sánh có/không lực cản', thamSo: { m: 2, h: 10 } } },
      { ma: 'DOI_DON_VI', ten: 'Quên đổi đơn vị', giaiThich: 'h phải đổi ra mét, m ra kg trước khi tính.', moPhongGoiY: { moTa: 'Xem thang độ cao (m)', thamSo: { m: 2, h: 10 } } }
    ],
    phamViKienThuc: 'Động năng Wđ = ½mv² (m: kg, v: m/s), thế năng trọng trường Wt = P·h = 10·m·h (lấy g = 10 m/s², mốc thế năng tại mặt đất), cơ năng W = Wđ + Wt, bảo toàn cơ năng khi bỏ qua lực cản; chuyển hoá động năng ↔ thế năng; có lực cản thì cơ năng giảm thành nhiệt. Đơn vị J. Đáp án số viết dấu phẩy thập phân, kèm đơn vị. moPhong.thamSo dạng {"m":2,"h":10}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. dong_nang: {"m":2,"v":3} → "9". the_nang: {"m":2,"h":5} → "100". co_nang: {"m","h","v"} → Wt + Wđ. van_toc_cham_dat: {"h":5} → "10" (√(20h), làm tròn 2 chữ số). do_cao: {"m":2,"Wt":100} → "5". giaTri là số (dùng dấu chấm thập phân), lựa chọn đúng chứa đúng số đó.',
    loaiKiemChung: ['dong_nang', 'the_nang', 'co_nang', 'van_toc_cham_dat', 'do_cao'],
    veHoc, moPhongTheo(ts) { datLai(Math.min(5, Math.max(0.5, +ts.m || 2)), Math.min(20, Math.max(1, Math.round(+ts.h || 10)))); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_co_nang', ten: 'Bậc thầy năng lượng' },
    kiemThu() { return [{ ten: 'Wđ(2 kg, 3 m/s) = 9 J; Wt(2 kg, 5 m) = 100 J', dat: dongNang(2, 3) === 9 && theNang(2, 5) === 100 }, { ten: 'v chạm đất từ 5 m = 10 m/s', dat: Math.abs(vanTocCham(5) - 10) < 1e-9 }]; }
  });
})();
