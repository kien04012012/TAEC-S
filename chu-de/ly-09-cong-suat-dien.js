/* =========================================================
   VẬT LÝ 9: NĂNG LƯỢNG VÀ CÔNG SUẤT ĐIỆN
   P = U·I (W);  A = P·t (J hoặc kWh);  1 kWh = 3 600 000 J
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'ly-cong-suat-dien';
  const GIA = 2500; // đơn giá giả định (đồng/kWh) để tính nhanh
  const TB = [
    { ma: 'soi_dot', ten: 'Bóng đèn sợi đốt', P: 60 }, { ma: 'led', ten: 'Bóng đèn LED', P: 10 }, { ma: 'quat', ten: 'Quạt điện', P: 50 },
    { ma: 'tivi', ten: 'Tivi', P: 100 }, { ma: 'tu_lanh', ten: 'Tủ lạnh', P: 120 }, { ma: 'noi_com', ten: 'Nồi cơm điện', P: 500 },
    { ma: 'ban_la', ten: 'Bàn là', P: 1000 }, { ma: 'dieu_hoa', ten: 'Điều hoà', P: 1000 }
  ];
  const MAC_DINH = { soi_dot: 5, led: 0, quat: 8, tivi: 4, tu_lanh: 24, noi_com: 1, ban_la: 1, dieu_hoa: 6 };
  const kwhNgay = (gio) => TB.reduce((t, x) => t + (x.P * (gio[x.ma] || 0)) / 1000, 0);

  const tt = { gio: Object.assign({}, MAC_DINH) };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Công suất điện và điện năng</h2>
        <p><b>Công suất điện</b> P = U·I (W). Số ghi trên thiết bị, ví dụ <b>220 V – 1 000 W</b>: khi dùng đúng 220 V thì thiết bị tiêu thụ công suất 1 000 W (công suất định mức).</p>
        <p><b>Năng lượng điện (điện năng) tiêu thụ</b> A = P·t. Nếu P tính bằng kW, t bằng giờ thì A tính bằng <b>kWh</b> (số điện): 1 kWh = 1 000 W × 3 600 s = 3 600 000 J. Công tơ điện đếm số kWh gia đình tiêu thụ.</p></div>
      <div class="the khung-mo-phong"><h2>2. Hoá đơn tiền điện của gia đình em</h2>
        <p class="goi-y">Chỉnh số giờ dùng mỗi ngày của từng thiết bị (0 giờ = không dùng). Đơn giá giả định ${T.soVN(GIA, 0)} đồng/kWh, tháng 30 ngày.</p>
        <div id="l9-ds">${TB.map((x) => T.thanhTruot('l9-' + x.ma, `${x.ten} (${x.P} W)`, 0, 24, 0.5, tt.gio[x.ma], 'giờ')).join('')}</div>
        <svg class="mo-phong" id="l9-svg" viewBox="0 0 820 220" role="img" aria-label="Điện năng tiêu thụ của từng thiết bị"></svg>
        <div id="l9-so"></div><p class="nhan-xet" id="l9-nx"></p></div>`;
    TB.forEach((x) => T.ganTruot(khung, 'l9-' + x.ma, (v) => { tt.gio[x.ma] = v; ve(); }));
    ve();
  }
  function ve() {
    if (!K) return;
    const ngay = kwhNgay(tt.gio), thang = ngay * 30, tien = thang * GIA;
    const ds = TB.map((x) => ({ ten: x.ten, kwh: (x.P * tt.gio[x.ma]) / 1000 })), max = Math.max(1, ...ds.map((x) => x.kwh));
    K.querySelector('#l9-svg').innerHTML = ds.map((x, i) => { const y = 10 + i * 26, w = (x.kwh / max) * 540; return `<text x="170" y="${y + 15}" text-anchor="end" font-size="12">${x.ten}</text><rect x="180" y="${y + 3}" width="${Math.max(2, w)}" height="16" rx="4" fill="${x.kwh / ngay > 0.25 ? '#e53935' : '#f9a825'}"/><text x="${186 + w}" y="${y + 15}" font-size="11">${T.soVN(x.kwh, 2)} kWh/ngày</text>`; }).join('');
    K.querySelector('#l9-so').innerHTML = T.bangSo([['Mỗi ngày', T.soVN(ngay, 2) + ' kWh'], ['Mỗi tháng', T.soVN(thang, 1) + ' kWh'], ['Tiền điện / tháng', Math.round(tien).toLocaleString('vi-VN') + ' đ'], ['Bằng', T.soVN(ngay * 3.6, 2) + ' triệu J/ngày']]);
    const lon = ds.slice().sort((a, b) => b.kwh - a.kwh)[0];
    K.querySelector('#l9-nx').innerHTML = `Thiết bị tốn điện nhất: <b>${lon.ten}</b> (${T.soVN(lon.kwh, 2)} kWh/ngày). Thiết bị công suất lớn (bàn là, điều hoà, nồi cơm) dù dùng ít giờ vẫn tốn nhiều điện. Mẹo tiết kiệm: thay đèn sợi đốt bằng đèn LED, tắt thiết bị khi không dùng, đặt điều hoà 26 – 28 °C.`;
  }

  function kiemChung(cau, d) {
    const n = (k) => +d[k];
    switch (cau.kiemChung.loai) {
      case 'cong_suat': return T.kiemSo(cau, n('U') * n('I'), 'W');
      case 'cuong_do_tu_P': return T.kiemSo(cau, n('P') / n('U'), 'A');
      case 'dien_nang_kwh': return T.kiemSo(cau, (n('P') * n('t')) / 1000, 'kWh');
      case 'dien_nang_J': return T.kiemSo(cau, n('P') * n('t_s'), 'J');
      case 'tien_dien': return T.kiemSo(cau, n('kWh') * n('gia'), 'đồng');
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }
  const MP = { moTa: 'Thử tính tiền điện gia đình', thamSo: {} };
  const cauSo = (o) => T.cauSo(Object.assign({ chuDe: ID, moPhong: MP }, o));
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'tinh_P': {
        if (mucDo === 3) { const P = T.chon([440, 880, 1100, 1320]), e = P / 220; return cauSo({ kyNang, mucDo, noiDung: `Một ấm điện ghi 220 V – ${P} W, dùng đúng hiệu điện thế định mức. Cường độ dòng điện qua ấm là:`, e, donVi: 'A', nhieu: [[P * 220, 'NHAM_P_A'], [220 / P, 'NHAM_P_A'], [P / 22, 'NHAM_DINH_MUC'], [e * 2, 'NHAM_DINH_MUC']], goiY: 'I = P / U.', giaiThich: `I = ${P}/220 = ${T.soVN(e)} A.`, kiemChung: { loai: 'cuong_do_tu_P', duLieu: { P, U: 220 } } }); }
        const U = T.chon([6, 12, 220]), I = T.chon([0.5, 2, 3, 5]), e = U * I;
        return cauSo({ kyNang, mucDo, noiDung: `Một dụng cụ điện hoạt động với hiệu điện thế ${U} V, dòng điện ${T.soVN(I)} A. Công suất của dụng cụ là:`, e, donVi: 'W', nhieu: [[U / I, 'NHAM_P_A'], [I / U, 'NHAM_P_A'], [U + I, 'NHAM_P_A'], [U * I * I, 'NHAM_P_A']], goiY: 'P = U·I.', giaiThich: `P = ${U} × ${T.soVN(I)} = ${T.soVN(e)} W.`, kiemChung: { loai: 'cong_suat', duLieu: { U, I } } });
      }
      case 'tinh_A': {
        if (mucDo === 1) { const P = T.chon([100, 500, 1000, 1500]), t = T.chon([2, 3, 4, 5]), e = (P * t) / 1000; return cauSo({ kyNang, mucDo, noiDung: `Một thiết bị công suất ${P} W hoạt động trong ${t} giờ. Điện năng tiêu thụ là:`, e, donVi: 'kWh', nhieu: [[P * t, 'QUEN_DOI_KWH'], [P / t / 1000, 'NHAN_SAI_THOI_GIAN'], [(P * t * 60) / 1000, 'NHAN_SAI_THOI_GIAN'], [e * 10, 'QUEN_DOI_KWH']], goiY: 'A (kWh) = P (kW) × t (h).', giaiThich: `A = ${P / 1000} kW × ${t} h = ${T.soVN(e)} kWh.`, kiemChung: { loai: 'dien_nang_kwh', duLieu: { P, t } } }); }
        const P = T.chon([100, 500, 1000]), ph = T.chon([10, 30, 45]), e = P * ph * 60;
        return cauSo({ kyNang, mucDo, noiDung: `Một bóng đèn ${P} W bật trong ${ph} phút. Điện năng tiêu thụ tính bằng jun (J) là:`, e, d: 0, donVi: 'J', nhieu: [[P * ph, 'NHAN_SAI_THOI_GIAN'], [(P * ph) / 60, 'NHAN_SAI_THOI_GIAN'], [e / 1000, 'QUEN_DOI_KWH'], [e * 60, 'NHAN_SAI_THOI_GIAN']], goiY: 'Đổi phút ra giây: A = P·t (s).', giaiThich: `A = ${P} × ${ph * 60} = ${e} J.`, kiemChung: { loai: 'dien_nang_J', duLieu: { P, t_s: ph * 60 } } });
      }
      case 'tien_dien': {
        const P = T.chon([1000, 1500, 2000]), h = T.chon([2, 4, 6]), ngay = 30, kwh = (P * h * ngay) / 1000, gia = T.chon([2000, 2500, 3000]), e = kwh * gia;
        return cauSo({ kyNang, mucDo, noiDung: `Một điều hoà ${P} W dùng ${h} giờ mỗi ngày trong ${ngay} ngày. Với đơn giá ${gia} đồng/kWh, tiền điện của điều hoà là:`, e, d: 0, donVi: 'đồng', nhieu: [[(P * h * gia) / 1000, 'NHAN_SAI_THOI_GIAN'], [P * h * ngay * gia, 'QUEN_DOI_KWH'], [kwh, 'NHAM_P_A'], [e / 10, 'QUEN_DOI_KWH']], goiY: 'Tính số kWh cả tháng rồi nhân đơn giá.', giaiThich: `${P / 1000} kW × ${h} h × ${ngay} = ${kwh} kWh; × ${gia} = ${e} đồng.`, kiemChung: { loai: 'tien_dien', duLieu: { kWh: kwh, gia } } });
      }
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'l9-', [
    ['cong_suat_dinh_muc', 1, 'Trên bóng đèn ghi 220 V – 75 W. Số 75 W cho biết:', 'Công suất của đèn khi dùng đúng hiệu điện thế 220 V', [['Điện năng đèn tiêu thụ trong 1 giờ là 75 J', 'NHAM_P_A'], ['Đèn chỉ sáng được 75 giờ', 'NHAM_DINH_MUC'], ['Cường độ dòng điện qua đèn là 75 A', 'NHAM_DINH_MUC']], 'Công suất định mức.', '75 W là công suất định mức khi dùng đúng 220 V.'],
    ['cong_suat_dinh_muc', 2, 'Mắc bóng đèn 220 V – 100 W vào nguồn 110 V thì đèn:', 'Sáng yếu hơn bình thường', [['Sáng bình thường', 'NHAM_DINH_MUC'], ['Sáng mạnh hơn bình thường', 'NHAM_DINH_MUC'], ['Bị cháy ngay', 'NHAM_DINH_MUC']], 'U nhỏ hơn định mức.', 'U nhỏ hơn định mức → công suất nhỏ hơn 100 W → đèn sáng yếu.'],
    ['kwh_doi_don_vi', 1, '1 kWh bằng bao nhiêu jun?', '3 600 000 J', [['1 000 J', 'QUEN_DOI_KWH'], ['3 600 J', 'QUEN_DOI_KWH'], ['60 000 J', 'QUEN_DOI_KWH']], '1 kW × 1 h = 1 000 W × 3 600 s.', '1 kWh = 3,6 triệu J.'],
    ['kwh_doi_don_vi', 2, 'Số đếm trên công tơ điện gia đình cho biết:', 'Điện năng đã tiêu thụ, tính bằng kWh', [['Công suất đang dùng, tính bằng W', 'NHAM_P_A'], ['Hiệu điện thế của mạng điện', 'NHAM_DINH_MUC'], ['Số thiết bị đang bật', 'NHAM_P_A']], 'Mỗi "số điện" là 1 kWh.', 'Công tơ đếm điện năng tiêu thụ (kWh).'],
    ['kwh_doi_don_vi', 3, 'Một thiết bị 2 kW dùng 30 phút tiêu thụ bao nhiêu số điện?', '1 kWh', [['60 kWh', 'NHAN_SAI_THOI_GIAN'], ['2 kWh', 'NHAN_SAI_THOI_GIAN'], ['0,5 kWh', 'NHAN_SAI_THOI_GIAN']], '30 phút = 0,5 h.', 'A = 2 kW × 0,5 h = 1 kWh.'],
    ['tiet_kiem', 1, 'Biện pháp nào giúp tiết kiệm điện năng?', 'Thay đèn sợi đốt bằng đèn LED có cùng độ sáng', [['Bật đèn cả ngày lẫn đêm', 'NHAN_SAI_THOI_GIAN'], ['Mở tủ lạnh thường xuyên', 'NHAN_SAI_THOI_GIAN'], ['Đặt điều hoà ở 16 °C', 'NHAN_SAI_THOI_GIAN']], 'Đèn LED công suất nhỏ hơn nhiều.', 'Đèn LED tiêu thụ ít điện hơn đèn sợi đốt cho cùng độ sáng.'],
    ['tiet_kiem', 2, 'Vì sao bàn là chỉ dùng 1 giờ mỗi ngày nhưng có thể tốn điện hơn quạt dùng 8 giờ?', 'Vì công suất bàn là (1 000 W) lớn hơn nhiều so với quạt (50 W)', [['Vì bàn là dùng ít giờ hơn', 'NHAN_SAI_THOI_GIAN'], ['Vì quạt không tiêu thụ điện', 'NHAM_P_A'], ['Vì bàn là dùng hiệu điện thế cao hơn', 'NHAM_DINH_MUC']], 'A = P·t.', 'Bàn là: 1 kWh; quạt: 0,05 × 8 = 0,4 kWh.'],
    ['tiet_kiem', 3, 'Vì sao nên rút phích cắm các thiết bị khi không dùng (tivi, sạc điện thoại)?', 'Vì ở chế độ chờ thiết bị vẫn tiêu thụ một lượng điện nhỏ, cộng dồn lâu ngày đáng kể', [['Vì thiết bị chờ tiêu thụ nhiều điện hơn khi bật', 'NHAM_P_A'], ['Vì phích cắm sẽ nóng chảy', 'NHAM_DINH_MUC'], ['Không cần thiết vì chế độ chờ không tốn điện', 'NHAM_P_A']], 'A = P·t với t rất lớn.', 'Công suất chờ nhỏ nhưng thời gian dài nên điện năng đáng kể.']
  ], MP);
  const datGio = (g) => { tt.gio = Object.assign({}, g); if (K) { TB.forEach((x) => T.datTruot(K, 'l9-' + x.ma, tt.gio[x.ma])); ve(); } };
  const TAT = Object.fromEntries(TB.map((x) => [x.ma, 0]));
  const THU_THACH = [
    { ma: 'l9-tt1', kyNang: 'tinh_A', mucDo: 2, de: 'Chọn số giờ dùng các thiết bị sao cho cả nhà tiêu thụ đúng 1 kWh mỗi ngày.', goiY: '1 kWh = 1 000 Wh. Ví dụ quạt 50 W dùng 10 giờ là 500 Wh.', giaiThich: 'Tổng P × t của các thiết bị bằng 1 000 Wh.',
      batDau() { datGio(MAC_DINH); },
      kiemTra() { const k = kwhNgay(tt.gio); return Math.abs(k - 1) < 1e-9 ? { dat: true, phanHoi: 'Đúng 1 kWh/ngày.' } : { dat: false, phanHoi: `Đang là ${T.soVN(k, 3)} kWh/ngày.` }; },
      giaiMau() { datGio(Object.assign({}, TAT, { quat: 10, noi_com: 1 })); } },
    { ma: 'l9-tt2', kyNang: 'tien_dien', mucDo: 3, de: 'Giữ tủ lạnh chạy 24 giờ, điều hoà ít nhất 4 giờ mỗi ngày, nhưng tiền điện cả tháng không vượt quá 600 000 đồng.', goiY: 'Giảm giờ dùng của bàn là, nồi cơm, đèn sợi đốt…', giaiThich: 'Tủ lạnh + điều hoà 4 h ≈ 6,88 kWh/ngày ≈ 516 000 đồng/tháng; các thiết bị khác phải dùng tiết kiệm.',
      batDau() { datGio(MAC_DINH); },
      kiemTra() { const tien = kwhNgay(tt.gio) * 30 * GIA; if (tt.gio.tu_lanh < 24 || tt.gio.dieu_hoa < 4) return { dat: false, phanHoi: 'Tủ lạnh phải chạy 24 giờ, điều hoà ít nhất 4 giờ.' }; return tien <= 600000 ? { dat: true, phanHoi: `Tiền điện ${Math.round(tien).toLocaleString('vi-VN')} đồng.` } : { dat: false, phanHoi: `Tiền điện đang là ${Math.round(tien).toLocaleString('vi-VN')} đồng.` }; },
      giaiMau() { datGio(Object.assign({}, TAT, { tu_lanh: 24, dieu_hoa: 4, led: 5 })); } },
    { ma: 'l9-tt3', kyNang: 'tiet_kiem', mucDo: 1, de: 'Thay đèn sợi đốt bằng đèn LED: tắt đèn sợi đốt và bật đèn LED ít nhất 5 giờ mỗi ngày. Quan sát tiền điện giảm bao nhiêu.', goiY: 'Kéo giờ dùng đèn sợi đốt về 0, đèn LED lên 5.', giaiThich: 'Mỗi ngày 5 giờ: sợi đốt 0,3 kWh, LED chỉ 0,05 kWh.',
      batDau() { datGio(MAC_DINH); },
      kiemTra() { return tt.gio.soi_dot === 0 && tt.gio.led >= 5 ? { dat: true, phanHoi: 'Tiết kiệm khoảng 0,25 kWh/ngày.' } : { dat: false, phanHoi: 'Chưa thay đèn sợi đốt bằng đèn LED.' }; },
      giaiMau() { datGio(Object.assign({}, MAC_DINH, { soi_dot: 0, led: 5 })); } }
  ];
  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'cong_suat_dinh_muc', ten: 'Công suất định mức', moTa: 'Ý nghĩa số ghi trên thiết bị' },
      { ma: 'tinh_P', ten: 'Tính công suất', moTa: 'P = U·I, I = P/U' },
      { ma: 'tinh_A', ten: 'Tính điện năng', moTa: 'A = P·t (J, kWh)' },
      { ma: 'kwh_doi_don_vi', ten: 'kWh và đổi đơn vị', moTa: '1 kWh = 3,6.10⁶ J; công tơ điện' },
      { ma: 'tien_dien', ten: 'Tiền điện', moTa: 'Tính tiền điện theo kWh' },
      { ma: 'tiet_kiem', ten: 'Tiết kiệm điện', moTa: 'Biện pháp sử dụng điện hợp lí' }
    ],
    maLoi: [
      { ma: 'QUEN_DOI_KWH', ten: 'Quên đổi W → kW / J → kWh', giaiThich: 'A (kWh) = P (kW) × t (h); 1 kWh = 3 600 000 J.', moPhongGoiY: { moTa: 'Tính điện năng gia đình', thamSo: {} } },
      { ma: 'NHAM_P_A', ten: 'Nhầm công suất với điện năng', giaiThich: 'Công suất (W) là tốc độ tiêu thụ; điện năng (J, kWh) là lượng đã tiêu thụ.', moPhongGoiY: { moTa: 'So sánh thiết bị', thamSo: {} } },
      { ma: 'NHAM_DINH_MUC', ten: 'Hiểu sai số ghi định mức', giaiThich: 'Số W là công suất khi dùng đúng hiệu điện thế định mức.', moPhongGoiY: { moTa: 'Xem công suất các thiết bị', thamSo: {} } },
      { ma: 'NHAN_SAI_THOI_GIAN', ten: 'Sai đơn vị thời gian', giaiThich: 'J dùng giây; kWh dùng giờ; 30 phút = 0,5 h = 1 800 s.', moPhongGoiY: { moTa: 'Đổi số giờ dùng', thamSo: {} } }
    ],
    phamViKienThuc: 'Công suất điện P = U·I; số ghi định mức (220 V – 1 000 W); điện năng A = P·t (J khi t tính bằng s; kWh khi P tính bằng kW, t bằng h); 1 kWh = 3 600 000 J; công tơ điện; tính tiền điện với một đơn giá cho trước; tiết kiệm điện. moPhong.thamSo dạng {}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. cong_suat: {"U":220,"I":2} → "440". cuong_do_tu_P: {"P":1100,"U":220} → "5". dien_nang_kwh: {"P":1000,"t":3} (P: W, t: giờ) → "3". dien_nang_J: {"P":100,"t_s":600} → "60000". tien_dien: {"kWh":120,"gia":2500} → "300000".',
    loaiKiemChung: ['cong_suat', 'cuong_do_tu_P', 'dien_nang_kwh', 'dien_nang_J', 'tien_dien'],
    veHoc, moPhongTheo() { if (K) ve(); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_tiet_kiem_dien', ten: 'Đại sứ tiết kiệm điện' },
    kiemThu() { return [{ ten: 'Quạt 50 W × 10 h + nồi cơm 500 W × 1 h = 1 kWh', dat: Math.abs(kwhNgay(Object.assign({}, TAT, { quat: 10, noi_com: 1 })) - 1) < 1e-9 }]; }
  });
})();
