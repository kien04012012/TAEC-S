/* =========================================================
   CHỦ ĐỀ 10: TIẾN HOÁ VÀ CHỌN LỌC TỰ NHIÊN
   Khu rừng bướm sâu đo bạch dương, vi khuẩn kháng thuốc
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'chon-loc-tu-nhien';

  /* ---------- 1. Kiến thức nền ---------- */
  const phanTram = (a, b) => Math.round((a / b) * 1000) / 10;
  const xuHuong = (ds) => { const d = ds[ds.length - 1] - ds[0]; return d > 5 ? 'tang' : d < -5 ? 'giam' : 'on_dinh'; };
  const TEN_XH = { tang: 'Tăng dần', giam: 'Giảm dần', on_dinh: 'Gần như ổn định' };

  /* ---------- 2. Phần Học ---------- */
  const N = 50;
  const tt = { moiTruong: 'sach', buom: [], theHe: 1, lichSu: [], doiMT: [], choi: null, conLai: 0, batDuoc: 0, vk: null };
  let K = null, API = null;
  const MAU = { sach: '#d7ccc8', bo_hong: '#4e342e' };

  function taoQuanThe(tiLeSam) { tt.buom = Array.from({ length: N }, () => ({ sam: Math.random() < tiLeSam, x: 0, y: 0, song: true })); xepCho(); }
  function xepCho() {
    // Bướm đậu trên 4 thân cây
    tt.buom.forEach((b) => { const cay = T.ngauNhien(0, 3); b.x = 90 + cay * 210 + T.ngauNhien(-38, 38); b.y = T.ngauNhien(20, 330); b.goc = T.ngauNhien(-30, 30); });
  }
  const tiLeSam = () => { const s = tt.buom.filter((b) => b.song); return s.length ? phanTram(s.filter((b) => b.sam).length, s.length) : 0; };

  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `<style>#m10-rung{cursor:crosshair}.m10-thong{display:flex;gap:16px;flex-wrap:wrap;font-weight:700}</style>
      <div class="the"><h2>1. Tiến hoá và chọn lọc tự nhiên</h2>
        <p><b>Tiến hoá</b> là sự thay đổi đặc tính di truyền của quần thể sinh vật qua các thế hệ. Theo Darwin, <b>chọn lọc tự nhiên</b> giữ lại những cá thể mang <b>biến dị di truyền có lợi</b> cho chúng trong môi trường sống – chúng sống sót và sinh sản nhiều hơn, nên biến dị đó được tích luỹ qua các thế hệ. Kết quả là hình thành <b>đặc điểm thích nghi</b>.</p>
        <p><b>Ví dụ kinh điển:</b> bướm sâu đo bạch dương ở Anh. Trước công nghiệp, thân cây phủ địa y màu sáng, bướm màu sáng khó bị chim phát hiện. Khi khói bụi nhà máy làm thân cây sẫm màu, bướm màu sẫm lại sống sót nhiều hơn và tăng dần trong quần thể.</p></div>
      <div class="the khung-mo-phong"><h2>2. Em làm chim săn bướm</h2>
        <div class="dieu-khien"><b>Môi trường:</b><div class="nhom-nut" id="m10-mt"><button data-mt="sach">Cây sạch (địa y sáng)</button><button data-mt="bo_hong">Cây phủ bồ hóng</button></div></div>
        <div class="hang-nut"><button class="nut" id="m10-choi">▶ Săn bướm 15 giây</button><button class="nut phu" id="m10-tu">⚡ Chim tự động 10 thế hệ</button><button class="nut phu" id="m10-lai">↺ Bắt đầu lại</button></div>
        <div class="m10-thong" id="m10-tt"></div>
        <canvas id="m10-rung" width="820" height="360" aria-label="Khu rừng có bướm đậu trên thân cây"></canvas>
        <h3>Tỉ lệ bướm màu sẫm qua các thế hệ</h3><svg class="mo-phong" id="m10-bd" viewBox="0 0 820 220" role="img" aria-label="Biểu đồ tỉ lệ bướm sẫm"></svg>
        <p class="nhan-xet" id="m10-nx"></p></div>
      <div class="the"><h2>3. Vi khuẩn kháng thuốc kháng sinh</h2>
        <p>Trong quần thể vi khuẩn có sẵn một số ít cá thể mang gene kháng thuốc (do đột biến ngẫu nhiên). Khi dùng kháng sinh, vi khuẩn không kháng bị tiêu diệt, vi khuẩn kháng sống sót và sinh sản. <b>Kháng sinh không tạo ra gene kháng</b> – nó chỉ <b>chọn lọc</b> những vi khuẩn vốn đã kháng.</p>
        <div class="hang-nut"><button class="nut" id="m10-ks">💊 Dùng kháng sinh 1 đợt</button><button class="nut phu" id="m10-vk-lai">↺ Quần thể mới</button></div>
        <svg class="mo-phong" id="m10-vk" viewBox="0 0 820 160" role="img" aria-label="Quần thể vi khuẩn"></svg><p id="m10-vk-tt" class="ket-qua"></p>
        <p class="goi-y">Bài học: dùng kháng sinh không đủ liều, không đúng chỉ định làm tăng tỉ lệ vi khuẩn kháng thuốc.</p></div>
      <div class="the"><h2>4. Chọn lọc tự nhiên và chọn lọc nhân tạo</h2><div class="cuon"><table class="bang">
        <tr><th>Tiêu chí</th><th>Chọn lọc tự nhiên</th><th>Chọn lọc nhân tạo</th></tr>
        <tr><td>Tác nhân chọn lọc</td><td>Điều kiện môi trường sống</td><td>Con người</td></tr>
        <tr><td>Giữ lại</td><td>Biến dị có lợi cho chính sinh vật</td><td>Biến dị có lợi cho nhu cầu của con người</td></tr>
        <tr><td>Kết quả</td><td>Sinh vật thích nghi với môi trường, hình thành loài mới</td><td>Tạo nhiều giống vật nuôi, cây trồng</td></tr>
        <tr><td>Ví dụ</td><td>Bướm sâu đo, vi khuẩn kháng thuốc</td><td>Từ cải dại tạo ra bắp cải, súp lơ, su hào, cải xoăn; các giống chó, gà</td></tr></table></div></div>`;
    const $ = (s) => khung.querySelector(s);
    khung.querySelectorAll('[data-mt]').forEach((b) => (b.onclick = () => { tt.moiTruong = b.dataset.mt; ghiDoiMT(); ve(); API.ghiHoatDongHoc('doi_moi_truong', b.textContent); }));
    $('#m10-choi').onclick = batDauChoi;
    $('#m10-tu').onclick = chimTuDong;
    $('#m10-lai').onclick = () => { dungChoi(); tt.theHe = 1; tt.lichSu = []; tt.doiMT = [{ theHe: 1, mt: tt.moiTruong }]; taoQuanThe(0.1); tt.lichSu.push(tiLeSam()); ve(); };
    $('#m10-rung').addEventListener('click', bat);
    $('#m10-ks').onclick = dungKhangSinh; $('#m10-vk-lai').onclick = () => { taoVK(); veVK(); };
    taoQuanThe(0.1); tt.lichSu = [tiLeSam()]; tt.doiMT = [{ theHe: 1, mt: 'sach' }]; taoVK();
    ve(); veVK();
  }

  // Ghi mốc đổi môi trường (đổi nhiều lần trong cùng thế hệ thì chỉ giữ lần cuối)
  function ghiDoiMT() { const cuoi = tt.doiMT[tt.doiMT.length - 1]; if (cuoi && cuoi.theHe === tt.theHe) cuoi.mt = tt.moiTruong; else tt.doiMT.push({ theHe: tt.theHe, mt: tt.moiTruong }); }
  function ve() {
    const $ = (s) => K.querySelector(s);
    K.querySelectorAll('[data-mt]').forEach((b) => b.classList.toggle('chon', b.dataset.mt === tt.moiTruong));
    veRung();
    const song = tt.buom.filter((b) => b.song);
    $('#m10-tt').innerHTML = `<span>Thế hệ: ${tt.theHe}</span><span>Bướm sáng: ${song.filter((b) => !b.sam).length}</span><span>Bướm sẫm: ${song.filter((b) => b.sam).length}</span><span>Tỉ lệ sẫm: ${tiLeSam()}%</span>${tt.choi ? `<span style="color:#c62828">⏱ ${tt.conLai}s – đã bắt ${tt.batDuoc}</span>` : ''}`;
    veBieuDo();
    const xh = tt.lichSu.length >= 3 ? xuHuong(tt.lichSu) : null;
    $('#m10-nx').innerHTML = xh ? `Tỉ lệ bướm sẫm đang <b>${TEN_XH[xh].toLowerCase()}</b> trong môi trường <b>${tt.moiTruong === 'sach' ? 'cây sạch' : 'cây phủ bồ hóng'}</b>. ${tt.moiTruong === 'bo_hong' ? 'Bướm sẫm khó bị phát hiện nên sống sót và sinh sản nhiều hơn.' : 'Bướm sáng ngụy trang tốt trên thân cây sáng.'} Chú ý: không con bướm nào "tự đổi màu" – chỉ có tỉ lệ các loại bướm trong quần thể thay đổi.` : 'Hãy săn bướm vài thế hệ, hoặc dùng "Chim tự động", rồi quan sát biểu đồ.';
  }
  function veRung() {
    const cv = K.querySelector('#m10-rung'); if (!cv) return;
    const c = cv.getContext('2d');
    c.fillStyle = '#c8e6c9'; c.fillRect(0, 0, 820, 360);
    for (let i = 0; i < 4; i++) {
      const x = 90 + i * 210;
      c.fillStyle = MAU[tt.moiTruong]; c.fillRect(x - 48, 0, 96, 360);
      // vệt địa y / bồ hóng
      c.fillStyle = tt.moiTruong === 'sach' ? 'rgba(255,255,255,.5)' : 'rgba(0,0,0,.35)';
      for (let k = 0; k < 14; k++) { c.beginPath(); c.ellipse(x - 40 + ((k * 37) % 80), (k * 53) % 360, 8, 4, 0, 0, Math.PI * 2); c.fill(); }
    }
    tt.buom.forEach((b) => {
      if (!b.song) return;
      c.save(); c.translate(b.x, b.y); c.rotate((b.goc * Math.PI) / 180);
      c.fillStyle = b.sam ? '#3e2723' : '#efebe9';
      c.beginPath(); c.ellipse(-8, 0, 10, 7, -0.4, 0, Math.PI * 2); c.ellipse(8, 0, 10, 7, 0.4, 0, Math.PI * 2); c.fill();
      c.fillStyle = b.sam ? '#212121' : '#8d6e63'; c.fillRect(-1.5, -7, 3, 14);
      if (!b.sam) { c.fillStyle = 'rgba(0,0,0,.35)'; [[-10, -2], [9, 2], [-6, 3]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 1.4, 0, 7); c.fill(); }); }
      c.restore();
    });
  }
  function veBieuDo() {
    const svg = K.querySelector('#m10-bd'), ds = tt.lichSu, W = 820, H = 220, L = 45, B = 30;
    const x = (i) => L + (i * (W - L - 20)) / Math.max(ds.length - 1, 1), y = (p) => H - B - (p * (H - B - 15)) / 100;
    let s = [0, 50, 100].map((v) => `<line x1="${L}" x2="${W - 10}" y1="${y(v)}" y2="${y(v)}" stroke="#eceff1"/><text x="${L - 6}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="#78909c">${v}%</text>`).join('');
    tt.doiMT.forEach((d) => { if (d.theHe - 1 < ds.length) s += `<line x1="${x(d.theHe - 1)}" x2="${x(d.theHe - 1)}" y1="10" y2="${H - B}" stroke="${d.mt === 'sach' ? '#a1887f' : '#3e2723'}" stroke-dasharray="4 3"/><text x="${x(d.theHe - 1) + 4}" y="20" font-size="10" fill="#5d4037">${d.mt === 'sach' ? 'cây sạch' : 'bồ hóng'}</text>`; });
    if (ds.length > 1) s += `<polyline points="${ds.map((p, i) => x(i) + ',' + y(p)).join(' ')}" fill="none" stroke="#3e2723" stroke-width="2.5"/>`;
    ds.forEach((p, i) => (s += `<circle cx="${x(i)}" cy="${y(p)}" r="3.5" fill="#3e2723"><title>Thế hệ ${i + 1}: ${p}%</title></circle>`));
    s += `<text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#78909c">Thế hệ</text>`;
    svg.innerHTML = s;
  }
  // Sinh sản: bướm còn sống sinh con cùng màu (2% đột biến đổi màu) cho đủ N con
  function sinhSan() {
    const song = tt.buom.filter((b) => b.song);
    if (!song.length) return taoQuanThe(0.5);
    tt.buom = Array.from({ length: N }, () => { const me = T.chon(song); return { sam: Math.random() < 0.02 ? !me.sam : me.sam, song: true }; });
    xepCho(); tt.theHe++; tt.lichSu.push(tiLeSam());
  }
  function batDauChoi() {
    if (tt.choi) return;
    tt.conLai = 15; tt.batDuoc = 0;
    tt.choi = setInterval(() => { tt.conLai--; if (tt.conLai <= 0 || !K.isConnected) { dungChoi(); sinhSan(); T.thongBao(`Hết giờ! Em bắt được ${tt.batDuoc} con. Những con còn lại đã sinh sản ra thế hệ ${tt.theHe}.`); API.ghiHoatDongHoc('san_buom', `thế hệ ${tt.theHe}, sẫm ${tiLeSam()}%`); } ve(); }, 1000);
    ve();
  }
  function dungChoi() { clearInterval(tt.choi); tt.choi = null; }
  function bat(e) {
    if (!tt.choi) return T.thongBao('Bấm "Săn bướm 15 giây" để bắt đầu.');
    const cv = e.currentTarget, r = cv.getBoundingClientRect(), mx = ((e.clientX - r.left) * 820) / r.width, my = ((e.clientY - r.top) * 360) / r.height;
    const b = tt.buom.find((o) => o.song && Math.hypot(o.x - mx, o.y - my) < 16);
    if (b) { b.song = false; tt.batDuoc++; if (tt.buom.filter((o) => o.song).length <= N * 0.4) { dungChoi(); sinhSan(); T.thongBao('Em đã bắt được nhiều bướm! Quần thể sinh sản sang thế hệ mới.'); } ve(); }
  }
  // Chim máy: bắt 50% quần thể, ưu tiên con dễ thấy (tương phản với thân cây)
  function chimTuDong() {
    dungChoi();
    let i = 0;
    const h = setInterval(() => {
      tt.buom.forEach((b) => { const deThay = tt.moiTruong === 'sach' ? b.sam : !b.sam; if (Math.random() < (deThay ? 0.75 : 0.2)) b.song = false; });
      sinhSan(); ve();
      if (++i >= 10 || !K.isConnected) { clearInterval(h); API.ghiHoatDongHoc('chim_tu_dong', `${tt.moiTruong}, sẫm ${tiLeSam()}%`); }
    }, 350);
  }

  /* --- Vi khuẩn --- */
  function taoVK() { tt.vk = { ds: Array.from({ length: 120 }, () => ({ khang: Math.random() < 0.05 })), dot: 0, lichSu: [] }; tt.vk.lichSu.push(phanTram(tt.vk.ds.filter((v) => v.khang).length, 120)); }
  function dungKhangSinh() {
    const v = tt.vk;
    const song = v.ds.filter((x) => (x.khang ? Math.random() < 0.95 : Math.random() < 0.1));
    v.dot++;
    v.ds = Array.from({ length: 120 }, () => ({ khang: (song.length ? T.chon(song) : { khang: false }).khang }));
    v.lichSu.push(phanTram(v.ds.filter((x) => x.khang).length, 120));
    veVK(); API.ghiHoatDongHoc('dung_khang_sinh', `đợt ${v.dot}: ${v.lichSu[v.lichSu.length - 1]}% kháng`);
  }
  function veVK() {
    const v = tt.vk; let s = '';
    v.ds.forEach((x, i) => { const cx = 20 + (i % 40) * 20, cy = 25 + Math.floor(i / 40) * 40; s += `<rect x="${cx - 8}" y="${cy - 5}" width="16" height="10" rx="5" fill="${x.khang ? '#c62828' : '#81c784'}"/>`; });
    K.querySelector('#m10-vk').innerHTML = s + '<text x="10" y="150" font-size="12" fill="#37474f">■ đỏ: vi khuẩn kháng thuốc   ■ xanh: vi khuẩn không kháng</text>';
    K.querySelector('#m10-vk-tt').innerHTML = `<span>Đợt kháng sinh: ${v.dot}</span><span>Tỉ lệ kháng thuốc qua các đợt: ${v.lichSu.map((x) => x + '%').join(' → ')}</span>`;
  }

  /* ---------- 3. Kiểm chứng ---------- */
  const xhTrongChu = (s) => { const c = String(s).toLowerCase(); const ds = []; if (/tăng/.test(c)) ds.push('tang'); if (/giảm/.test(c)) ds.push('giam'); if (/ổn định|không đổi|không thay đổi/.test(c)) ds.push('on_dinh'); return ds; };
  function kiemChung(cau, d) {
    const kc = cau.kiemChung, gt = T.boKhoangTrang(kc.giaTri), sai = (l) => ({ hopLe: false, lyDo: l });
    switch (kc.loai) {
      case 'ti_le_phan_tram': { const a = +d.soA, b = +d.tong; if (!(b > 0) || !(a >= 0) || a > b) return sai('Thiếu dữ liệu'); const e = phanTram(a, b); if (Math.abs(+gt.replace('%', '').replace(',', '.') - e) > 0.05) return sai('Đáp án đúng là ' + e + '%'); return T.kiemLuaChon(cau, T.khopSo(e), e + '%'); }
      case 'xu_huong': { const ds = Array.isArray(d.dayTiLe) ? d.dayTiLe.map(Number) : []; if (ds.length < 2 || ds.some(isNaN)) return sai('Thiếu dayTiLe'); const e = xuHuong(ds); if (gt !== e) return sai('Xu hướng đúng là ' + e); return T.kiemLuaChon(cau, (s) => { const x = xhTrongChu(s); return x.length === 1 && x[0] === e; }, e); }
    }
    return sai('Loại kiểm chứng chưa hỗ trợ');
  }

  /* ---------- 4. Bộ sinh câu hỏi ---------- */
  const cau = (o) => T.taoCau(Object.assign({ chuDe: ID }, o));
  const MP = (mt) => ({ moTa: 'Thử khu rừng ' + (mt === 'bo_hong' ? 'phủ bồ hóng' : 'cây sạch'), thamSo: { moiTruong: mt } });
  function taoCauHoi(kyNang, mucDo) {
    if (kyNang !== 'doc_du_lieu') return null;
    if (mucDo === 1) {
      const tong = T.chon([200, 400, 500, 800]), a = Math.round(tong * T.chon([0.1, 0.2, 0.25, 0.4, 0.6, 0.75])), e = phanTram(a, tong);
      return cau({ kyNang, mucDo, noiDung: `Một quần thể bướm có ${tong} con, trong đó ${a} con màu sẫm. Bướm sẫm chiếm bao nhiêu phần trăm?`, dung: e + '%', sai: [phanTram(tong - a, tong), phanTram(a, tong * 2), Math.round((a / tong) * 10) / 10, phanTram(a, tong - a)].filter((x) => x !== e).map((x) => [x + '%', 'DOC_BIEU_DO_SAI']), goiY: 'Tỉ lệ % = số bướm sẫm / tổng số × 100.', giaiThich: `${a} / ${tong} × 100 = ${e}%.`, kiemChung: { loai: 'ti_le_phan_tram', duLieu: { soA: a, tong }, giaTri: String(e) } });
    }
    const xh = T.chon(['tang', 'giam', 'on_dinh']);
    const day = xh === 'tang' ? [2, 10, 35, 70, 90] : xh === 'giam' ? [90, 72, 40, 18, 8] : [48, 50, 47, 52, 49];
    const boi = xh === 'tang' ? 'thân cây bị bồ hóng làm sẫm màu' : xh === 'giam' ? 'không khí sạch trở lại, thân cây sáng màu' : 'môi trường không thay đổi, chim bắt hai loại như nhau';
    if (mucDo === 2) return cau({ kyNang, mucDo, noiDung: `Tỉ lệ bướm sẫm qua 5 thế hệ liên tiếp là: ${day.join('%, ')}%. Xu hướng thay đổi tỉ lệ bướm sẫm là:`, dung: TEN_XH[xh], sai: Object.keys(TEN_XH).filter((k) => k !== xh).map((k) => [TEN_XH[k], 'DOC_BIEU_DO_SAI']).concat([['Tăng rồi giảm thất thường', 'DOC_BIEU_DO_SAI']]), goiY: 'So sánh thế hệ đầu với thế hệ cuối.', giaiThich: `Từ ${day[0]}% đến ${day[4]}% → ${TEN_XH[xh].toLowerCase()}.`, moPhong: MP(xh === 'tang' ? 'bo_hong' : 'sach'), kiemChung: { loai: 'xu_huong', duLieu: { dayTiLe: day }, giaTri: xh } });
    const giaiThich = { tang: 'Bướm sẫm khó bị chim phát hiện trên nền sẫm nên sống sót, sinh sản nhiều hơn', giam: 'Bướm sẫm dễ bị chim phát hiện trên nền sáng nên bị tiêu diệt nhiều hơn', on_dinh: 'Hai loại bướm có khả năng sống sót như nhau nên tỉ lệ ít thay đổi' };
    return cau({ kyNang, mucDo, noiDung: `Ở một vùng, ${boi}. Tỉ lệ bướm sẫm qua các thế hệ: ${day.join('% → ')}%. Giải thích nào hợp lí nhất?`, dung: giaiThich[xh], sai: [['Bướm sáng tự chuyển sang màu sẫm để thích nghi', 'NGHI_CHU_DONG_BIEN_DOI'], ['Bồ hóng làm xuất hiện gene màu sẫm', 'NGHI_KHANG_SINH_GAY_DOT_BIEN'], ['Mỗi con bướm tiến hoá trong đời của nó', 'NGHI_CA_THE_TIEN_HOA']].concat(Object.keys(giaiThich).filter((k) => k !== xh).map((k) => [giaiThich[k], 'DOC_BIEU_DO_SAI'])).slice(0, 4), goiY: 'Chọn lọc tự nhiên tác động lên biến dị có sẵn.', giaiThich: giaiThich[xh] + '.', moPhong: MP(xh === 'tang' ? 'bo_hong' : 'sach') });
  }

  /* ---------- 5. Ngân hàng câu khái niệm ---------- */
  const Bq = (kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, mp) => ({ kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, moPhong: mp === undefined ? MP('bo_hong') : mp });
  const NH = [
    Bq('khai_niem_tien_hoa', 1, 'Tiến hoá là:', 'Sự thay đổi đặc tính di truyền của quần thể sinh vật qua các thế hệ', [['Sự lớn lên của một cá thể', 'NGHI_CA_THE_TIEN_HOA'], ['Sự thay đổi kiểu hình do tập luyện', 'NGHI_CHU_DONG_BIEN_DOI'], ['Sự sinh sản của sinh vật', 'NGHI_CA_THE_TIEN_HOA']], 'Đơn vị tiến hoá là quần thể.', 'Tiến hoá là sự biến đổi đặc tính di truyền của quần thể qua các thế hệ.'),
    Bq('khai_niem_tien_hoa', 2, 'Đơn vị nhỏ nhất có thể tiến hoá là:', 'Quần thể', [['Cá thể', 'NGHI_CA_THE_TIEN_HOA'], ['Tế bào', 'NGHI_CA_THE_TIEN_HOA'], ['Gene', 'NGHI_CA_THE_TIEN_HOA']], 'Tỉ lệ các loại cá thể thay đổi ở đâu?', 'Một cá thể không tiến hoá trong đời nó; tỉ lệ các kiểu gen trong quần thể mới thay đổi.'),
    Bq('khai_niem_tien_hoa', 3, 'Trong mô phỏng bướm, điều gì thay đổi qua các thế hệ?', 'Tỉ lệ bướm sáng và bướm sẫm trong quần thể', [['Màu của từng con bướm trong đời nó', 'NGHI_CHU_DONG_BIEN_DOI'], ['Số chân của bướm', 'DOC_BIEU_DO_SAI'], ['Màu thân cây do bướm tạo ra', 'DOC_BIEU_DO_SAI']], 'Không con nào tự đổi màu.', 'Chọn lọc làm thay đổi tỉ lệ các dạng trong quần thể.'),
    Bq('chon_loc_tu_nhien', 1, 'Theo Darwin, chọn lọc tự nhiên là quá trình:', 'Giữ lại cá thể mang biến dị có lợi cho chúng, đào thải cá thể mang biến dị có hại', [['Con người chọn giữ cá thể có lợi cho mình', 'NHAM_TU_NHIEN_NHAN_TAO'], ['Sinh vật cố gắng thay đổi để thích nghi', 'NGHI_CHU_DONG_BIEN_DOI'], ['Môi trường tạo ra biến dị mới', 'NGHI_KHANG_SINH_GAY_DOT_BIEN']], 'Ai/cái gì "chọn"?', 'Môi trường giữ lại biến dị có lợi cho sinh vật, loại bỏ biến dị có hại.'),
    Bq('chon_loc_tu_nhien', 2, 'Vì sao bướm sẫm tăng dần ở vùng công nghiệp nước Anh?', 'Thân cây bị bồ hóng làm sẫm màu, bướm sẫm khó bị chim phát hiện nên sống sót và sinh sản nhiều hơn', [['Khói bụi làm bướm sáng chuyển màu sẫm', 'NGHI_CHU_DONG_BIEN_DOI'], ['Bướm sẫm ăn được bồ hóng', 'DOC_BIEU_DO_SAI'], ['Chim chỉ thích ăn bướm sẫm', 'DOC_BIEU_DO_SAI']], 'Thử chế độ "Cây phủ bồ hóng".', 'Chọn lọc tự nhiên giữ lại dạng ngụy trang tốt trên nền sẫm.'),
    Bq('chon_loc_tu_nhien', 3, 'Nếu không khí sạch trở lại, thân cây sáng màu, dự đoán tỉ lệ bướm sẫm sẽ:', 'Giảm dần vì bướm sáng ngụy trang tốt hơn', [['Tăng lên vì bướm sẫm đã thích nghi vĩnh viễn', 'NGHI_CHU_DONG_BIEN_DOI'], ['Giữ nguyên mãi', 'DOC_BIEU_DO_SAI'], ['Biến mất ngay trong 1 thế hệ', 'NGHI_CA_THE_TIEN_HOA']], 'Đặc điểm thích nghi chỉ hợp lí tương đối.', 'Khi môi trường đổi, chọn lọc đổi chiều: bướm sáng lại có lợi.', MP('sach')),
    Bq('chon_loc_nhan_tao', 1, 'Chọn lọc nhân tạo do ai thực hiện?', 'Con người', [['Môi trường tự nhiên', 'NHAM_TU_NHIEN_NHAN_TAO'], ['Chính sinh vật', 'NGHI_CHU_DONG_BIEN_DOI'], ['Vi khuẩn', 'NHAM_TU_NHIEN_NHAN_TAO']], '"Nhân tạo" – do người làm.', 'Con người chọn giữ những biến dị phù hợp nhu cầu của mình.', null),
    Bq('chon_loc_nhan_tao', 2, 'Bắp cải, súp lơ, su hào, cải xoăn đều có nguồn gốc từ cải dại. Đây là kết quả của:', 'Chọn lọc nhân tạo theo các hướng khác nhau', [['Chọn lọc tự nhiên', 'NHAM_TU_NHIEN_NHAN_TAO'], ['Đột biến do con người ăn rau', 'NGHI_KHANG_SINH_GAY_DOT_BIEN'], ['Cây tự thay đổi theo ý muốn', 'NGHI_CHU_DONG_BIEN_DOI']], 'Con người chọn bộ phận nào để ăn?', 'Người chọn giữ cây có lá, hoa, thân to… theo nhu cầu → nhiều giống khác nhau.', null),
    Bq('chon_loc_nhan_tao', 3, 'Điểm khác nhau chính giữa chọn lọc tự nhiên và chọn lọc nhân tạo là:', 'Tự nhiên giữ biến dị có lợi cho sinh vật; nhân tạo giữ biến dị có lợi cho con người', [['Chọn lọc nhân tạo không cần biến dị', 'NHAM_TU_NHIEN_NHAN_TAO'], ['Chọn lọc tự nhiên chỉ xảy ra ở vật nuôi', 'NHAM_TU_NHIEN_NHAN_TAO'], ['Hai quá trình giống hệt nhau', 'NHAM_TU_NHIEN_NHAN_TAO']], 'Lợi ích cho ai?', 'Khác ở tác nhân chọn lọc và đối tượng được hưởng lợi.', null),
    Bq('bien_di_nguyen_lieu', 1, 'Nguyên liệu của chọn lọc tự nhiên là:', 'Các biến dị di truyền có sẵn trong quần thể', [['Những thay đổi do tập luyện', 'NGHI_CHU_DONG_BIEN_DOI'], ['Thức ăn của sinh vật', 'DOC_BIEU_DO_SAI'], ['Mong muốn của sinh vật', 'NGHI_CHU_DONG_BIEN_DOI']], 'Chọn lọc cần "có gì đó để chọn".', 'Chọn lọc tự nhiên tác động lên biến dị di truyền (đột biến, biến dị tổ hợp).'),
    Bq('bien_di_nguyen_lieu', 2, 'Vì sao dùng kháng sinh lâu ngày làm vi khuẩn kháng thuốc tăng?', 'Kháng sinh diệt vi khuẩn không kháng, vi khuẩn vốn mang gene kháng sống sót và sinh sản', [['Kháng sinh tạo ra gene kháng trong vi khuẩn', 'NGHI_KHANG_SINH_GAY_DOT_BIEN'], ['Vi khuẩn cố gắng học cách chống thuốc', 'NGHI_CHU_DONG_BIEN_DOI'], ['Kháng sinh làm vi khuẩn to ra', 'DOC_BIEU_DO_SAI']], 'Thử mô phỏng vi khuẩn.', 'Gene kháng có sẵn do đột biến ngẫu nhiên; kháng sinh chỉ chọn lọc chúng.', { moTa: 'Thử dùng kháng sinh', thamSo: { phan: 'vi_khuan' } }),
    Bq('bien_di_nguyen_lieu', 3, 'Lời khuyên nào giúp hạn chế vi khuẩn kháng thuốc?', 'Chỉ dùng kháng sinh khi có chỉ định của bác sĩ, dùng đủ liều, đủ thời gian', [['Tự mua kháng sinh uống khi cảm nhẹ', 'NGHI_KHANG_SINH_GAY_DOT_BIEN'], ['Dừng thuốc ngay khi thấy đỡ', 'NGHI_KHANG_SINH_GAY_DOT_BIEN'], ['Dùng thật nhiều loại kháng sinh cùng lúc mọi lúc', 'NGHI_KHANG_SINH_GAY_DOT_BIEN']], 'Giảm áp lực chọn lọc.', 'Dùng kháng sinh đúng cách giảm cơ hội chọn lọc vi khuẩn kháng thuốc.', { moTa: 'Thử dùng kháng sinh', thamSo: { phan: 'vi_khuan' } }),
    Bq('thich_nghi', 1, 'Màu sắc ngụy trang của bướm sâu đo là ví dụ về:', 'Đặc điểm thích nghi', [['Chọn lọc nhân tạo', 'NHAM_TU_NHIEN_NHAN_TAO'], ['Đột biến NST', 'NGHI_KHANG_SINH_GAY_DOT_BIEN'], ['Sinh vật tự thay đổi', 'NGHI_CHU_DONG_BIEN_DOI']], 'Giúp sống sót.', 'Màu ngụy trang giúp bướm tránh kẻ thù – đặc điểm thích nghi.'),
    Bq('thich_nghi', 2, 'Đặc điểm thích nghi được hình thành nhờ:', 'Chọn lọc tự nhiên tích luỹ các biến dị di truyền có lợi qua nhiều thế hệ', [['Sinh vật chủ động thay đổi trong đời sống', 'NGHI_CHU_DONG_BIEN_DOI'], ['Môi trường trực tiếp tạo ra đặc điểm mới', 'NGHI_KHANG_SINH_GAY_DOT_BIEN'], ['Một lần đột biến duy nhất', 'NGHI_CA_THE_TIEN_HOA']], 'Biến dị + chọn lọc + thời gian.', 'Thích nghi hình thành qua chọn lọc tích luỹ nhiều thế hệ.'),
    Bq('thich_nghi', 3, 'Vì sao nói đặc điểm thích nghi chỉ hợp lí tương đối?', 'Vì khi môi trường thay đổi, đặc điểm đang có lợi có thể trở nên bất lợi', [['Vì sinh vật luôn thích nghi hoàn hảo', 'NGHI_CHU_DONG_BIEN_DOI'], ['Vì đặc điểm thích nghi không di truyền', 'NGHI_CA_THE_TIEN_HOA'], ['Vì chỉ con người mới thích nghi được', 'NHAM_TU_NHIEN_NHAN_TAO']], 'Bướm sẫm trên cây sạch thì sao?', 'Bướm sẫm có lợi trên cây bồ hóng nhưng bất lợi trên cây sạch.', MP('sach')),
    Bq('vi_du_thuc_te', 1, 'Ví dụ nào là kết quả của chọn lọc tự nhiên?', 'Vi khuẩn kháng thuốc kháng sinh ngày càng nhiều', [['Các giống chó cảnh khác nhau', 'NHAM_TU_NHIEN_NHAN_TAO'], ['Giống lúa năng suất cao', 'NHAM_TU_NHIEN_NHAN_TAO'], ['Gà công nghiệp lớn nhanh', 'NHAM_TU_NHIEN_NHAN_TAO']], 'Ai chọn lọc?', 'Vi khuẩn kháng thuốc là kết quả chọn lọc tự nhiên (môi trường có kháng sinh).', { moTa: 'Thử dùng kháng sinh', thamSo: { phan: 'vi_khuan' } }),
    Bq('vi_du_thuc_te', 2, 'Sâu hại ngày càng kháng thuốc trừ sâu khi phun thuốc liên tục. Giải thích đúng là:', 'Thuốc diệt sâu không kháng, sâu mang gene kháng có sẵn sống sót và sinh sản', [['Thuốc làm sâu sinh ra gene kháng', 'NGHI_KHANG_SINH_GAY_DOT_BIEN'], ['Sâu tập quen dần với thuốc', 'NGHI_CHU_DONG_BIEN_DOI'], ['Con người chọn giữ sâu kháng thuốc', 'NHAM_TU_NHIEN_NHAN_TAO']], 'Giống vi khuẩn kháng thuốc.', 'Phun thuốc là áp lực chọn lọc, giữ lại sâu kháng có sẵn.'),
    Bq('vi_du_thuc_te', 3, 'Hươu cao cổ có cổ dài. Giải thích theo chọn lọc tự nhiên là:', 'Trong quần thể có con cổ dài, cổ ngắn; con cổ dài kiếm ăn tốt hơn nên sống sót, sinh sản nhiều, đặc điểm được tích luỹ', [['Hươu vươn cổ nhiều nên cổ dài ra và truyền cho con', 'NGHI_CHU_DONG_BIEN_DOI'], ['Môi trường làm cổ hươu dài ra ngay lập tức', 'NGHI_CA_THE_TIEN_HOA'], ['Con người chọn hươu cổ dài', 'NHAM_TU_NHIEN_NHAN_TAO']], 'Biến dị có sẵn + chọn lọc.', 'Chọn lọc giữ lại biến dị cổ dài có sẵn; vươn cổ không làm thay đổi gene.', null)
  ].map((c, i) => Object.assign(cau(c), { ma: 'm10-' + (i + 1) }));

  /* ---------- 6. Đăng ký ---------- */

  /* ---------- Thử thách trong mô phỏng ---------- */
  const datLaiRung = () => { dungChoi(); tt.moiTruong = 'sach'; tt.theHe = 1; taoQuanThe(0.1); tt.lichSu = [tiLeSam()]; tt.doiMT = [{ theHe: 1, mt: 'sach' }]; ve(); };
  const THU_THACH = [
    { ma: 'm10-tt1', kyNang: 'chon_loc_tu_nhien', mucDo: 2, de: 'Quần thể bắt đầu với khoảng 10% bướm sẫm. Hãy làm cho tỉ lệ bướm sẫm vượt 80%.', goiY: 'Đổi môi trường sang "Cây phủ bồ hóng", rồi săn bướm hoặc dùng chim tự động.', giaiThich: 'Trên nền sẫm, bướm sẫm ít bị chim phát hiện, sống sót và sinh sản nhiều hơn.',
      batDau: datLaiRung,
      kiemTra() { const p = tiLeSam(); return p > 80 ? { dat: true, phanHoi: `Tỉ lệ bướm sẫm: ${p}%.` } : { dat: false, phanHoi: `Tỉ lệ bướm sẫm mới ${p}%.` }; },
      giaiMau() { tt.buom.forEach((b) => (b.sam = true)); ve(); } },
    { ma: 'm10-tt2', kyNang: 'thich_nghi', mucDo: 3, de: 'Đưa tỉ lệ bướm sẫm lên trên 80%, sau đó đổi lại môi trường sao cho tỉ lệ bướm sẫm giảm xuống dưới 30%.', goiY: 'Đặc điểm thích nghi chỉ hợp lí tương đối – khi môi trường đổi, chọn lọc đổi chiều.', giaiThich: 'Khi không khí sạch trở lại, bướm sáng lại có lợi nên tỉ lệ bướm sẫm giảm.',
      batDau: datLaiRung,
      kiemTra() { const max = Math.max(...tt.lichSu), cuoi = tt.lichSu[tt.lichSu.length - 1]; if (max <= 80) return { dat: false, phanHoi: 'Tỉ lệ bướm sẫm chưa từng vượt 80%.' }; return cuoi < 30 && tt.moiTruong === 'sach' ? { dat: true, phanHoi: `Từ ${max}% giảm còn ${cuoi}%.` } : { dat: false, phanHoi: `Tỉ lệ hiện tại ${cuoi}%, cần đổi môi trường sạch và dưới 30%.` }; },
      giaiMau() { tt.lichSu = [10, 85, 20]; tt.moiTruong = 'sach'; ve(); } },
    { ma: 'm10-tt3', kyNang: 'bien_di_nguyen_lieu', mucDo: 2, de: 'Dùng kháng sinh nhiều đợt đến khi vi khuẩn kháng thuốc chiếm trên 90% quần thể.', goiY: 'Bấm "Dùng kháng sinh 1 đợt" nhiều lần.', giaiThich: 'Kháng sinh không tạo gene kháng, chỉ chọn lọc vi khuẩn vốn đã kháng.',
      batDau() { taoVK(); veVK(); },
      kiemTra() { const p = tt.vk.lichSu[tt.vk.lichSu.length - 1]; return p > 90 ? { dat: true, phanHoi: `Vi khuẩn kháng thuốc: ${p}%.` } : { dat: false, phanHoi: `Vi khuẩn kháng thuốc mới ${p}%.` }; },
      giaiMau() { tt.vk.lichSu.push(95); veVK(); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'khai_niem_tien_hoa', ten: 'Khái niệm tiến hoá', moTa: 'Tiến hoá là thay đổi đặc tính di truyền của quần thể' },
      { ma: 'chon_loc_tu_nhien', ten: 'Chọn lọc tự nhiên', moTa: 'Nội dung, ví dụ bướm sâu đo' },
      { ma: 'chon_loc_nhan_tao', ten: 'Chọn lọc nhân tạo', moTa: 'Con người chọn lọc, tạo giống' },
      { ma: 'bien_di_nguyen_lieu', ten: 'Biến dị là nguyên liệu', moTa: 'Biến dị di truyền có sẵn, vi khuẩn kháng thuốc' },
      { ma: 'thich_nghi', ten: 'Đặc điểm thích nghi', moTa: 'Hình thành, tính tương đối' },
      { ma: 'doc_du_lieu', ten: 'Đọc dữ liệu', moTa: 'Tính tỉ lệ, đọc xu hướng từ bảng/biểu đồ' },
      { ma: 'vi_du_thuc_te', ten: 'Ví dụ thực tế', moTa: 'Vận dụng giải thích hiện tượng' }
    ],
    maLoi: [
      { ma: 'NGHI_CHU_DONG_BIEN_DOI', ten: 'Nghĩ sinh vật tự thay đổi để thích nghi', giaiThich: 'Sinh vật không tự đổi gene theo ý muốn; chọn lọc giữ lại biến dị có sẵn.', moPhongGoiY: { moTa: 'Thử khu rừng phủ bồ hóng', thamSo: { moiTruong: 'bo_hong' } } },
      { ma: 'NGHI_CA_THE_TIEN_HOA', ten: 'Nghĩ cá thể tiến hoá', giaiThich: 'Quần thể mới là đơn vị tiến hoá; một cá thể không thay đổi gene trong đời nó.', moPhongGoiY: { moTa: 'Quan sát tỉ lệ qua các thế hệ', thamSo: { moiTruong: 'bo_hong' } } },
      { ma: 'NHAM_TU_NHIEN_NHAN_TAO', ten: 'Nhầm chọn lọc tự nhiên và nhân tạo', giaiThich: 'Tự nhiên: môi trường chọn, lợi cho sinh vật; nhân tạo: con người chọn, lợi cho con người.', moPhongGoiY: { moTa: 'Xem bảng so sánh', thamSo: {} } },
      { ma: 'NGHI_KHANG_SINH_GAY_DOT_BIEN', ten: 'Nghĩ tác nhân chọn lọc tạo ra gene mới', giaiThich: 'Kháng sinh, thuốc trừ sâu, bồ hóng không tạo gene kháng; chúng chỉ chọn lọc gene có sẵn.', moPhongGoiY: { moTa: 'Thử dùng kháng sinh', thamSo: { phan: 'vi_khuan' } } },
      { ma: 'DOC_BIEU_DO_SAI', ten: 'Đọc dữ liệu sai', giaiThich: 'So sánh số liệu đầu và cuối, tính % = phần / tổng × 100.', moPhongGoiY: { moTa: 'Xem biểu đồ tỉ lệ bướm', thamSo: { moiTruong: 'bo_hong' } } }
    ],
    phamViKienThuc: 'Tiến hoá: thay đổi đặc tính di truyền của quần thể qua các thế hệ. Chọn lọc tự nhiên (Darwin): cá thể mang biến dị di truyền có lợi sống sót, sinh sản nhiều hơn, biến dị được tích luỹ → đặc điểm thích nghi (hợp lí tương đối). Chọn lọc nhân tạo: con người chọn giữ biến dị có lợi cho mình (ví dụ bắp cải, súp lơ, su hào từ cải dại; các giống chó). Biến dị di truyền là nguyên liệu. Ví dụ: bướm sâu đo bạch dương ở Anh thời công nghiệp; vi khuẩn kháng kháng sinh; sâu kháng thuốc trừ sâu. Không dùng di truyền quần thể định lượng (Hardy–Weinberg). moPhong.thamSo dạng {"moiTruong":"bo_hong"} (sach | bo_hong) hoặc {"phan":"vi_khuan"}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. ti_le_phan_tram: {"soA":30,"tong":120} → "25" (làm tròn 1 chữ số thập phân). xu_huong: {"dayTiLe":[10,25,48,70]} → "tang" | "giam" | "on_dinh" (cuối − đầu > 5 là tăng, < −5 là giảm, còn lại ổn định); lựa chọn đúng chứa chữ "tăng", "giảm" hoặc "ổn định". Các câu khác dùng "khong".',
    loaiKiemChung: ['ti_le_phan_tram', 'xu_huong'],
    veHoc, khiHien: () => K && veRung(),
    moPhongTheo(ts) {
      if (!K) return;
      if (ts && ts.phan === 'vi_khuan') { setTimeout(() => { const el = K.querySelector('#m10-vk'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); T.nhay(el.closest('.the')); }, 300); return; }
      if (ts && MAU[ts.moiTruong] && ts.moiTruong !== tt.moiTruong) { tt.moiTruong = ts.moiTruong; ghiDoiMT(); }
      ve();
    },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_tien_hoa', ten: 'Học trò của Darwin' },
    kiemThu() {
      return [
        { ten: 'Xu hướng: [10,25,48,70] là tăng; [90,40] giảm; [50,52] ổn định', dat: xuHuong([10, 25, 48, 70]) === 'tang' && xuHuong([90, 40]) === 'giam' && xuHuong([50, 52]) === 'on_dinh' },
        { ten: 'Phần trăm 30/120 = 25', dat: phanTram(30, 120) === 25 },
        { ten: 'Chim tự động trên nền bồ hóng làm tăng bướm sẫm (mô phỏng 200 lần)', dat: (() => { let tang = 0; for (let k = 0; k < 200; k++) { let p = 0.1; for (let g = 0; g < 5; g++) { const songSam = p * 0.8, songSang = (1 - p) * 0.25; p = songSam / (songSam + songSang); } if (p > 0.5) tang++; } return tang === 200; })() }
      ];
    }
  });
})();
