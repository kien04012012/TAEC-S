/* =========================================================
   VẬT LÝ 2: CÔNG VÀ CÔNG SUẤT
   A = F·s (J);  nâng vật: F = P = 10·m;  P = A / t (W)
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'ly-cong-cong-suat';

  const congNang = (m, h) => 10 * m * h;
  const congSuat = (A, t) => A / t;

  /* ---------- Phần Học ---------- */
  const tt = { A: { m: 50, h: 10, t: 20 }, B: { m: 100, h: 5, t: 10 }, tien: 0, chay: null };
  let K = null, API = null;
  const tinh = (x) => { const A = congNang(x.m, x.h); return { A, P: congSuat(A, x.t) }; };

  function veHoc(khung, api) {
    K = khung; API = api;
    const nhom = (k, ten, mau) => `<div style="border-left:5px solid ${mau};padding-left:10px"><b>${ten}</b>
      ${T.thanhTruot('l2-' + k + 'm', 'Khối lượng vật', 10, 200, 10, tt[k].m, 'kg')}${T.thanhTruot('l2-' + k + 'h', 'Độ cao nâng', 1, 20, 1, tt[k].h, 'm')}${T.thanhTruot('l2-' + k + 't', 'Thời gian nâng', 2, 60, 1, tt[k].t, 's')}</div>`;
    khung.innerHTML = `
      <div class="the"><h2>1. Công và công suất</h2>
        <p><b>Công cơ học</b> có khi lực tác dụng làm vật dịch chuyển: <b>A = F·s</b> (F: N, s: m, A: J). Nâng vật lên đều: F = P = 10·m nên A = 10·m·h.</p>
        <p><b>Công suất</b> cho biết làm việc nhanh hay chậm: <b>P = A / t</b> (W). 1 kW = 1 000 W. Máy có công suất lớn hơn thực hiện cùng một công trong thời gian ngắn hơn.</p>
        <h3>Khi nào có công cơ học?</h3><div class="hang-nut" id="l2-tinh-huong">${[['Người lực sĩ giữ quả tạ đứng yên trên cao', false, 'Có lực nhưng quả tạ không dịch chuyển → không có công.'], ['Con ngựa kéo xe đi trên đường', true, 'Lực kéo làm xe dịch chuyển → có công.'], ['Quả táo rơi từ cành xuống', true, 'Trọng lực làm quả táo dịch chuyển → trọng lực sinh công.'], ['Học sinh ngồi học bài', false, 'Không có lực làm vật dịch chuyển theo nghĩa cơ học → không có công cơ học.']].map(([a, b, c], i) => `<button class="nut phu nho" data-th="${i}" data-co="${b}" data-gt="${c}">${a}</button>`).join('')}</div><div class="giai-thich" id="l2-th-gt">Bấm từng tình huống.</div></div>
      <div class="the khung-mo-phong"><h2>2. Thi đua hai máy nâng</h2>
        <div class="hai-cot-deu">${nhom('A', 'Máy A', '#1565c0')}${nhom('B', 'Máy B', '#ef6c00')}</div>
        <div class="dieu-khien"><button class="nut" id="l2-chay">▶ Cho hai máy cùng nâng</button></div>
        <svg class="mo-phong" id="l2-svg" viewBox="0 0 820 260" role="img" aria-label="Hai máy nâng vật"></svg>
        <div id="l2-so"></div><p class="nhan-xet" id="l2-nx"></p></div>`;
    khung.querySelectorAll('[data-th]').forEach((b) => (b.onclick = () => (khung.querySelector('#l2-th-gt').innerHTML = `<b>${b.dataset.co === 'true' ? '✓ Có công' : '✗ Không có công'}:</b> ${b.dataset.gt}`)));
    ['A', 'B'].forEach((k) => ['m', 'h', 't'].forEach((x) => T.ganTruot(khung, 'l2-' + k + x, (v) => { tt[k][x] = v; tt.tien = 0; ve(); })));
    khung.querySelector('#l2-chay').onclick = chay;
    ve();
  }
  function chay() {
    clearInterval(tt.chay); tt.tien = 0;
    const tMax = Math.max(tt.A.t, tt.B.t);
    tt.chay = setInterval(() => { tt.tien += tMax / 60; if (tt.tien >= tMax) { tt.tien = tMax; clearInterval(tt.chay); API.ghiHoatDongHoc('so_sanh_may', `A: ${T.soVN(tinh(tt.A).P)} W, B: ${T.soVN(tinh(tt.B).P)} W`); } ve(); }, 50);
  }
  function ve() {
    if (!K) return;
    const a = tinh(tt.A), b = tinh(tt.B);
    const veMay = (x0, k, mau) => {
      const x = tt[k], tiLe = Math.min(1, tt.tien / x.t), y = 230 - (x.h / 20) * 190 * tiLe, c = 18 + x.m / 12;
      return `<rect x="${x0}" y="20" width="12" height="210" fill="#90a4ae"/><rect x="${x0}" y="20" width="160" height="10" fill="#90a4ae"/><line x1="${x0 + 120}" y1="30" x2="${x0 + 120}" y2="${y - c}" stroke="#455a64" stroke-width="2"/>
        <rect x="${x0 + 120 - c / 2}" y="${y - c}" width="${c}" height="${c}" fill="${mau}" rx="3"/><text x="${x0 + 120}" y="${y - c / 2 + 4}" text-anchor="middle" font-size="10" fill="#fff">${x.m}kg</text>
        <line x1="${x0 + 175}" y1="230" x2="${x0 + 175}" y2="${230 - (x.h / 20) * 190}" stroke="${mau}" stroke-dasharray="4 3"/><text x="${x0 + 180}" y="${230 - (x.h / 20) * 190 + 4}" font-size="11" fill="${mau}">${x.h} m</text>
        <text x="${x0 + 80}" y="252" text-anchor="middle" font-size="12" font-weight="700" fill="${mau}">Máy ${k}: ${tiLe >= 1 ? 'xong sau ' + x.t + ' s' : T.soVN(Math.min(tt.tien, x.t), 1) + ' s'}</text>`;
    };
    K.querySelector('#l2-svg').innerHTML = `<rect x="0" y="230" width="820" height="30" fill="#e0e0e0"/>` + veMay(80, 'A', '#1565c0') + veMay(480, 'B', '#ef6c00');
    K.querySelector('#l2-so').innerHTML = T.bangSo([['Công máy A', T.soVN(a.A) + ' J'], ['Công suất A', T.soVN(a.P) + ' W'], ['Công máy B', T.soVN(b.A) + ' J'], ['Công suất B', T.soVN(b.P) + ' W']]);
    const ss = Math.abs(a.P - b.P) < 1e-9 ? 'Hai máy có công suất bằng nhau.' : `Máy <b>${a.P > b.P ? 'A' : 'B'}</b> có công suất lớn hơn (làm việc nhanh hơn), gấp ${T.soVN(Math.max(a.P, b.P) / Math.min(a.P, b.P))} lần.`;
    K.querySelector('#l2-nx').innerHTML = ss + (Math.abs(a.A - b.A) < 1e-9 ? ' Hai máy thực hiện cùng một công.' : ` Máy ${a.A > b.A ? 'A' : 'B'} thực hiện công lớn hơn.`) + ' Chú ý: công lớn hơn chưa chắc công suất lớn hơn – còn phụ thuộc thời gian.';
  }

  /* ---------- Kiểm chứng ---------- */
  function kiemChung(cau, d) {
    const n = (k) => +d[k];
    switch (cau.kiemChung.loai) {
      case 'cong': return T.kiemSo(cau, n('F') * n('s'), 'J');
      case 'cong_nang': return T.kiemSo(cau, congNang(n('m'), n('h')), 'J');
      case 'cong_suat': return T.kiemSo(cau, congSuat(n('A'), n('t')), 'W');
      case 'cong_suat_Fst': return T.kiemSo(cau, (n('F') * n('s')) / n('t'), 'W');
      case 'thoi_gian': return T.kiemSo(cau, n('A') / n('P'), 's');
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- Bộ sinh câu hỏi ---------- */
  const MP = { moTa: 'So sánh hai máy nâng', thamSo: {} };
  const cauSo = (o) => T.cauSo(Object.assign({ chuDe: ID, moPhong: MP }, o));
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'tinh_cong': {
        if (mucDo === 1) { const F = T.chon([20, 50, 100, 250]), s = T.chon([2, 4, 5, 10]), e = F * s; return cauSo({ kyNang, mucDo, noiDung: `Một lực kéo ${F} N làm xe dịch chuyển ${s} m theo hướng của lực. Công của lực kéo là:`, e, donVi: 'J', nhieu: [[F / s, 'NHAN_THAY_CHIA'], [F + s, 'NHAN_THAY_CHIA'], [e * 10, 'DUNG_KHOI_LUONG_THAY_LUC'], [e / 10, 'DUNG_KHOI_LUONG_THAY_LUC']], goiY: 'A = F·s.', giaiThich: `A = ${F} × ${s} = ${e} J.`, kiemChung: { loai: 'cong', duLieu: { F, s } } }); }
        const m = T.chon([20, 40, 50, 75]), h = T.chon([2, 3, 6, 8]), e = congNang(m, h);
        return cauSo({ kyNang, mucDo, noiDung: mucDo === 2 ? `Một người nâng đều thùng hàng ${m} kg lên cao ${h} m. Công người đó thực hiện là:` : `Cần cẩu nâng đều kiện hàng ${m * 20} kg lên cao ${h} m. Công của cần cẩu là bao nhiêu kJ?`, e: mucDo === 2 ? e : congNang(m * 20, h) / 1000, donVi: mucDo === 2 ? 'J' : 'kJ', nhieu: mucDo === 2 ? [[m * h, 'DUNG_KHOI_LUONG_THAY_LUC'], [e / h, 'NHAN_THAY_CHIA'], [e * 10, 'DUNG_KHOI_LUONG_THAY_LUC']] : [[congNang(m * 20, h), 'DOI_DON_VI_SAI'], [(m * 20 * h) / 1000, 'DUNG_KHOI_LUONG_THAY_LUC'], [congNang(m * 20, h) / 100, 'DOI_DON_VI_SAI']], goiY: 'Lực nâng đều bằng trọng lượng P = 10·m.', giaiThich: 'A = P·h = 10·m·h.', kiemChung: mucDo === 2 ? { loai: 'cong_nang', duLieu: { m, h } } : null });
      }
      case 'tinh_cong_suat': {
        if (mucDo === 1) { const A = T.chon([600, 1200, 3000, 4500]), t = T.chon([10, 20, 30, 60]), e = A / t; return cauSo({ kyNang, mucDo, noiDung: `Một máy thực hiện công ${A} J trong ${t} giây. Công suất của máy là:`, e, donVi: 'W', nhieu: [[A * t, 'QUEN_CHIA_T'], [t / A, 'QUEN_CHIA_T'], [A, 'NHAM_CONG_CONG_SUAT'], [A / t / 10, 'DOI_DON_VI_SAI']], goiY: 'P = A / t.', giaiThich: `P = ${A} / ${t} = ${T.soVN(e)} W.`, kiemChung: { loai: 'cong_suat', duLieu: { A, t } } }); }
        if (mucDo === 2) { const m = T.chon([50, 60, 80]), h = T.chon([3, 6, 9]), t = T.chon([10, 15, 30]), A = congNang(m, h), e = A / t; return cauSo({ kyNang, mucDo, noiDung: `Một học sinh nặng ${m} kg leo cầu thang lên cao ${h} m hết ${t} giây. Công suất của bạn ấy là:`, e, donVi: 'W', nhieu: [[(m * h) / t, 'DUNG_KHOI_LUONG_THAY_LUC'], [A, 'NHAM_CONG_CONG_SUAT'], [A * t, 'QUEN_CHIA_T'], [e * 2, 'QUEN_CHIA_T']], goiY: 'Tính công A = 10·m·h trước, rồi P = A/t.', giaiThich: `A = ${A} J; P = ${A}/${t} = ${T.soVN(e)} W.`, kiemChung: { loai: 'cong_suat', duLieu: { A, t } } }); }
        const P = T.chon([500, 750, 1000, 1500]), A = P * T.chon([12, 20, 40]), e = A / P;
        return cauSo({ kyNang, mucDo, noiDung: `Một máy bơm có công suất ${P} W. Để thực hiện công ${A / 1000} kJ, máy cần chạy trong bao lâu?`, e, donVi: 's', nhieu: [[A / 1000 / P, 'DOI_DON_VI_SAI'], [A * P, 'QUEN_CHIA_T'], [P / A, 'QUEN_CHIA_T'], [e * 60, 'DOI_DON_VI_SAI']], goiY: 't = A / P; đổi kJ ra J.', giaiThich: `t = ${A} / ${P} = ${T.soVN(e)} s.`, kiemChung: { loai: 'thoi_gian', duLieu: { A, P } } });
      }
      case 'so_sanh': {
        const A1 = T.chon([1200, 1800, 2400]), t1 = T.chon([10, 20]), A2 = A1 * T.chon([2, 3]), t2 = t1 * T.chon([4, 6]);
        const P1 = A1 / t1, P2 = A2 / t2, nhanh = P1 > P2 ? 'Người thứ nhất' : P2 > P1 ? 'Người thứ hai' : 'Hai người như nhau';
        return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Người thứ nhất thực hiện công ${A1} J trong ${t1} s. Người thứ hai thực hiện công ${A2} J trong ${t2} s. Ai làm việc khoẻ hơn (công suất lớn hơn)?`, dung: nhanh, sai: [['Người thứ nhất', 'NHAM_CONG_CONG_SUAT'], ['Người thứ hai', 'NHAM_CONG_CONG_SUAT'], ['Hai người như nhau', 'QUEN_CHIA_T'], ['Không so sánh được', 'QUEN_CHIA_T']], goiY: 'So sánh P = A/t của mỗi người.', giaiThich: `P1 = ${T.soVN(P1)} W, P2 = ${T.soVN(P2)} W.`, moPhong: MP });
      }
    }
    return null;
  }

  const NH = T.nganHangKhaiNiem(ID, 'l2-', [
    ['khai_niem_cong', 1, 'Trường hợp nào sau đây có công cơ học?', 'Người công nhân đẩy xe goòng chuyển động', [['Lực sĩ giữ quả tạ đứng yên trên cao', 'KHONG_CO_CONG'], ['Học sinh ngồi đọc sách', 'KHONG_CO_CONG'], ['Cái bàn đứng yên trên sàn', 'KHONG_CO_CONG']], 'Cần có lực và vật dịch chuyển.', 'Xe goòng dịch chuyển dưới tác dụng của lực đẩy → có công.'],
    ['khai_niem_cong', 2, 'Một người xách túi đi đều trên đường nằm ngang. Lực nâng túi của tay có sinh công không?', 'Không, vì lực nâng thẳng đứng vuông góc với phương dịch chuyển nằm ngang', [['Có, vì túi dịch chuyển', 'KHONG_CO_CONG'], ['Có, vì người mỏi tay', 'KHONG_CO_CONG'], ['Có, công bằng trọng lượng túi', 'DUNG_KHOI_LUONG_THAY_LUC']], 'Lực vuông góc với hướng dịch chuyển.', 'Lực vuông góc với phương dịch chuyển thì không sinh công.'],
    ['khai_niem_cong', 3, 'Đơn vị của công cơ học là:', 'Jun (J), 1 J = 1 N·m', [['Oát (W)', 'NHAM_CONG_CONG_SUAT'], ['Niutơn (N)', 'DUNG_KHOI_LUONG_THAY_LUC'], ['Kilôgam (kg)', 'DUNG_KHOI_LUONG_THAY_LUC']], 'A = F·s, đơn vị N·m.', 'Công đo bằng J; W là đơn vị công suất.'],
    ['don_vi', 1, '1 kW bằng bao nhiêu W?', '1 000 W', [['100 W', 'DOI_DON_VI_SAI'], ['10 W', 'DOI_DON_VI_SAI'], ['1 000 000 W', 'DOI_DON_VI_SAI']], 'kilo = nghìn.', '1 kW = 1 000 W.'],
    ['don_vi', 2, 'Trên một máy khoan ghi 750 W. Con số này cho biết:', 'Máy thực hiện được công 750 J trong mỗi giây', [['Máy thực hiện công 750 J tổng cộng', 'NHAM_CONG_CONG_SUAT'], ['Máy nặng 750 N', 'DUNG_KHOI_LUONG_THAY_LUC'], ['Máy chạy được 750 giây', 'QUEN_CHIA_T']], 'W = J/s.', 'Công suất 750 W = 750 J mỗi giây.'],
    ['don_vi', 3, 'Một động cơ có công suất 2 kW chạy trong 3 phút thực hiện công bao nhiêu?', '360 000 J', [['6 J', 'DOI_DON_VI_SAI'], ['6 000 J', 'DOI_DON_VI_SAI'], ['360 J', 'DOI_DON_VI_SAI']], 'Đổi 2 kW = 2 000 W, 3 phút = 180 s.', 'A = P·t = 2 000 × 180 = 360 000 J.'],
    ['thuc_te', 1, 'Vì sao người ta dùng cần cẩu thay cho nhiều người khiêng vác?', 'Vì cần cẩu có công suất lớn, thực hiện cùng một công trong thời gian ngắn hơn', [['Vì cần cẩu không cần thực hiện công', 'KHONG_CO_CONG'], ['Vì cần cẩu làm giảm khối lượng hàng', 'DUNG_KHOI_LUONG_THAY_LUC'], ['Vì cần cẩu có công nhỏ hơn', 'NHAM_CONG_CONG_SUAT']], 'Công suất nói lên điều gì?', 'Công suất lớn → làm nhanh hơn.'],
    ['thuc_te', 2, 'Hai bạn cùng leo lên tầng 3. Bạn An nặng hơn và leo mất cùng thời gian với bạn Bình. Kết luận đúng là:', 'An thực hiện công lớn hơn và có công suất lớn hơn', [['Hai bạn có công suất bằng nhau', 'DUNG_KHOI_LUONG_THAY_LUC'], ['Bình có công suất lớn hơn', 'NHAM_CONG_CONG_SUAT'], ['Không ai thực hiện công', 'KHONG_CO_CONG']], 'A = 10·m·h, cùng h và t.', 'An nặng hơn → A lớn hơn; cùng t → P lớn hơn.'],
    ['thuc_te', 3, 'Muốn tăng công suất khi leo cầu thang (cùng một người, cùng độ cao), cần:', 'Leo nhanh hơn để giảm thời gian', [['Leo chậm hơn', 'QUEN_CHIA_T'], ['Mang thêm vật nặng nhưng leo chậm gấp đôi', 'QUEN_CHIA_T'], ['Không thể thay đổi công suất', 'NHAM_CONG_CONG_SUAT']], 'P = A/t.', 'Cùng công A, t nhỏ hơn thì P lớn hơn.'],
    ['so_sanh', 1, 'Máy nào làm việc nhanh hơn?', 'Máy có công suất lớn hơn', [['Máy có khối lượng lớn hơn', 'DUNG_KHOI_LUONG_THAY_LUC'], ['Máy thực hiện công lớn hơn bất kể thời gian', 'NHAM_CONG_CONG_SUAT'], ['Máy chạy lâu hơn', 'QUEN_CHIA_T']], 'Định nghĩa công suất.', 'Công suất cho biết khả năng thực hiện công nhanh hay chậm.']
  ], MP);

  const datMay = (k, m, h, t) => { tt[k] = { m, h, t }; if (K) { T.datTruot(K, 'l2-' + k + 'm', m); T.datTruot(K, 'l2-' + k + 'h', h); T.datTruot(K, 'l2-' + k + 't', t); } };
  const batDauChung = () => { clearInterval(tt.chay); tt.tien = 0; datMay('A', 50, 10, 20); datMay('B', 100, 5, 10); ve(); };
  const THU_THACH = [
    { ma: 'l2-tt1', kyNang: 'tinh_cong_suat', mucDo: 2, de: 'Chỉnh máy A để thực hiện công 6 000 J trong 20 giây.', goiY: 'A = 10·m·h = 6 000 → m·h = 600.', giaiThich: 'Ví dụ m = 60 kg, h = 10 m, t = 20 s → P = 300 W.',
      batDau: batDauChung,
      kiemTra() { const a = tinh(tt.A); return a.A === 6000 && tt.A.t === 20 ? { dat: true, phanHoi: 'Công suất máy A = 300 W.' } : { dat: false, phanHoi: `Máy A: A = ${a.A} J, t = ${tt.A.t} s.` }; },
      giaiMau() { datMay('A', 60, 10, 20); ve(); } },
    { ma: 'l2-tt2', kyNang: 'so_sanh', mucDo: 2, de: 'Chỉnh máy B (không đổi máy A) để hai máy có công suất bằng nhau nhưng thực hiện công KHÁC nhau.', goiY: 'P = A/t. Nếu B làm công gấp đôi thì thời gian cũng phải gấp đôi.', giaiThich: 'Công suất bằng nhau khi tỉ số A/t bằng nhau.',
      batDau: batDauChung,
      kiemTra() { const a = tinh(tt.A), b = tinh(tt.B); if (Math.abs(a.A - b.A) < 1e-9) return { dat: false, phanHoi: 'Hai máy đang thực hiện cùng một công.' }; return Math.abs(a.P - b.P) < 1e-9 ? { dat: true, phanHoi: `Cùng ${T.soVN(a.P)} W.` } : { dat: false, phanHoi: `P(A) = ${T.soVN(a.P)} W, P(B) = ${T.soVN(b.P)} W.` }; },
      giaiMau() { datMay('B', 100, 10, 40); ve(); } },
    { ma: 'l2-tt3', kyNang: 'tinh_cong', mucDo: 1, de: 'Chỉnh máy B để thực hiện công lớn hơn máy A nhưng có công suất nhỏ hơn máy A.', goiY: 'Tăng công nhưng tăng thời gian nhiều hơn.', giaiThich: 'Công lớn chưa chắc công suất lớn – còn phụ thuộc thời gian.',
      batDau: batDauChung,
      kiemTra() { const a = tinh(tt.A), b = tinh(tt.B); return b.A > a.A && b.P < a.P ? { dat: true, phanHoi: `B: ${b.A} J nhưng chỉ ${T.soVN(b.P)} W.` } : { dat: false, phanHoi: `A: ${a.A} J, ${T.soVN(a.P)} W; B: ${b.A} J, ${T.soVN(b.P)} W.` }; },
      giaiMau() { datMay('B', 100, 10, 60); ve(); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'khai_niem_cong', ten: 'Khi nào có công', moTa: 'Điều kiện có công cơ học, đơn vị' },
      { ma: 'tinh_cong', ten: 'Tính công', moTa: 'A = F·s; nâng vật A = 10·m·h' },
      { ma: 'tinh_cong_suat', ten: 'Tính công suất', moTa: 'P = A/t, tính t từ A và P' },
      { ma: 'don_vi', ten: 'Đơn vị', moTa: 'J, W, kW, kJ; ý nghĩa số ghi công suất' },
      { ma: 'so_sanh', ten: 'So sánh công suất', moTa: 'Ai làm việc khoẻ hơn' },
      { ma: 'thuc_te', ten: 'Vận dụng thực tế', moTa: 'Máy móc, leo cầu thang' }
    ],
    maLoi: [
      { ma: 'NHAN_THAY_CHIA', ten: 'Nhầm nhân/chia', giaiThich: 'A = F × s (nhân), P = A ÷ t (chia).', moPhongGoiY: { moTa: 'So sánh hai máy', thamSo: {} } },
      { ma: 'QUEN_CHIA_T', ten: 'Quên chia cho thời gian', giaiThich: 'Công suất là công trong 1 giây: P = A/t.', moPhongGoiY: { moTa: 'Đổi thời gian nâng của máy', thamSo: {} } },
      { ma: 'NHAM_CONG_CONG_SUAT', ten: 'Nhầm công với công suất', giaiThich: 'Công (J) là lượng việc; công suất (W) là tốc độ làm việc.', moPhongGoiY: { moTa: 'Máy làm công lớn nhưng chậm', thamSo: {} } },
      { ma: 'DOI_DON_VI_SAI', ten: 'Đổi đơn vị sai', giaiThich: '1 kW = 1 000 W; 1 kJ = 1 000 J; 1 phút = 60 s.', moPhongGoiY: { moTa: 'Xem công và công suất', thamSo: {} } },
      { ma: 'KHONG_CO_CONG', ten: 'Hiểu sai điều kiện có công', giaiThich: 'Chỉ có công khi lực làm vật dịch chuyển (theo phương của lực).', moPhongGoiY: { moTa: 'Xem các tình huống có công', thamSo: {} } },
      { ma: 'DUNG_KHOI_LUONG_THAY_LUC', ten: 'Dùng khối lượng thay cho lực', giaiThich: 'Nâng vật: F = P = 10·m (N), không phải m.', moPhongGoiY: { moTa: 'Đổi khối lượng vật', thamSo: {} } }
    ],
    phamViKienThuc: 'Công cơ học A = F·s (J), có công khi lực làm vật dịch chuyển; nâng vật đều: A = P·h = 10·m·h. Công suất P = A/t (W), 1 kW = 1 000 W. So sánh công suất, ý nghĩa số ghi công suất. Đáp án số dùng dấu phẩy thập phân, kèm đơn vị. moPhong.thamSo dạng {}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. cong: {"F":50,"s":4} → "200". cong_nang: {"m":50,"h":2} → "1000". cong_suat: {"A":1200,"t":20} → "60". cong_suat_Fst: {"F","s","t"} → F·s/t. thoi_gian: {"A":6000,"P":500} → "12". giaTri là số (đơn vị chuẩn J, W, s).',
    loaiKiemChung: ['cong', 'cong_nang', 'cong_suat', 'cong_suat_Fst', 'thoi_gian'],
    veHoc, moPhongTheo() { if (K) ve(); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_cong_suat', ten: 'Kĩ sư máy nâng' },
    kiemThu() { return [{ ten: 'Nâng 50 kg lên 10 m: A = 5000 J; trong 20 s: P = 250 W', dat: congNang(50, 10) === 5000 && congSuat(5000, 20) === 250 }]; }
  });
})();
