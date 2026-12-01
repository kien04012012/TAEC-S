/* =========================================================
   VẬT LÝ 3: KHÚC XẠ ÁNH SÁNG
   Ánh sáng từ không khí vào môi trường có chiết suất n: sin i = n · sin r
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'ly-khuc-xa';
  const MT = { nuoc: { ten: 'Nước', n: 1.33, mau: '#b3e5fc' }, thuy_tinh: { ten: 'Thuỷ tinh', n: 1.5, mau: '#c5cae9' }, kim_cuong: { ten: 'Kim cương', n: 2.42, mau: '#e1f5fe' } };
  const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
  const gocKhucXa = (i, n) => deg(Math.asin(Math.sin(rad(i)) / n));
  const chietSuat = (i, r) => Math.sin(rad(i)) / Math.sin(rad(r));

  const tt = { i: 40, mt: 'nuoc' };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Hiện tượng khúc xạ ánh sáng</h2>
        <p><b>Khúc xạ ánh sáng</b> là hiện tượng tia sáng bị gãy khúc tại mặt phân cách khi truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác.</p>
        <ul><li><b>Góc tới i</b> và <b>góc khúc xạ r</b> đo so với <b>pháp tuyến</b> (đường vuông góc với mặt phân cách), không đo so với mặt phân cách.</li>
          <li>Tia khúc xạ nằm trong mặt phẳng tới, ở bên kia pháp tuyến so với tia tới.</li>
          <li><b>Chiết suất</b> của môi trường: n = sin i / sin r (ánh sáng đi từ không khí vào môi trường). Ánh sáng từ không khí vào nước, thuỷ tinh thì <b>r &lt; i</b>; i = 0° thì tia sáng truyền thẳng.</li></ul></div>
      <div class="the khung-mo-phong"><h2>2. Mô phỏng tia sáng</h2>
        <div class="dieu-khien"><b>Môi trường bên dưới:</b><div class="nhom-nut nho" id="l3-mt">${Object.entries(MT).map(([k, v]) => `<button data-mt="${k}">${v.ten} (n = ${String(v.n).replace('.', ',')})</button>`).join('')}</div></div>
        ${T.thanhTruot('l3-i', 'Góc tới i', 0, 89, 0.5, tt.i, '°')}
        <svg class="mo-phong" id="l3-svg" viewBox="0 0 820 360" role="img" aria-label="Tia sáng khúc xạ qua mặt phân cách"></svg>
        <div id="l3-so"></div><p class="nhan-xet" id="l3-nx"></p></div>
      <div class="the"><h2>3. Hiện tượng thực tế</h2><div class="the-vi-du">
        <div><b>Chiếc đũa "gãy" trong cốc nước</b><br>Ánh sáng từ phần đũa trong nước bị khúc xạ khi ra không khí, mắt nhìn thấy ảnh của đũa ở vị trí cao hơn nên đũa như bị gãy.</div>
        <div><b>Đáy bể nước trông nông hơn</b><br>Do khúc xạ, ảnh của đáy bể nâng lên – cẩn thận khi xuống bể bơi!</div>
        <div><b>Bắt cá bằng xiên</b><br>Người đánh cá có kinh nghiệm phải xiên thấp hơn vị trí nhìn thấy con cá.</div></div></div>`;
    khung.querySelectorAll('[data-mt]').forEach((b) => (b.onclick = () => { tt.mt = b.dataset.mt; ve(); API.ghiHoatDongHoc('doi_moi_truong', MT[tt.mt].ten); }));
    T.ganTruot(khung, 'l3-i', (v) => { tt.i = v; ve(); });
    ve();
  }
  function ve() {
    if (!K) return;
    const m = MT[tt.mt], r = gocKhucXa(tt.i, m.n), O = [410, 180], L = 170;
    K.querySelectorAll('[data-mt]').forEach((b) => b.classList.toggle('chon', b.dataset.mt === tt.mt));
    const toi = [O[0] - L * Math.sin(rad(tt.i)), O[1] - L * Math.cos(rad(tt.i))], kx = [O[0] + L * Math.sin(rad(r)), O[1] + L * Math.cos(rad(r))], px = [O[0] + L * Math.sin(rad(tt.i)), O[1] - L * Math.cos(rad(tt.i))];
    const cung = (g0, g1, R, y, ten) => { const a0 = rad(g0), a1 = rad(g1); return `<path d="M${O[0] + R * Math.sin(a0) * y.s} ${O[1] + R * Math.cos(a0) * y.c} A${R} ${R} 0 0 ${y.q} ${O[0] + R * Math.sin(a1) * y.s} ${O[1] + R * Math.cos(a1) * y.c}" fill="none" stroke="#6a1b9a"/><text x="${O[0] + (R + 14) * Math.sin(rad((g0 + g1) / 2)) * y.s}" y="${O[1] + (R + 14) * Math.cos(rad((g0 + g1) / 2)) * y.c + 4}" font-size="13" font-weight="700" fill="#6a1b9a" text-anchor="middle">${ten}</text>`; };
    K.querySelector('#l3-svg').innerHTML = `<rect x="0" y="0" width="820" height="180" fill="#fafafa"/><rect x="0" y="180" width="820" height="180" fill="${m.mau}"/>
      <text x="20" y="30" font-size="14" fill="#607d8b">Không khí (n = 1)</text><text x="20" y="345" font-size="14" fill="#37474f">${m.ten} (n = ${String(m.n).replace('.', ',')})</text>
      <line x1="410" y1="10" x2="410" y2="350" stroke="#78909c" stroke-dasharray="6 4"/><text x="416" y="22" font-size="12" fill="#78909c">pháp tuyến</text>
      <line x1="${toi[0]}" y1="${toi[1]}" x2="${O[0]}" y2="${O[1]}" stroke="#e53935" stroke-width="4"/>
      <line x1="${O[0]}" y1="${O[1]}" x2="${px[0]}" y2="${px[1]}" stroke="#e53935" stroke-width="1.5" opacity=".35"/>
      <line x1="${O[0]}" y1="${O[1]}" x2="${kx[0]}" y2="${kx[1]}" stroke="#e53935" stroke-width="4"/>
      ${tt.i > 2 ? cung(0, tt.i, 50, { s: -1, c: -1, q: 0 }, 'i') : ''}${r > 2 ? cung(0, r, 50, { s: 1, c: 1, q: 0 }, 'r') : ''}
      <text x="${toi[0] - 10}" y="${toi[1] - 6}" font-size="12" fill="#c62828">tia tới</text><text x="${kx[0] + 6}" y="${kx[1]}" font-size="12" fill="#c62828">tia khúc xạ</text>`;
    K.querySelector('#l3-so').innerHTML = T.bangSo([['Góc tới i', T.soVN(tt.i, 1) + '°'], ['Góc khúc xạ r', T.soVN(r, 1) + '°'], ['sin i / sin r', tt.i > 0 ? T.soVN(chietSuat(tt.i, r), 2) : '—'], ['Độ lệch i − r', T.soVN(tt.i - r, 1) + '°']]);
    K.querySelector('#l3-nx').innerHTML = tt.i === 0 ? 'Tia tới vuông góc với mặt phân cách (i = 0°) nên tia sáng <b>truyền thẳng</b>, không bị gãy khúc.' : `Ánh sáng đi từ không khí vào ${m.ten.toLowerCase()} (chiết quang hơn) nên <b>r &lt; i</b>: tia khúc xạ lệch lại gần pháp tuyến. Tỉ số sin i / sin r luôn bằng chiết suất n = ${String(m.n).replace('.', ',')}.`;
  }

  function kiemChung(cau, d) {
    const n = (k) => +d[k];
    switch (cau.kiemChung.loai) {
      case 'goc_khuc_xa': return n('n') >= 1 ? T.kiemSo(cau, gocKhucXa(n('i'), n('n')), '°') : { hopLe: false, lyDo: 'Chiết suất phải ≥ 1' };
      case 'chiet_suat': return T.kiemSo(cau, chietSuat(n('i'), n('r')), '');
      case 'goc_toi': return T.kiemSo(cau, deg(Math.asin(n('n') * Math.sin(rad(n('r'))))), '°');
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }
  const MP = (mt, i) => ({ moTa: 'Xem tia sáng vào ' + MT[mt].ten.toLowerCase(), thamSo: { moiTruong: mt, i } });
  function taoCauHoi(kyNang, mucDo) {
    const mt = T.chon(Object.keys(MT)), M = MT[mt];
    switch (kyNang) {
      case 'tinh_goc': {
        if (mucDo === 1) { const i = T.chon([20, 30, 40, 50, 60]); const r = gocKhucXa(i, M.n); return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Chiếu tia sáng từ không khí vào ${M.ten.toLowerCase()} với góc tới ${i}°. Góc khúc xạ có thể là:`, dung: T.soVN(r, 1) + '°', sai: [[i + '°', 'NGHI_R_LON_HON'], [T.soVN(i + 12, 0) + '°', 'NGHI_R_LON_HON'], [T.soVN(90 - r, 0) + '°', 'NHAM_GOC_VOI_MAT'], ['0°', 'NHAM_CHIEU_TIA']], goiY: 'Vào môi trường chiết quang hơn thì r < i.', giaiThich: `r ≈ ${T.soVN(r, 1)}° < ${i}°.`, moPhong: MP(mt, i), kiemChung: { loai: 'goc_khuc_xa', duLieu: { i, n: M.n }, giaTri: String(Math.round(r * 1000) / 1000) } }); }
        const i = T.chon([30, 45, 60, 70]), e = gocKhucXa(i, M.n);
        return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Tia sáng đi từ không khí vào ${M.ten.toLowerCase()} (n = ${String(M.n).replace('.', ',')}) với góc tới ${i}°. Góc khúc xạ bằng bao nhiêu (làm tròn 1 chữ số thập phân)?`, e, d: 1, donVi: '°', nhieu: [[i / M.n, 'NHAM_SIN_GOC'], [90 - e, 'NHAM_GOC_VOI_MAT'], [deg(Math.asin(Math.min(1, Math.sin(rad(i)) * M.n * 0.6))), 'NGHI_R_LON_HON'], [i, 'NGHI_R_LON_HON']], goiY: 'sin r = sin i / n.', giaiThich: `sin r = sin ${i}° / ${String(M.n).replace('.', ',')} → r ≈ ${T.soVN(e, 1)}°.`, moPhong: MP(mt, i), kiemChung: { loai: 'goc_khuc_xa', duLieu: { i, n: M.n } } });
      }
      case 'chiet_suat': {
        const i = T.chon([30, 45, 60]), r = gocKhucXa(i, M.n), rr = Math.round(r * 10) / 10, e = chietSuat(i, rr);
        return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Chiếu tia sáng từ không khí vào một chất lỏng/rắn trong suốt với góc tới ${i}°, đo được góc khúc xạ ${T.soVN(rr, 1)}°. Chiết suất của môi trường đó là (làm tròn 2 chữ số):`, e, d: 2, donVi: '', nhieu: [[i / rr, 'NHAM_SIN_GOC'], [1 / e, 'NHAM_CHIEU_TIA'], [Math.cos(rad(i)) / Math.cos(rad(rr)), 'NHAM_GOC_VOI_MAT'], [e + 0.4, 'NHAM_SIN_GOC']], goiY: 'n = sin i / sin r.', giaiThich: `n = sin ${i}° / sin ${T.soVN(rr, 1)}° ≈ ${T.soVN(e)} → đó là ${M.ten.toLowerCase()}.`, moPhong: MP(mt, i), kiemChung: { loai: 'chiet_suat', duLieu: { i, r: rr } } });
      }
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'l3-', [
    ['hien_tuong', 1, 'Hiện tượng khúc xạ ánh sáng là:', 'Tia sáng bị gãy khúc tại mặt phân cách khi truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác', [['Tia sáng bị hắt trở lại môi trường cũ', 'NHAM_CHIEU_TIA'], ['Tia sáng truyền thẳng qua mọi môi trường', 'NGHI_R_LON_HON'], ['Tia sáng bị hấp thụ hoàn toàn', 'NHAM_CHIEU_TIA']], 'Phân biệt với phản xạ.', 'Khúc xạ: tia sáng đi sang môi trường mới và đổi hướng.'],
    ['hien_tuong', 2, 'Chiếc đũa cắm nghiêng trong cốc nước trông như bị gãy tại mặt nước là do:', 'Hiện tượng khúc xạ ánh sáng', [['Hiện tượng phản xạ ánh sáng', 'NHAM_CHIEU_TIA'], ['Đũa bị nước làm cong', 'NHAM_CHIEU_TIA'], ['Ánh sáng truyền thẳng', 'NGHI_R_LON_HON']], 'Ánh sáng đi từ nước ra không khí.', 'Ánh sáng từ đũa trong nước bị khúc xạ khi ra không khí.'],
    ['hien_tuong', 3, 'Vì sao nhìn từ trên bờ, đáy bể bơi trông nông hơn thực tế?', 'Vì ánh sáng từ đáy bể bị khúc xạ khi ra không khí, mắt thấy ảnh của đáy ở vị trí cao hơn', [['Vì nước làm đáy bể nâng lên', 'NHAM_CHIEU_TIA'], ['Vì ánh sáng phản xạ trên mặt nước', 'NHAM_CHIEU_TIA'], ['Vì mắt nhìn nhầm màu nước', 'NHAM_CHIEU_TIA']], 'Mắt nhìn ảnh theo đường kéo dài của tia ló.', 'Do khúc xạ, ảnh của đáy bể nằm cao hơn đáy thật.'],
    ['phap_tuyen_goc', 1, 'Góc tới là góc tạo bởi:', 'Tia tới và pháp tuyến tại điểm tới', [['Tia tới và mặt phân cách', 'NHAM_GOC_VOI_MAT'], ['Tia tới và tia khúc xạ', 'NHAM_GOC_VOI_MAT'], ['Pháp tuyến và mặt phân cách', 'NHAM_GOC_VOI_MAT']], 'Luôn đo so với pháp tuyến.', 'Góc tới i = góc giữa tia tới và pháp tuyến.'],
    ['phap_tuyen_goc', 2, 'Tia tới hợp với mặt nước một góc 30°. Góc tới bằng:', '60°', [['30°', 'NHAM_GOC_VOI_MAT'], ['90°', 'NHAM_GOC_VOI_MAT'], ['120°', 'NHAM_GOC_VOI_MAT']], 'Pháp tuyến vuông góc với mặt nước.', 'i = 90° − 30° = 60°.'],
    ['phap_tuyen_goc', 3, 'Khi góc tới i = 0°, tia sáng đi từ không khí vào nước sẽ:', 'Truyền thẳng, không bị gãy khúc', [['Bị gãy khúc mạnh nhất', 'NGHI_R_LON_HON'], ['Bị phản xạ hoàn toàn', 'NHAM_CHIEU_TIA'], ['Không đi vào nước', 'NHAM_CHIEU_TIA']], 'Tia tới trùng pháp tuyến.', 'i = 0° thì r = 0°: tia sáng truyền thẳng.'],
    ['dinh_luat', 1, 'Khi ánh sáng truyền từ không khí vào nước (góc tới khác 0°), góc khúc xạ:', 'Nhỏ hơn góc tới', [['Lớn hơn góc tới', 'NGHI_R_LON_HON'], ['Bằng góc tới', 'NGHI_R_LON_HON'], ['Luôn bằng 90°', 'NHAM_GOC_VOI_MAT']], 'Nước chiết quang hơn không khí.', 'Vào môi trường chiết quang hơn: r < i.'],
    ['dinh_luat', 2, 'Tia khúc xạ nằm ở đâu so với tia tới?', 'Trong mặt phẳng tới, ở bên kia pháp tuyến so với tia tới', [['Cùng phía pháp tuyến với tia tới', 'NHAM_CHIEU_TIA'], ['Nằm trên mặt phân cách', 'NHAM_GOC_VOI_MAT'], ['Ngoài mặt phẳng tới', 'NHAM_CHIEU_TIA']], 'Xem mô phỏng.', 'Tia khúc xạ nằm trong mặt phẳng tới, bên kia pháp tuyến.'],
    ['dinh_luat', 3, 'Tăng dần góc tới khi ánh sáng đi từ không khí vào thuỷ tinh thì:', 'Góc khúc xạ cũng tăng nhưng luôn nhỏ hơn góc tới', [['Góc khúc xạ giảm', 'NGHI_R_LON_HON'], ['Góc khúc xạ không đổi', 'NGHI_R_LON_HON'], ['Góc khúc xạ tăng và lớn hơn góc tới', 'NGHI_R_LON_HON']], 'Kéo thanh góc tới trên mô phỏng.', 'r tăng theo i, nhưng r < i.'],
    ['chiet_suat', 1, 'Môi trường nào có chiết suất lớn nhất trong các môi trường sau?', 'Kim cương', [['Không khí', 'NHAM_SIN_GOC'], ['Nước', 'NHAM_SIN_GOC'], ['Thuỷ tinh thường', 'NHAM_SIN_GOC']], 'Kim cương làm ánh sáng lệch rất mạnh.', 'Kim cương n ≈ 2,42 lớn nhất.'],
    ['thuc_te', 1, 'Muốn xiên trúng con cá đang nhìn thấy dưới nước, người đánh cá nên:', 'Xiên thấp hơn vị trí nhìn thấy con cá', [['Xiên đúng vào vị trí nhìn thấy', 'NHAM_CHIEU_TIA'], ['Xiên cao hơn vị trí nhìn thấy', 'NHAM_CHIEU_TIA'], ['Xiên ngang mặt nước', 'NHAM_GOC_VOI_MAT']], 'Ảnh con cá nằm cao hơn con cá thật.', 'Do khúc xạ, ảnh cá cao hơn cá thật nên phải xiên thấp hơn.'],
    ['thuc_te', 2, 'Ánh sáng đi từ không khí vào nước rồi vào thuỷ tinh. Ở mỗi mặt phân cách (góc tới khác 0°), tia sáng:', 'Đều bị khúc xạ, đổi hướng', [['Chỉ khúc xạ ở mặt không khí – nước', 'NHAM_CHIEU_TIA'], ['Không bị khúc xạ vì đều trong suốt', 'NHAM_CHIEU_TIA'], ['Bị phản xạ toàn phần', 'NHAM_CHIEU_TIA']], 'Mỗi cặp môi trường khác chiết suất.', 'Mỗi lần qua mặt phân cách giữa hai môi trường khác chiết suất, tia sáng đều khúc xạ.']
  ], MP('nuoc', 40));

  const dat = (mt, i) => { tt.mt = mt; tt.i = i; if (K) { T.datTruot(K, 'l3-i', i); ve(); } };
  const THU_THACH = [
    { ma: 'l3-tt1', kyNang: 'tinh_goc', mucDo: 3, de: 'Chọn môi trường thuỷ tinh, rồi chỉnh góc tới để góc khúc xạ bằng 30° (sai số không quá 0,5°).', goiY: 'sin i = n · sin 30° = 1,5 × 0,5.', giaiThich: 'sin i = 0,75 → i ≈ 48,6°.',
      batDau() { dat('nuoc', 20); },
      kiemTra() { if (tt.mt !== 'thuy_tinh') return { dat: false, phanHoi: 'Hãy chọn môi trường thuỷ tinh.' }; const r = gocKhucXa(tt.i, MT.thuy_tinh.n); return Math.abs(r - 30) <= 0.5 ? { dat: true, phanHoi: `i = ${T.soVN(tt.i, 1)}° → r = ${T.soVN(r, 1)}°.` } : { dat: false, phanHoi: `Góc khúc xạ đang là ${T.soVN(r, 1)}°.` }; },
      giaiMau() { dat('thuy_tinh', 48.5); } },
    { ma: 'l3-tt2', kyNang: 'phap_tuyen_goc', mucDo: 1, de: 'Chỉnh góc tới để tia sáng đi vào nước mà KHÔNG bị gãy khúc.', goiY: 'Tia tới trùng với pháp tuyến.', giaiThich: 'i = 0°: tia sáng truyền thẳng.',
      batDau() { dat('nuoc', 40); },
      kiemTra() { return tt.i === 0 ? { dat: true, phanHoi: 'i = 0° → r = 0°.' } : { dat: false, phanHoi: `Góc tới đang là ${T.soVN(tt.i, 1)}°.` }; },
      giaiMau() { dat('nuoc', 0); } },
    { ma: 'l3-tt3', kyNang: 'chiet_suat', mucDo: 2, de: 'Đặt góc tới 60°, rồi chọn môi trường làm tia sáng bị lệch khỏi phương ban đầu nhiều nhất.', goiY: 'Chiết suất càng lớn, tia khúc xạ càng lệch về gần pháp tuyến.', giaiThich: 'Kim cương có chiết suất lớn nhất (2,42) nên độ lệch i − r lớn nhất.',
      batDau() { dat('nuoc', 30); },
      kiemTra() { if (tt.i !== 60) return { dat: false, phanHoi: 'Góc tới chưa bằng 60°.' }; return tt.mt === 'kim_cuong' ? { dat: true, phanHoi: `Độ lệch ${T.soVN(60 - gocKhucXa(60, 2.42), 1)}°.` } : { dat: false, phanHoi: `Độ lệch với ${MT[tt.mt].ten.toLowerCase()} là ${T.soVN(60 - gocKhucXa(60, MT[tt.mt].n), 1)}° – chưa lớn nhất.` }; },
      giaiMau() { dat('kim_cuong', 60); } }
  ];
  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'hien_tuong', ten: 'Hiện tượng khúc xạ', moTa: 'Nhận biết, giải thích hiện tượng' },
      { ma: 'phap_tuyen_goc', ten: 'Pháp tuyến và các góc', moTa: 'Xác định góc tới, góc khúc xạ' },
      { ma: 'dinh_luat', ten: 'Đặc điểm tia khúc xạ', moTa: 'r < i khi vào môi trường chiết quang hơn' },
      { ma: 'chiet_suat', ten: 'Chiết suất', moTa: 'n = sin i / sin r' },
      { ma: 'tinh_goc', ten: 'Tính góc', moTa: 'Tính góc khúc xạ từ i và n' },
      { ma: 'thuc_te', ten: 'Vận dụng thực tế', moTa: 'Đũa gãy, đáy bể nông, xiên cá' }
    ],
    maLoi: [
      { ma: 'NHAM_GOC_VOI_MAT', ten: 'Đo góc so với mặt phân cách', giaiThich: 'Góc tới, góc khúc xạ đo so với pháp tuyến, không phải mặt phân cách.', moPhongGoiY: { moTa: 'Xem pháp tuyến và các góc', thamSo: { moiTruong: 'nuoc', i: 40 } } },
      { ma: 'NGHI_R_LON_HON', ten: 'Nghĩ góc khúc xạ lớn hơn góc tới', giaiThich: 'Từ không khí vào nước, thuỷ tinh: r < i.', moPhongGoiY: { moTa: 'So sánh i và r', thamSo: { moiTruong: 'thuy_tinh', i: 50 } } },
      { ma: 'NHAM_SIN_GOC', ten: 'Chia góc thay vì chia sin', giaiThich: 'n = sin i / sin r, không phải i / r.', moPhongGoiY: { moTa: 'Xem tỉ số sin i / sin r', thamSo: { moiTruong: 'nuoc', i: 60 } } },
      { ma: 'NHAM_CHIEU_TIA', ten: 'Nhầm khúc xạ với phản xạ / sai chiều tia', giaiThich: 'Khúc xạ: tia sáng đi sang môi trường kia; phản xạ: hắt trở lại.', moPhongGoiY: { moTa: 'Xem tia tới, tia khúc xạ', thamSo: { moiTruong: 'nuoc', i: 40 } } }
    ],
    phamViKienThuc: 'Hiện tượng khúc xạ ánh sáng; pháp tuyến, góc tới i, góc khúc xạ r (đo so với pháp tuyến); ánh sáng từ không khí vào nước/thuỷ tinh: r < i, i = 0° thì truyền thẳng; chiết suất n = sin i / sin r (từ không khí vào môi trường): nước 1,33, thuỷ tinh 1,5, kim cương 2,42. Hiện tượng thực tế: đũa gãy, đáy bể nông, xiên cá. Góc làm tròn 1 chữ số thập phân. moPhong.thamSo dạng {"moiTruong":"nuoc","i":40} (nuoc | thuy_tinh | kim_cuong).',
    quyUocKiemChung: 'duLieu là chuỗi JSON. goc_khuc_xa: {"i":30,"n":1.5} → góc khúc xạ (độ), ví dụ "19.47". chiet_suat: {"i":45,"r":32} → sin i / sin r. goc_toi: {"n":1.5,"r":30} → góc tới (độ). giaTri là số (dấu chấm thập phân); lựa chọn đúng chứa số đó (làm tròn 1 chữ số, sai số 1%).',
    loaiKiemChung: ['goc_khuc_xa', 'chiet_suat', 'goc_toi'],
    veHoc, moPhongTheo(ts) { dat(MT[ts.moiTruong] ? ts.moiTruong : 'nuoc', Math.max(0, Math.min(89, +ts.i || 40))); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_khuc_xa', ten: 'Thợ săn tia sáng' },
    kiemThu() { return [{ ten: 'i = 30°, n = 1,5 → r ≈ 19,47°', dat: Math.abs(gocKhucXa(30, 1.5) - 19.47) < 0.01 }]; }
  });
})();
