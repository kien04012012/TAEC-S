/* =========================================================
   VẬT LÝ 10: CẢM ỨNG ĐIỆN TỪ, DÒNG ĐIỆN XOAY CHIỀU
   Có dòng điện cảm ứng khi số đường sức từ xuyên qua cuộn dây kín biến thiên.
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'ly-cam-ung-dien-tu';
  const CO_DONG = { dua_vao: true, rut_ra: true, dung_yen: false, quay_nam_cham: true, cung_chuyen_dong: false, cuon_day_ho: false };

  const tt = { viTri: 0, soVong: 500, tocDo: 2, doiCuc: false, lech: 0, lechMax: 0, lechMin: 0, hen: null, quay: 1, goc: 0, phat: null, soLanDoi: 0 };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Hiện tượng cảm ứng điện từ</h2>
        <p>Khi <b>số đường sức từ xuyên qua tiết diện của cuộn dây dẫn kín biến thiên</b> (tăng hoặc giảm), trong cuộn dây xuất hiện <b>dòng điện cảm ứng</b>. Ví dụ: đưa nam châm lại gần hoặc ra xa cuộn dây, quay nam châm trước cuộn dây.</p>
        <p>Đưa nam châm vào và kéo ra cho dòng điện cảm ứng <b>ngược chiều nhau</b>. Nam châm đứng yên so với cuộn dây thì <b>không có</b> dòng điện cảm ứng.</p>
        <p><b>Dòng điện xoay chiều</b> là dòng điện luân phiên đổi chiều, tạo ra bởi <b>máy phát điện xoay chiều</b> (nam châm quay trước cuộn dây hoặc cuộn dây quay trong từ trường). Dòng điện xoay chiều có tác dụng nhiệt, phát sáng, từ, sinh lí… Điện lưới ở Việt Nam là dòng điện xoay chiều 220 V – 50 Hz.</p></div>
      <div class="the khung-mo-phong"><h2>2. Nam châm và cuộn dây</h2>
        ${T.thanhTruot('l10-v', 'Số vòng dây', 100, 1000, 100, tt.soVong, 'vòng')}${T.thanhTruot('l10-t', 'Tốc độ di chuyển', 1, 5, 1, tt.tocDo, '')}
        <div class="hang-nut"><button class="nut" id="l10-vao">➡ Đưa nam châm vào</button><button class="nut" id="l10-ra">⬅ Kéo nam châm ra</button><button class="nut phu" id="l10-cuc">🔄 Đổi cực nam châm</button></div>
        <svg class="mo-phong" id="l10-svg" viewBox="0 0 820 250" role="img" aria-label="Nam châm, cuộn dây và điện kế"></svg><p class="nhan-xet" id="l10-nx"></p></div>
      <div class="the khung-mo-phong" id="l10-mp"><h2>3. Máy phát điện xoay chiều</h2>
        ${T.thanhTruot('l10-q', 'Tốc độ quay', 0, 5, 0.5, tt.quay, 'vòng/s')}
        <svg class="mo-phong" id="l10-phat" viewBox="0 0 820 220" role="img" aria-label="Nam châm quay trước cuộn dây và đồ thị dòng điện"></svg><p class="nhan-xet" id="l10-phat-nx"></p></div>`;
    T.ganTruot(khung, 'l10-v', (v) => { tt.soVong = v; ve(); });
    T.ganTruot(khung, 'l10-t', (v) => { tt.tocDo = v; });
    T.ganTruot(khung, 'l10-q', (v) => { tt.quay = v; API.ghiHoatDongHoc('quay_may_phat', v + ' vòng/s'); });
    khung.querySelector('#l10-vao').onclick = () => diChuyen(1);
    khung.querySelector('#l10-ra').onclick = () => diChuyen(-1);
    khung.querySelector('#l10-cuc').onclick = () => { tt.doiCuc = !tt.doiCuc; ve(); };
    ve(); batPhat();
  }
  // Di chuyển nam châm: huong = 1 (vào), -1 (ra). Kim điện kế lệch theo tốc độ, số vòng, chiều.
  function diChuyen(huong) {
    clearInterval(tt.hen);
    if ((huong > 0 && tt.viTri >= 1) || (huong < 0 && tt.viTri <= 0)) { T.thongBao(huong > 0 ? 'Nam châm đã ở trong cuộn dây.' : 'Nam châm đã ở xa cuộn dây.'); return; }
    const buoc = 0.012 * tt.tocDo;
    tt.hen = setInterval(() => {
      tt.viTri = Math.max(0, Math.min(1, tt.viTri + huong * buoc));
      tt.lech = huong * (tt.doiCuc ? -1 : 1) * Math.min(1, (tt.tocDo / 5) * (tt.soVong / 1000));
      tt.lechMax = Math.max(tt.lechMax, tt.lech); tt.lechMin = Math.min(tt.lechMin, tt.lech);
      if (tt.viTri <= 0 || tt.viTri >= 1) { clearInterval(tt.hen); tt.lech = 0; API.ghiHoatDongHoc('nam_cham', huong > 0 ? 'đưa vào' : 'kéo ra'); }
      ve();
    }, 30);
  }
  function ve() {
    if (!K) return;
    const x = 80 + tt.viTri * 300, gocKim = tt.lech * 60;
    let s = `<g>${Array.from({ length: 8 }, (_, i) => `<ellipse cx="${470 + i * 22}" cy="110" rx="12" ry="${40 + tt.soVong / 50}" fill="none" stroke="#b87333" stroke-width="5"/>`).join('')}</g>
      <rect x="${x}" y="95" width="70" height="30" fill="${tt.doiCuc ? '#1e88e5' : '#e53935'}"/><rect x="${x + 70}" y="95" width="70" height="30" fill="${tt.doiCuc ? '#e53935' : '#1e88e5'}"/>
      <text x="${x + 35}" y="115" text-anchor="middle" fill="#fff" font-weight="700">${tt.doiCuc ? 'S' : 'N'}</text><text x="${x + 105}" y="115" text-anchor="middle" fill="#fff" font-weight="700">${tt.doiCuc ? 'N' : 'S'}</text>
      <path d="M470 ${170 + tt.soVong / 50} V215 H620 M624 215 H760 V${170 + tt.soVong / 50}" fill="none" stroke="#455a64" stroke-width="3"/>
      <circle cx="622" cy="215" r="0"/><path d="M570 210 A52 52 0 0 1 674 210" fill="#fff" stroke="#37474f" stroke-width="3"/><text x="622" y="245" text-anchor="middle" font-size="12">điện kế</text>
      <line x1="622" y1="208" x2="${622 + 45 * Math.sin((gocKim * Math.PI) / 180)}" y2="${208 - 45 * Math.cos((gocKim * Math.PI) / 180)}" stroke="#c62828" stroke-width="3"/><circle cx="622" cy="208" r="4" fill="#37474f"/>`;
    K.querySelector('#l10-svg').innerHTML = s;
    K.querySelector('#l10-nx').innerHTML = Math.abs(tt.lech) > 0.01 ? `Số đường sức từ qua cuộn dây đang <b>${tt.lech * (tt.doiCuc ? -1 : 1) > 0 ? 'tăng' : 'giảm'}</b> → có dòng điện cảm ứng, kim lệch ${tt.lech > 0 ? 'sang phải' : 'sang trái'} (${Math.round(Math.abs(tt.lech) * 100)}% thang đo).` : 'Nam châm đứng yên so với cuộn dây → số đường sức từ không đổi → <b>không có dòng điện cảm ứng</b> (kim chỉ số 0). Thử đưa vào, kéo ra, tăng số vòng dây hoặc tốc độ.';
  }
  // Máy phát: nam châm quay, đồ thị dòng điện hình sin
  function batPhat() {
    clearInterval(tt.phat);
    let lich = [];
    tt.phat = setInterval(() => {
      if (!K || !K.isConnected) return;
      tt.goc += tt.quay * 0.05 * 2 * Math.PI;
      const i = Math.sin(tt.goc) * Math.min(1, tt.quay / 3);
      lich.push(i); if (lich.length > 180) lich.shift();
      const cx = 120, cy = 110, a = tt.goc;
      let s = `<circle cx="${cx}" cy="${cy}" r="62" fill="none" stroke="#b87333" stroke-width="6"/><g transform="rotate(${(a * 180) / Math.PI} ${cx} ${cy})"><rect x="${cx - 50}" y="${cy - 12}" width="50" height="24" fill="#e53935"/><rect x="${cx}" y="${cy - 12}" width="50" height="24" fill="#1e88e5"/></g>
        <circle cx="${cx}" cy="190" r="12" fill="${Math.abs(i) > 0.3 ? '#ffeb3b' : '#eeeeee'}" stroke="#f9a825" stroke-width="2"/><text x="${cx + 20}" y="195" font-size="11">đèn</text>
        <line x1="240" y1="110" x2="800" y2="110" stroke="#cfd8dc"/><text x="245" y="20" font-size="12" fill="#607d8b">cường độ dòng điện theo thời gian</text>
        <polyline points="${lich.map((v, k) => `${240 + k * 3.1},${110 - v * 80}`).join(' ')}" fill="none" stroke="#6a1b9a" stroke-width="2.5"/>`;
      K.querySelector('#l10-phat').innerHTML = s;
    }, 50);
    K.querySelector('#l10-phat-nx').innerHTML = 'Nam châm quay làm số đường sức từ qua cuộn dây lúc tăng lúc giảm → dòng điện cảm ứng <b>luân phiên đổi chiều</b> (đồ thị lúc dương lúc âm): đó là dòng điện xoay chiều. Quay càng nhanh, dòng điện đổi chiều càng nhiều lần mỗi giây.';
  }

  const coKhong = (s) => { const c = String(s).trim().toLowerCase(); return c.startsWith('không') ? 'khong' : c.startsWith('có') ? 'co' : null; };
  function kiemChung(cau, d) {
    if (cau.kiemChung.loai === 'co_dong_cam_ung') {
      if (!(d.hanhDong in CO_DONG)) return { hopLe: false, lyDo: 'Hành động không hỗ trợ' };
      const e = CO_DONG[d.hanhDong] ? 'co' : 'khong';
      if (String(cau.kiemChung.giaTri).trim() !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e };
      return T.kiemLuaChon(cau, (s) => coKhong(s) === e, e);
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }
  const MP = { moTa: 'Thử nam châm và cuộn dây', thamSo: {} };
  const MO_TA_HD = { dua_vao: 'đưa nhanh một cực nam châm lại gần cuộn dây dẫn kín', rut_ra: 'kéo nam châm ra xa khỏi cuộn dây dẫn kín', dung_yen: 'để nam châm đứng yên trong lòng cuộn dây dẫn kín', quay_nam_cham: 'quay đều nam châm ở trước cuộn dây dẫn kín', cung_chuyen_dong: 'buộc chặt nam châm vào cuộn dây kín rồi cho cả hai cùng chuyển động', cuon_day_ho: 'đưa nam châm vào cuộn dây nhưng hai đầu cuộn dây để hở' };
  function taoCauHoi(kyNang, mucDo) {
    if (kyNang !== 'dieu_kien') return null;
    const hd = T.chon(mucDo === 1 ? ['dua_vao', 'rut_ra', 'dung_yen'] : mucDo === 2 ? ['quay_nam_cham', 'dung_yen', 'rut_ra'] : ['cung_chuyen_dong', 'cuon_day_ho', 'quay_nam_cham']), co = CO_DONG[hd];
    const nhieu = co ? [['Không, vì nam châm không chạm vào cuộn dây', 'NGHI_CAN_TIEP_XUC'], ['Không, vì cần có pin trong mạch', 'NGHI_CAN_NGUON'], ['Không, vì nam châm chỉ hút sắt', 'NHAM_DIEU_KIEN']] : [['Có, vì có nam châm ở gần cuộn dây', 'NHAM_DIEU_KIEN'], ['Có, vì nam châm luôn sinh ra dòng điện', 'NHAM_DIEU_KIEN'], ['Có, vì cuộn dây có nhiều vòng', 'NHAM_DIEU_KIEN']];
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Nếu ta ${MO_TA_HD[hd]} thì trong cuộn dây có xuất hiện dòng điện cảm ứng không?`, dung: co ? 'Có, vì số đường sức từ qua cuộn dây biến thiên' : hd === 'cuon_day_ho' ? 'Không, vì mạch hở nên không có dòng điện' : 'Không, vì số đường sức từ qua cuộn dây không đổi', sai: nhieu, goiY: 'Số đường sức từ qua cuộn dây có thay đổi không? Mạch có kín không?', giaiThich: co ? 'Số đường sức từ qua cuộn dây kín biến thiên → có dòng điện cảm ứng.' : hd === 'cuon_day_ho' ? 'Mạch hở thì không có dòng điện chạy.' : 'Không có chuyển động tương đối → số đường sức từ không đổi.', moPhong: MP, kiemChung: { loai: 'co_dong_cam_ung', duLieu: { hanhDong: hd }, giaTri: co ? 'co' : 'khong' } });
  }
  const NH = T.nganHangKhaiNiem(ID, 'l10-', [
    ['dieu_kien', 2, 'Điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín là:', 'Số đường sức từ xuyên qua tiết diện cuộn dây biến thiên', [['Cuộn dây đặt gần nam châm', 'NHAM_DIEU_KIEN'], ['Nam châm chạm vào cuộn dây', 'NGHI_CAN_TIEP_XUC'], ['Cuộn dây được nối với pin', 'NGHI_CAN_NGUON']], 'Thử giữ nam châm đứng yên.', 'Chỉ khi số đường sức từ qua cuộn dây thay đổi.'],
    ['chieu_dong_dien', 1, 'Khi đưa nam châm vào rồi kéo ra khỏi cuộn dây, dòng điện cảm ứng ở hai lần:', 'Ngược chiều nhau', [['Cùng chiều nhau', 'NHAM_CHIEU'], ['Chỉ có khi đưa vào', 'NHAM_DIEU_KIEN'], ['Không có cả hai lần', 'NHAM_DIEU_KIEN']], 'Quan sát kim điện kế lệch sang hai phía.', 'Đường sức từ tăng rồi giảm → dòng điện đổi chiều.'],
    ['chieu_dong_dien', 2, 'Muốn kim điện kế lệch mạnh hơn khi đưa nam châm vào cuộn dây, cần:', 'Đưa nam châm nhanh hơn hoặc dùng cuộn dây nhiều vòng hơn', [['Đưa nam châm chậm hơn', 'NHAM_DIEU_KIEN'], ['Giữ nam châm đứng yên lâu hơn', 'NHAM_DIEU_KIEN'], ['Dùng cuộn dây ít vòng hơn', 'NHAM_DIEU_KIEN']], 'Thử với thanh số vòng và tốc độ.', 'Biến thiên càng nhanh, số vòng càng nhiều → dòng điện cảm ứng càng lớn.'],
    ['chieu_dong_dien', 3, 'Đổi cực nam châm rồi đưa vào cuộn dây theo cùng cách như trước, kim điện kế sẽ:', 'Lệch theo chiều ngược lại', [['Lệch cùng chiều như trước', 'NHAM_CHIEU'], ['Không lệch', 'NHAM_DIEU_KIEN'], ['Lệch mạnh gấp đôi', 'NHAM_CHIEU']], 'Bấm "Đổi cực nam châm".', 'Đổi cực làm dòng điện cảm ứng đổi chiều.'],
    ['may_phat_dien', 1, 'Máy phát điện xoay chiều hoạt động dựa trên hiện tượng:', 'Cảm ứng điện từ', [['Tác dụng nhiệt của dòng điện', 'NHAM_DIEU_KIEN'], ['Khúc xạ ánh sáng', 'NHAM_DIEU_KIEN'], ['Nhiễm điện do cọ xát', 'NHAM_DIEU_KIEN']], 'Nam châm quay trước cuộn dây.', 'Máy phát điện dùng cảm ứng điện từ.'],
    ['may_phat_dien', 2, 'Hai bộ phận chính của máy phát điện xoay chiều là:', 'Nam châm và cuộn dây dẫn', [['Pin và bóng đèn', 'NGHI_CAN_NGUON'], ['Lăng kính và thấu kính', 'NHAM_DIEU_KIEN'], ['Điện trở và ampe kế', 'NGHI_CAN_NGUON']], 'Xem mô phỏng máy phát.', 'Một bộ phận quay (rôto), một bộ phận đứng yên (stato): nam châm và cuộn dây.'],
    ['may_phat_dien', 3, 'Ở nhà máy thuỷ điện, nguồn năng lượng làm quay máy phát điện là:', 'Năng lượng của dòng nước chảy từ trên cao xuống', [['Năng lượng của pin', 'NGHI_CAN_NGUON'], ['Năng lượng ánh sáng', 'NHAM_DIEU_KIEN'], ['Năng lượng hạt nhân', 'NHAM_DIEU_KIEN']], 'Nước làm quay tuabin.', 'Cơ năng của nước làm quay tuabin gắn với máy phát.'],
    ['dong_dien_xoay_chieu', 1, 'Dòng điện xoay chiều là dòng điện:', 'Luân phiên đổi chiều', [['Chỉ chạy theo một chiều', 'NHAM_CHIEU'], ['Do pin tạo ra', 'NGHI_CAN_NGUON'], ['Không có tác dụng nhiệt', 'NHAM_CHIEU']], 'Đồ thị lúc dương lúc âm.', 'Dòng điện xoay chiều đổi chiều liên tục.'],
    ['dong_dien_xoay_chieu', 2, 'Điện lưới quốc gia ở Việt Nam là:', 'Dòng điện xoay chiều 220 V, 50 Hz', [['Dòng điện một chiều 220 V', 'NHAM_CHIEU'], ['Dòng điện xoay chiều 12 V', 'NHAM_CHIEU'], ['Dòng điện một chiều 1,5 V', 'NGHI_CAN_NGUON']], '50 Hz: đổi chiều 100 lần mỗi giây.', 'Mạng điện gia đình: xoay chiều 220 V – 50 Hz.'],
    ['dong_dien_xoay_chieu', 3, 'Tác dụng nào của dòng điện xoay chiều được dùng trong bàn là, nồi cơm điện?', 'Tác dụng nhiệt', [['Tác dụng phát sáng', 'NHAM_CHIEU'], ['Tác dụng từ', 'NHAM_CHIEU'], ['Tác dụng sinh lí', 'NHAM_CHIEU']], 'Dụng cụ làm nóng.', 'Bàn là, nồi cơm dùng tác dụng nhiệt.'],
    ['thuc_te', 2, 'Đèn xe đạp sáng nhờ "đinamô" khi đạp xe. Đinamô hoạt động như:', 'Một máy phát điện nhỏ: núm quay làm nam châm quay trước cuộn dây', [['Một cục pin', 'NGHI_CAN_NGUON'], ['Một bóng đèn', 'NHAM_DIEU_KIEN'], ['Một điện trở', 'NGHI_CAN_NGUON']], 'Không đạp thì đèn tắt.', 'Bánh xe quay làm nam châm quay → dòng điện cảm ứng.'],
    ['thuc_te', 3, 'Vì sao đạp xe càng nhanh, đèn đinamô càng sáng?', 'Vì nam châm quay nhanh hơn, số đường sức từ biến thiên nhanh hơn, dòng điện cảm ứng lớn hơn', [['Vì bánh xe nóng lên', 'NHAM_DIEU_KIEN'], ['Vì pin được sạc đầy', 'NGHI_CAN_NGUON'], ['Vì gió thổi vào đèn', 'NHAM_DIEU_KIEN']], 'Thử tăng tốc độ quay máy phát.', 'Biến thiên càng nhanh → dòng điện càng lớn.']
  ], MP);
  const datLai = () => { clearInterval(tt.hen); tt.viTri = 0; tt.lech = 0; tt.lechMax = 0; tt.lechMin = 0; tt.doiCuc = false; tt.soVong = 500; tt.tocDo = 2; if (K) { T.datTruot(K, 'l10-v', 500); T.datTruot(K, 'l10-t', 2); ve(); } };
  const THU_THACH = [
    { ma: 'l10-tt1', kyNang: 'chieu_dong_dien', mucDo: 2, de: 'Làm cho kim điện kế lệch sang TRÁI.', goiY: 'Kéo nam châm ra, hoặc đổi cực nam châm rồi đưa vào.', giaiThich: 'Đổi chiều chuyển động hoặc đổi cực đều làm dòng điện cảm ứng đổi chiều.',
      batDau: datLai,
      kiemTra() { return tt.lechMin < -0.01 ? { dat: true, phanHoi: 'Kim đã lệch sang trái.' } : { dat: false, phanHoi: 'Kim chưa lệch sang trái.' }; },
      giaiMau() { tt.lechMin = -0.4; } },
    { ma: 'l10-tt2', kyNang: 'chieu_dong_dien', mucDo: 3, de: 'Tạo dòng điện cảm ứng đủ mạnh để kim điện kế lệch ít nhất 80% thang đo.', goiY: 'Tăng số vòng dây và tốc độ di chuyển nam châm.', giaiThich: 'Dòng điện cảm ứng lớn khi số vòng dây nhiều và số đường sức từ biến thiên nhanh.',
      batDau: datLai,
      kiemTra() { const m = Math.max(tt.lechMax, -tt.lechMin); return m >= 0.8 ? { dat: true, phanHoi: `Kim lệch ${Math.round(m * 100)}%.` } : { dat: false, phanHoi: `Kim mới lệch tối đa ${Math.round(m * 100)}%.` }; },
      giaiMau() { tt.lechMax = 0.9; } },
    { ma: 'l10-tt3', kyNang: 'dong_dien_xoay_chieu', mucDo: 1, de: 'Cho máy phát điện quay với tốc độ từ 3 vòng/giây trở lên và quan sát dòng điện đổi chiều.', goiY: 'Kéo thanh "Tốc độ quay".', giaiThich: 'Mỗi vòng quay, dòng điện đổi chiều 2 lần.',
      batDau() { tt.quay = 1; if (K) T.datTruot(K, 'l10-q', 1); },
      kiemTra() { return tt.quay >= 3 ? { dat: true, phanHoi: `${T.soVN(tt.quay, 1)} vòng/s → dòng điện đổi chiều ${T.soVN(tt.quay * 2, 0)} lần mỗi giây.` } : { dat: false, phanHoi: `Tốc độ quay mới ${T.soVN(tt.quay, 1)} vòng/s.` }; },
      giaiMau() { tt.quay = 3; if (K) T.datTruot(K, 'l10-q', 3); } }
  ];
  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'dieu_kien', ten: 'Điều kiện có dòng cảm ứng', moTa: 'Số đường sức từ qua cuộn dây kín biến thiên' },
      { ma: 'chieu_dong_dien', ten: 'Chiều và độ lớn', moTa: 'Đổi chiều khi đổi chiều chuyển động/cực; lớn khi nhanh, nhiều vòng' },
      { ma: 'may_phat_dien', ten: 'Máy phát điện', moTa: 'Cấu tạo, nguyên tắc, nhà máy điện' },
      { ma: 'dong_dien_xoay_chieu', ten: 'Dòng điện xoay chiều', moTa: 'Đặc điểm, tác dụng, điện lưới 220 V – 50 Hz' },
      { ma: 'thuc_te', ten: 'Vận dụng thực tế', moTa: 'Đinamô xe đạp, thuỷ điện' }
    ],
    maLoi: [
      { ma: 'NHAM_DIEU_KIEN', ten: 'Sai điều kiện xuất hiện dòng cảm ứng', giaiThich: 'Chỉ có dòng cảm ứng khi số đường sức từ qua cuộn dây kín biến thiên.', moPhongGoiY: { moTa: 'Thử đưa vào, kéo ra, để yên', thamSo: {} } },
      { ma: 'NGHI_CAN_TIEP_XUC', ten: 'Nghĩ nam châm phải chạm cuộn dây', giaiThich: 'Không cần chạm, chỉ cần từ trường qua cuộn dây thay đổi.', moPhongGoiY: { moTa: 'Đưa nam châm lại gần', thamSo: {} } },
      { ma: 'NGHI_CAN_NGUON', ten: 'Nghĩ cần pin mới có dòng điện', giaiThich: 'Dòng điện cảm ứng sinh ra mà không cần pin.', moPhongGoiY: { moTa: 'Mạch chỉ có cuộn dây và điện kế', thamSo: {} } },
      { ma: 'NHAM_CHIEU', ten: 'Nhầm chiều dòng điện / một chiều – xoay chiều', giaiThich: 'Đưa vào và kéo ra cho dòng ngược chiều; dòng xoay chiều đổi chiều liên tục.', moPhongGoiY: { moTa: 'Xem máy phát điện', thamSo: { phan: 'may_phat' } } }
    ],
    phamViKienThuc: 'Hiện tượng cảm ứng điện từ: dòng điện cảm ứng xuất hiện khi số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín biến thiên; đưa vào/kéo ra cho dòng ngược chiều; đứng yên hoặc mạch hở thì không có; dòng lớn hơn khi biến thiên nhanh, nhiều vòng dây. Máy phát điện xoay chiều (nam châm và cuộn dây), dòng điện xoay chiều luân phiên đổi chiều, tác dụng nhiệt, phát sáng, từ; điện lưới 220 V – 50 Hz. Không dùng công thức máy biến áp. moPhong.thamSo dạng {} hoặc {"phan":"may_phat"}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. co_dong_cam_ung: {"hanhDong":"dua_vao"} → "co" | "khong" (hanhDong: dua_vao | rut_ra | dung_yen | quay_nam_cham | cung_chuyen_dong | cuon_day_ho); lựa chọn đúng bắt đầu bằng "Có" hoặc "Không".',
    loaiKiemChung: ['co_dong_cam_ung'],
    veHoc,
    moPhongTheo(ts) { if (!K) return; if (ts && ts.phan === 'may_phat') setTimeout(() => { const el = K.querySelector('#l10-mp'); el.scrollIntoView({ behavior: 'smooth' }); T.nhay(el); }, 300); else ve(); },
    khiHien: () => { if (K) batPhat(); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_dien_tu', ten: 'Nhà phát minh máy phát điện' },
    kiemThu() { return [{ ten: 'Đưa vào/kéo ra có dòng; đứng yên, mạch hở không có', dat: CO_DONG.dua_vao && CO_DONG.rut_ra && !CO_DONG.dung_yen && !CO_DONG.cuon_day_ho }]; }
  });
})();
