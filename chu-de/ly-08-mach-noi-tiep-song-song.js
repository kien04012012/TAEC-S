/* =========================================================
   VẬT LÝ 8: ĐOẠN MẠCH NỐI TIẾP, SONG SONG
   Nối tiếp: R = R1 + R2, I như nhau, U = U1 + U2.   Song song: 1/R = 1/R1 + 1/R2, U như nhau, I = I1 + I2.
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'ly-mach-noi-tiep-song-song';
  const rTD = (kieu, R1, R2) => (kieu === 'noi_tiep' ? R1 + R2 : (R1 * R2) / (R1 + R2));
  function tinhMach(kieu, U, R1, R2, thao1) {
    if (kieu === 'noi_tiep') { if (thao1) return { R: Infinity, I: 0, I1: 0, I2: 0, U1: 0, U2: 0 }; const R = R1 + R2, I = U / R; return { R, I, I1: I, I2: I, U1: I * R1, U2: I * R2 }; }
    const I2 = U / R2, I1 = thao1 ? 0 : U / R1; return { R: thao1 ? R2 : rTD('song_song', R1, R2), I: I1 + I2, I1, I2, U1: thao1 ? 0 : U, U2: U };
  }

  const tt = { kieu: 'noi_tiep', U: 12, R1: 10, R2: 20, thao1: false };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Hai cách mắc điện trở</h2>
        <div class="hai-cot-deu"><div><b>Nối tiếp</b><ul><li>Cường độ dòng điện như nhau: I = I₁ = I₂</li><li>U = U₁ + U₂; U₁/U₂ = R₁/R₂</li><li>Điện trở tương đương: R<sub>tđ</sub> = R₁ + R₂</li><li>Một đèn hỏng (hở mạch) → đèn kia cũng tắt</li></ul></div>
          <div><b>Song song</b><ul><li>Hiệu điện thế như nhau: U = U₁ = U₂</li><li>I = I₁ + I₂</li><li>1/R<sub>tđ</sub> = 1/R₁ + 1/R₂ (R<sub>tđ</sub> nhỏ hơn mỗi điện trở thành phần)</li><li>Một đèn hỏng → đèn kia vẫn sáng (điện trong nhà mắc song song)</li></ul></div></div></div>
      <div class="the khung-mo-phong"><h2>2. Mô phỏng mạch hai bóng đèn</h2>
        <div class="dieu-khien"><div class="nhom-nut" id="l8-kieu"><button data-kieu="noi_tiep">Mắc nối tiếp</button><button data-kieu="song_song">Mắc song song</button></div><label class="cong-tac"><input type="checkbox" id="l8-thao"> Tháo đèn 1</label></div>
        ${T.thanhTruot('l8-U', 'Hiệu điện thế U', 0, 24, 1, tt.U, 'V')}${T.thanhTruot('l8-R1', 'Điện trở đèn 1 (R₁)', 2, 60, 1, tt.R1, 'Ω')}${T.thanhTruot('l8-R2', 'Điện trở đèn 2 (R₂)', 2, 60, 1, tt.R2, 'Ω')}
        <svg class="mo-phong" id="l8-svg" viewBox="0 0 820 260" role="img" aria-label="Mạch điện hai bóng đèn"></svg>
        <div id="l8-so"></div><p class="nhan-xet" id="l8-nx"></p></div>`;
    khung.querySelectorAll('[data-kieu]').forEach((b) => (b.onclick = () => { tt.kieu = b.dataset.kieu; ve(); API.ghiHoatDongHoc('doi_cach_mac', b.textContent); }));
    khung.querySelector('#l8-thao').onchange = (e) => { tt.thao1 = e.target.checked; ve(); API.ghiHoatDongHoc('thao_den', tt.kieu); };
    ['U', 'R1', 'R2'].forEach((k) => T.ganTruot(khung, 'l8-' + k, (v) => { tt[k] = v; ve(); }));
    ve();
  }
  function ve() {
    if (!K) return;
    K.querySelectorAll('[data-kieu]').forEach((b) => b.classList.toggle('chon', b.dataset.kieu === tt.kieu));
    const m = tinhMach(tt.kieu, tt.U, tt.R1, tt.R2, tt.thao1);
    const den = (x, y, I, ten, thao) => { const sang = Math.min(1, I / 1); return thao ? `<circle cx="${x}" cy="${y}" r="18" fill="none" stroke="#bdbdbd" stroke-dasharray="4 3"/><text x="${x}" y="${y + 40}" text-anchor="middle" font-size="12" fill="#9e9e9e">${ten} (đã tháo)</text>` : `<circle cx="${x}" cy="${y}" r="${18 + sang * 14}" fill="rgba(255,235,59,${sang * 0.7})"/><circle cx="${x}" cy="${y}" r="18" fill="${sang > 0.02 ? '#fff59d' : '#eeeeee'}" stroke="#f9a825" stroke-width="2"/><path d="M${x - 7} ${y + 4} l4 -10 l3 8 l3 -8 l4 10" stroke="#795548" fill="none"/><text x="${x}" y="${y + 40}" text-anchor="middle" font-size="12">${ten}: ${T.soVN(I, 2)} A</text>`; };
    let s = `<rect x="60" y="100" width="30" height="60" fill="#fff"/><line x1="60" y1="120" x2="90" y2="120" stroke="#263238" stroke-width="4"/><line x1="66" y1="138" x2="84" y2="138" stroke="#263238" stroke-width="4"/><text x="40" y="134" text-anchor="end" font-size="13">${tt.U} V</text>`;
    if (tt.kieu === 'noi_tiep') s += `<path d="M75 100 V40 H${tt.thao1 ? 300 : 742} M342 40 H742 V220 H75 V160" fill="none" stroke="#455a64" stroke-width="4"/>${den(320, 40, m.I1, 'Đèn 1', tt.thao1)}${den(560, 40, m.I2, 'Đèn 2', false)}`;
    else s += `<path d="M75 100 V40 H740 V220 H75 V160 M300 40 V${tt.thao1 ? 70 : 90} M300 ${tt.thao1 ? 112 : 130} V220 M520 40 V90 M520 130 V220" fill="none" stroke="#455a64" stroke-width="4"/>${den(300, 110, m.I1, 'Đèn 1', tt.thao1)}${den(520, 110, m.I2, 'Đèn 2', false)}`;
    s += `<circle cx="680" cy="220" r="18" fill="#fff" stroke="#1565c0" stroke-width="3"/><text x="680" y="226" text-anchor="middle" font-weight="700" fill="#1565c0">A</text><text x="680" y="254" text-anchor="middle" font-size="12" fill="#1565c0">I = ${T.soVN(m.I, 2)} A</text>`;
    K.querySelector('#l8-svg').innerHTML = s;
    K.querySelector('#l8-so').innerHTML = T.bangSo([['R tương đương', isFinite(m.R) ? T.soVN(m.R, 2) + ' Ω' : 'hở mạch'], ['I mạch chính', T.soVN(m.I, 3) + ' A'], ['I₁ / I₂', T.soVN(m.I1, 3) + ' / ' + T.soVN(m.I2, 3) + ' A'], ['U₁ / U₂', T.soVN(m.U1, 2) + ' / ' + T.soVN(m.U2, 2) + ' V']]);
    K.querySelector('#l8-nx').innerHTML = tt.kieu === 'noi_tiep' ? (tt.thao1 ? 'Tháo đèn 1 làm <b>hở mạch</b>: không có dòng điện, đèn 2 cũng tắt.' : `Mạch nối tiếp: dòng điện qua hai đèn <b>bằng nhau</b>; hiệu điện thế chia theo tỉ lệ điện trở (U₁/U₂ = R₁/R₂ = ${T.soVN(tt.R1 / tt.R2)}).`) : (tt.thao1 ? 'Tháo đèn 1, <b>đèn 2 vẫn sáng</b> vì vẫn được nối với nguồn.' : `Mạch song song: hai đèn có <b>cùng hiệu điện thế</b> ${tt.U} V; R<sub>tđ</sub> = ${T.soVN(m.R, 2)} Ω nhỏ hơn cả R₁ và R₂.`);
  }

  function kiemChung(cau, d) {
    const n = (k) => +d[k], kieu = d.kieu;
    switch (cau.kiemChung.loai) {
      case 'rtd': return ['noi_tiep', 'song_song'].includes(kieu) ? T.kiemSo(cau, rTD(kieu, n('R1'), n('R2')), 'Ω') : { hopLe: false, lyDo: 'Thiếu kiểu mắc' };
      case 'cuong_do_mach': return T.kiemSo(cau, tinhMach(kieu, n('U'), n('R1'), n('R2')).I, 'A');
      case 'hieu_dien_the_1': return T.kiemSo(cau, tinhMach(kieu, n('U'), n('R1'), n('R2')).U1, 'V');
      case 'cuong_do_1': return T.kiemSo(cau, tinhMach(kieu, n('U'), n('R1'), n('R2')).I1, 'A');
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }
  const MP = (kieu) => ({ moTa: 'Mắc ' + (kieu === 'noi_tiep' ? 'nối tiếp' : 'song song') + ' trên mô phỏng', thamSo: { kieu } });
  const cauSo = (o) => T.cauSo(Object.assign({ chuDe: ID }, o));
  function taoCauHoi(kyNang, mucDo) {
    const [R1, R2] = T.chon([[10, 20], [6, 12], [4, 12], [20, 30], [15, 30], [10, 40]]), U = T.chon([6, 12, 24]);
    switch (kyNang) {
      case 'rtd_nt': { const e = R1 + R2; return cauSo({ kyNang, mucDo, noiDung: `Hai điện trở R₁ = ${R1} Ω và R₂ = ${R2} Ω mắc nối tiếp. Điện trở tương đương của đoạn mạch là:`, e, d: 2, donVi: 'Ω', nhieu: [[rTD('song_song', R1, R2), 'CONG_DIEN_TRO_SONG_SONG'], [R1 * R2, 'CONG_DIEN_TRO_SONG_SONG'], [R2 - R1, 'CONG_DIEN_TRO_SONG_SONG'], [(R1 + R2) / 2, 'CONG_DIEN_TRO_SONG_SONG']], goiY: 'Nối tiếp: R = R₁ + R₂.', giaiThich: `R = ${R1} + ${R2} = ${e} Ω.`, moPhong: MP('noi_tiep'), kiemChung: { loai: 'rtd', duLieu: { kieu: 'noi_tiep', R1, R2 } } }); }
      case 'rtd_ss': { const e = rTD('song_song', R1, R2); return cauSo({ kyNang, mucDo, noiDung: `Hai điện trở R₁ = ${R1} Ω và R₂ = ${R2} Ω mắc song song. Điện trở tương đương của đoạn mạch là:`, e, d: 2, donVi: 'Ω', nhieu: [[R1 + R2, 'CONG_DIEN_TRO_SONG_SONG'], [(R1 + R2) / 2, 'NGHI_SONG_SONG_TANG_R'], [1 / R1 + 1 / R2, 'CONG_DIEN_TRO_SONG_SONG'], [R1 * R2, 'CONG_DIEN_TRO_SONG_SONG']], goiY: 'Song song: R = R₁·R₂ / (R₁ + R₂).', giaiThich: `R = ${R1}·${R2} / (${R1} + ${R2}) = ${T.soVN(e)} Ω.`, moPhong: MP('song_song'), kiemChung: { loai: 'rtd', duLieu: { kieu: 'song_song', R1, R2 } } }); }
      case 'tinh_I_U': {
        const kieu = mucDo === 1 ? 'noi_tiep' : T.chon(['noi_tiep', 'song_song']), m = tinhMach(kieu, U, R1, R2);
        if (mucDo === 3 && kieu === 'noi_tiep') return cauSo({ kyNang, mucDo, noiDung: `Mắc nối tiếp R₁ = ${R1} Ω và R₂ = ${R2} Ω vào hiệu điện thế ${U} V. Hiệu điện thế giữa hai đầu R₁ là:`, e: m.U1, d: 2, donVi: 'V', nhieu: [[U, 'NHAM_I_U_NOI_TIEP'], [m.U2, 'NHAM_I_U_NOI_TIEP'], [U / 2, 'NHAM_I_U_NOI_TIEP'], [U / R1, 'NHAM_I_U_NOI_TIEP']], goiY: 'Tính I chung rồi U₁ = I·R₁.', giaiThich: `I = ${U}/${R1 + R2} A; U₁ = I·${R1} = ${T.soVN(m.U1)} V.`, moPhong: MP(kieu), kiemChung: { loai: 'hieu_dien_the_1', duLieu: { kieu, U, R1, R2 } } });
        if (mucDo === 3) return cauSo({ kyNang, mucDo, noiDung: `Mắc song song R₁ = ${R1} Ω và R₂ = ${R2} Ω vào hiệu điện thế ${U} V. Cường độ dòng điện qua R₁ là:`, e: m.I1, d: 2, donVi: 'A', nhieu: [[m.I, 'NHAM_I_U_NOI_TIEP'], [m.I2, 'NHAM_I_U_NOI_TIEP'], [U / (R1 + R2), 'CONG_DIEN_TRO_SONG_SONG'], [m.I / 2, 'NHAM_I_U_NOI_TIEP']], goiY: 'Song song: U₁ = U, I₁ = U / R₁.', giaiThich: `I₁ = ${U}/${R1} = ${T.soVN(m.I1)} A.`, moPhong: MP(kieu), kiemChung: { loai: 'cuong_do_1', duLieu: { kieu, U, R1, R2 } } });
        return cauSo({ kyNang, mucDo, noiDung: `Mắc ${kieu === 'noi_tiep' ? 'nối tiếp' : 'song song'} R₁ = ${R1} Ω và R₂ = ${R2} Ω vào hiệu điện thế ${U} V. Cường độ dòng điện trong mạch chính là:`, e: m.I, d: 2, donVi: 'A', nhieu: [[tinhMach(kieu === 'noi_tiep' ? 'song_song' : 'noi_tiep', U, R1, R2).I, 'CONG_DIEN_TRO_SONG_SONG'], [U / R1, 'NHAM_I_U_NOI_TIEP'], [U * (R1 + R2), 'NHAM_I_U_NOI_TIEP'], [m.I * 2, 'NHAM_I_U_NOI_TIEP']], goiY: 'Tính R tương đương rồi I = U / R.', giaiThich: `R = ${T.soVN(m.R)} Ω; I = ${U}/${T.soVN(m.R)} = ${T.soVN(m.I)} A.`, moPhong: MP(kieu), kiemChung: { loai: 'cuong_do_mach', duLieu: { kieu, U, R1, R2 } } });
      }
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'l8-', [
    ['dac_diem_noi_tiep', 1, 'Trong đoạn mạch mắc nối tiếp, đại lượng nào có giá trị như nhau tại mọi điểm?', 'Cường độ dòng điện', [['Hiệu điện thế', 'NHAM_I_U_NOI_TIEP'], ['Điện trở', 'NHAM_I_U_NOI_TIEP'], ['Công suất', 'NHAM_I_U_NOI_TIEP']], 'Dòng điện chỉ có một đường đi.', 'Nối tiếp: I = I₁ = I₂.'],
    ['dac_diem_noi_tiep', 2, 'Hai đèn mắc nối tiếp, một đèn bị đứt dây tóc thì:', 'Đèn còn lại cũng tắt', [['Đèn còn lại sáng hơn', 'NHAM_THAO_DEN'], ['Đèn còn lại vẫn sáng như cũ', 'NHAM_THAO_DEN'], ['Cầu chì tự nối lại mạch', 'NHAM_THAO_DEN']], 'Thử "Tháo đèn 1" ở mạch nối tiếp.', 'Mạch nối tiếp bị hở → không có dòng điện.'],
    ['dac_diem_noi_tiep', 3, 'Mắc nối tiếp R₁ = 10 Ω và R₂ = 30 Ω vào nguồn. Tỉ số U₁ : U₂ là:', '1 : 3', [['3 : 1', 'NHAM_I_U_NOI_TIEP'], ['1 : 1', 'NHAM_I_U_NOI_TIEP'], ['1 : 9', 'NHAM_I_U_NOI_TIEP']], 'U₁/U₂ = R₁/R₂.', 'Nối tiếp: hiệu điện thế tỉ lệ thuận với điện trở.'],
    ['dac_diem_song_song', 1, 'Trong đoạn mạch mắc song song, hiệu điện thế giữa hai đầu mỗi điện trở:', 'Bằng nhau và bằng hiệu điện thế hai đầu đoạn mạch', [['Tỉ lệ với điện trở', 'NHAM_I_U_NOI_TIEP'], ['Bằng một nửa hiệu điện thế nguồn', 'NHAM_I_U_NOI_TIEP'], ['Luôn bằng 0', 'NHAM_I_U_NOI_TIEP']], 'Các nhánh cùng nối vào hai điểm.', 'Song song: U = U₁ = U₂.'],
    ['dac_diem_song_song', 2, 'Điện trở tương đương của hai điện trở mắc song song:', 'Nhỏ hơn mỗi điện trở thành phần', [['Lớn hơn mỗi điện trở thành phần', 'NGHI_SONG_SONG_TANG_R'], ['Bằng tổng hai điện trở', 'CONG_DIEN_TRO_SONG_SONG'], ['Bằng trung bình cộng', 'NGHI_SONG_SONG_TANG_R']], 'Thêm nhánh là thêm "đường" cho dòng điện.', 'Song song làm dòng điện có thêm đường đi → R giảm.'],
    ['dac_diem_song_song', 3, 'Mắc song song hai điện trở bằng nhau, mỗi cái R. Điện trở tương đương là:', 'R/2', [['2R', 'CONG_DIEN_TRO_SONG_SONG'], ['R', 'NGHI_SONG_SONG_TANG_R'], ['R²', 'CONG_DIEN_TRO_SONG_SONG']], 'R·R/(R + R).', 'R_tđ = R²/2R = R/2.'],
    ['thuc_te', 1, 'Các thiết bị điện trong gia đình được mắc như thế nào?', 'Song song', [['Nối tiếp', 'NHAM_THAO_DEN'], ['Vừa nối tiếp vừa song song tuỳ ý', 'NHAM_THAO_DEN'], ['Không cần mắc', 'NHAM_THAO_DEN']], 'Tắt đèn bàn, tivi vẫn chạy.', 'Mắc song song để mỗi thiết bị có đủ 220 V và hoạt động độc lập.'],
    ['thuc_te', 2, 'Vì sao bật thêm nhiều thiết bị điện trong nhà thì dòng điện ở dây chính tăng?', 'Vì các thiết bị mắc song song, càng nhiều nhánh thì điện trở tương đương càng nhỏ', [['Vì hiệu điện thế nguồn tăng', 'NHAM_I_U_NOI_TIEP'], ['Vì điện trở tương đương tăng', 'NGHI_SONG_SONG_TANG_R'], ['Vì các thiết bị mắc nối tiếp', 'NHAM_THAO_DEN']], 'I = U / R_tđ.', 'Thêm nhánh song song → R_tđ giảm → I mạch chính tăng.'],
    ['thuc_te', 3, 'Dây đèn trang trí kiểu cũ: một bóng hỏng là cả dây tắt. Các bóng được mắc:', 'Nối tiếp', [['Song song', 'NHAM_THAO_DEN'], ['Không nối với nhau', 'NHAM_THAO_DEN'], ['Mắc vào hai nguồn khác nhau', 'NHAM_THAO_DEN']], 'Mạch hở thì sao?', 'Mắc nối tiếp: một bóng hỏng làm hở cả mạch.']
  ], MP('noi_tiep'));
  const dat = (kieu, U, R1, R2, thao) => { tt.kieu = kieu; tt.U = U; tt.R1 = R1; tt.R2 = R2; tt.thao1 = !!thao; if (K) { T.datTruot(K, 'l8-U', U); T.datTruot(K, 'l8-R1', R1); T.datTruot(K, 'l8-R2', R2); K.querySelector('#l8-thao').checked = !!thao; ve(); } };
  const THU_THACH = [
    { ma: 'l8-tt1', kyNang: 'rtd_ss', mucDo: 3, de: 'Chọn cách mắc và giá trị R₁, R₂ sao cho điện trở tương đương bằng đúng 6 Ω, trong đó cả hai điện trở đều lớn hơn 6 Ω.', goiY: 'Chỉ mắc song song mới cho R_tđ nhỏ hơn từng điện trở.', giaiThich: 'Ví dụ R₁ = R₂ = 12 Ω mắc song song, hoặc 10 Ω // 15 Ω.',
      batDau() { dat('noi_tiep', 12, 10, 20); },
      kiemTra() { const R = rTD(tt.kieu, tt.R1, tt.R2); if (tt.R1 <= 6 || tt.R2 <= 6) return { dat: false, phanHoi: 'Cả hai điện trở phải lớn hơn 6 Ω.' }; return Math.abs(R - 6) < 1e-9 ? { dat: true, phanHoi: `${tt.R1} Ω // ${tt.R2} Ω = 6 Ω.` } : { dat: false, phanHoi: `R tương đương đang là ${T.soVN(R)} Ω.` }; },
      giaiMau() { dat('song_song', 12, 12, 12); } },
    { ma: 'l8-tt2', kyNang: 'dac_diem_song_song', mucDo: 1, de: 'Tháo đèn 1 mà đèn 2 vẫn sáng.', goiY: 'Chọn cách mắc để mỗi đèn có đường đi riêng.', giaiThich: 'Mạch song song: mỗi đèn nối trực tiếp với nguồn.',
      batDau() { dat('noi_tiep', 12, 10, 20, false); },
      kiemTra() { const m = tinhMach(tt.kieu, tt.U, tt.R1, tt.R2, tt.thao1); return tt.thao1 && m.I2 > 0 ? { dat: true, phanHoi: 'Đèn 2 vẫn sáng.' } : { dat: false, phanHoi: tt.thao1 ? 'Đèn 2 đã tắt.' : 'Chưa tháo đèn 1.' }; },
      giaiMau() { dat('song_song', 12, 10, 20, true); } },
    { ma: 'l8-tt3', kyNang: 'dac_diem_noi_tiep', mucDo: 2, de: 'Trong mạch nối tiếp, chỉnh để hiệu điện thế trên đèn 1 gấp đôi đèn 2.', goiY: 'Nối tiếp: U₁/U₂ = R₁/R₂.', giaiThich: 'Chọn R₁ = 2R₂.',
      batDau() { dat('noi_tiep', 12, 10, 20); },
      kiemTra() { if (tt.kieu !== 'noi_tiep' || tt.thao1) return { dat: false, phanHoi: 'Cần mạch nối tiếp, không tháo đèn.' }; const m = tinhMach('noi_tiep', tt.U, tt.R1, tt.R2); return tt.U > 0 && Math.abs(m.U1 - 2 * m.U2) < 1e-9 ? { dat: true, phanHoi: `U₁ = ${T.soVN(m.U1)} V, U₂ = ${T.soVN(m.U2)} V.` } : { dat: false, phanHoi: `U₁ = ${T.soVN(m.U1)} V, U₂ = ${T.soVN(m.U2)} V.` }; },
      giaiMau() { dat('noi_tiep', 12, 20, 10); } }
  ];
  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'dac_diem_noi_tiep', ten: 'Đặc điểm mạch nối tiếp', moTa: 'I như nhau, U cộng, chia áp' },
      { ma: 'dac_diem_song_song', ten: 'Đặc điểm mạch song song', moTa: 'U như nhau, I cộng, R_tđ nhỏ' },
      { ma: 'rtd_nt', ten: 'R tương đương nối tiếp', moTa: 'R = R₁ + R₂' },
      { ma: 'rtd_ss', ten: 'R tương đương song song', moTa: 'R = R₁R₂/(R₁ + R₂)' },
      { ma: 'tinh_I_U', ten: 'Tính I, U', moTa: 'Cường độ, hiệu điện thế trong từng mạch' },
      { ma: 'thuc_te', ten: 'Vận dụng thực tế', moTa: 'Điện gia đình, dây đèn trang trí' }
    ],
    maLoi: [
      { ma: 'CONG_DIEN_TRO_SONG_SONG', ten: 'Cộng điện trở khi mắc song song', giaiThich: 'Song song: 1/R = 1/R₁ + 1/R₂, không phải R₁ + R₂.', moPhongGoiY: { moTa: 'So sánh R_tđ hai cách mắc', thamSo: { kieu: 'song_song' } } },
      { ma: 'NHAM_I_U_NOI_TIEP', ten: 'Nhầm I và U trong hai cách mắc', giaiThich: 'Nối tiếp: I như nhau, U chia; song song: U như nhau, I chia.', moPhongGoiY: { moTa: 'Xem I, U từng đèn', thamSo: { kieu: 'noi_tiep' } } },
      { ma: 'NGHI_SONG_SONG_TANG_R', ten: 'Nghĩ song song làm tăng điện trở', giaiThich: 'Mắc song song làm R_tđ nhỏ hơn mỗi điện trở thành phần.', moPhongGoiY: { moTa: 'Mắc song song', thamSo: { kieu: 'song_song' } } },
      { ma: 'NHAM_THAO_DEN', ten: 'Sai khi một đèn hỏng', giaiThich: 'Nối tiếp: một đèn hỏng làm hở mạch; song song: các đèn khác vẫn sáng.', moPhongGoiY: { moTa: 'Thử tháo đèn 1', thamSo: { kieu: 'noi_tiep', thao: true } } }
    ],
    phamViKienThuc: 'Đoạn mạch nối tiếp: I = I₁ = I₂, U = U₁ + U₂, R_tđ = R₁ + R₂, U₁/U₂ = R₁/R₂. Đoạn mạch song song: U = U₁ = U₂, I = I₁ + I₂, 1/R_tđ = 1/R₁ + 1/R₂. Chỉ xét 2 điện trở. Ứng dụng: điện gia đình mắc song song. moPhong.thamSo dạng {"kieu":"noi_tiep"} hoặc {"kieu":"song_song","thao":true}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. rtd: {"kieu":"song_song","R1":6,"R2":12} → "4". cuong_do_mach: {"kieu","U","R1","R2"} → I mạch chính (A). hieu_dien_the_1: {"kieu","U","R1","R2"} → U₁ (V). cuong_do_1: {"kieu","U","R1","R2"} → I₁ (A). kieu: noi_tiep | song_song.',
    loaiKiemChung: ['rtd', 'cuong_do_mach', 'hieu_dien_the_1', 'cuong_do_1'],
    veHoc, moPhongTheo(ts) { dat(ts && ts.kieu === 'song_song' ? 'song_song' : 'noi_tiep', tt.U, tt.R1, tt.R2, ts && ts.thao); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_mach_dien', ten: 'Kĩ sư mạch điện' },
    kiemThu() { return [{ ten: '6 Ω // 12 Ω = 4 Ω; 10 + 20 = 30 Ω', dat: rTD('song_song', 6, 12) === 4 && rTD('noi_tiep', 10, 20) === 30 }]; }
  });
})();
