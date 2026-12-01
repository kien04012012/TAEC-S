/* =========================================================
   VẬT LÝ 7: ĐIỆN TRỞ – ĐỊNH LUẬT OHM
   I = U / R;  điện trở dây dẫn R = ρ·l / S
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'ly-dinh-luat-ohm';
  const VL = { dong: { ten: 'Đồng', rho: 1.7e-8 }, nhom: { ten: 'Nhôm', rho: 2.8e-8 }, nicrom: { ten: 'Nichrome', rho: 1.1e-6 } };
  const dienTroDay = (rho, l, Smm2) => (rho * l) / (Smm2 * 1e-6);

  const tt = { U: 6, R: 20, diem: [], vl: 'dong', l: 2, S: 0.5 };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Định luật Ohm</h2>
        <p>Cường độ dòng điện chạy qua một đoạn dây dẫn <b>tỉ lệ thuận</b> với hiệu điện thế đặt vào hai đầu dây và <b>tỉ lệ nghịch</b> với điện trở của dây: <b>I = U / R</b> (I: A, U: V, R: Ω). Đồ thị I theo U là đường thẳng đi qua gốc toạ độ.</p>
        <p><b>Điện trở</b> đặc trưng cho mức độ cản trở dòng điện. Điện trở của dây dẫn: <b>R = ρ·l / S</b> – tỉ lệ thuận với chiều dài l, tỉ lệ nghịch với tiết diện S, phụ thuộc vật liệu (điện trở suất ρ).</p></div>
      <div class="the khung-mo-phong"><h2>2. Mạch điện đo I và U</h2>
        ${T.thanhTruot('l7-U', 'Hiệu điện thế U', 0, 12, 0.5, tt.U, 'V')}${T.thanhTruot('l7-R', 'Điện trở R', 2, 60, 1, tt.R, 'Ω')}
        <svg class="mo-phong" id="l7-svg" viewBox="0 0 820 230" role="img" aria-label="Mạch điện có ampe kế và vôn kế"></svg>
        <div id="l7-so"></div>
        <h3>Đồ thị I – U</h3><div class="hang-nut"><button class="nut nho" id="l7-ghi">📍 Ghi điểm đo</button><button class="nut phu nho" id="l7-xoa">Xoá các điểm</button></div>
        <svg class="mo-phong" id="l7-dt" viewBox="0 0 820 240" role="img" aria-label="Đồ thị cường độ dòng điện theo hiệu điện thế"></svg><p class="nhan-xet" id="l7-nx"></p></div>
      <div class="the khung-mo-phong" id="l7-day-khung"><h2>3. Điện trở của dây dẫn</h2>
        <div class="dieu-khien"><b>Vật liệu:</b><div class="nhom-nut nho" id="l7-vl">${Object.entries(VL).map(([k, v]) => `<button data-vl="${k}">${v.ten}</button>`).join('')}</div></div>
        ${T.thanhTruot('l7-l', 'Chiều dài l', 0.5, 10, 0.5, tt.l, 'm')}${T.thanhTruot('l7-S', 'Tiết diện S', 0.1, 2, 0.1, tt.S, 'mm²')}
        <svg class="mo-phong" id="l7-day" viewBox="0 0 820 90" role="img" aria-label="Dây dẫn"></svg><div id="l7-day-so"></div></div>`;
    T.ganTruot(khung, 'l7-U', (v) => { tt.U = v; ve(); });
    T.ganTruot(khung, 'l7-R', (v) => { tt.R = v; ve(); });
    T.ganTruot(khung, 'l7-l', (v) => { tt.l = v; veDay(); });
    T.ganTruot(khung, 'l7-S', (v) => { tt.S = Math.round(v * 10) / 10; veDay(); });
    khung.querySelectorAll('[data-vl]').forEach((b) => (b.onclick = () => { tt.vl = b.dataset.vl; veDay(); }));
    khung.querySelector('#l7-ghi').onclick = () => { tt.diem.push({ U: tt.U, I: tt.U / tt.R, R: tt.R }); ve(); API.ghiHoatDongHoc('ghi_diem_do', `U = ${tt.U} V, R = ${tt.R} Ω`); };
    khung.querySelector('#l7-xoa').onclick = () => { tt.diem = []; ve(); };
    ve(); veDay();
  }
  function ve() {
    if (!K) return;
    const I = tt.U / tt.R, sang = Math.min(1, I / 1.5);
    K.querySelector('#l7-svg').innerHTML = `<rect x="100" y="40" width="620" height="150" fill="none" stroke="#455a64" stroke-width="4" rx="6"/>
      <rect x="85" y="90" width="30" height="50" fill="#fff"/><line x1="85" y1="105" x2="115" y2="105" stroke="#263238" stroke-width="4"/><line x1="92" y1="120" x2="108" y2="120" stroke="#263238" stroke-width="4"/><text x="60" y="118" font-size="13" text-anchor="end">${T.soVN(tt.U, 1)} V</text>
      <rect x="330" y="25" width="120" height="30" fill="#ffcc80" stroke="#e65100" stroke-width="2"/><text x="390" y="45" text-anchor="middle" font-weight="700">R = ${tt.R} Ω</text>
      <circle cx="600" cy="40" r="24" fill="#fff" stroke="#1565c0" stroke-width="3"/><text x="600" y="46" text-anchor="middle" font-weight="700" fill="#1565c0">A</text><text x="600" y="85" text-anchor="middle" font-size="13" fill="#1565c0">${T.soVN(I, 3)} A</text>
      <path d="M330 40 V110 H450 V40" fill="none" stroke="#6a1b9a" stroke-dasharray="4 3" stroke-width="2"/><circle cx="390" cy="110" r="22" fill="#fff" stroke="#6a1b9a" stroke-width="3"/><text x="390" y="116" text-anchor="middle" font-weight="700" fill="#6a1b9a">V</text><text x="390" y="150" text-anchor="middle" font-size="13" fill="#6a1b9a">${T.soVN(tt.U, 1)} V</text>
      <circle cx="600" cy="190" r="${16 + sang * 10}" fill="rgba(255,235,59,${0.15 + sang * 0.85})"/><circle cx="600" cy="190" r="14" fill="#fff9c4" stroke="#f9a825" stroke-width="2"/><text x="600" y="222" text-anchor="middle" font-size="11">đèn báo</text>`;
    K.querySelector('#l7-so').innerHTML = T.bangSo([['U', T.soVN(tt.U, 1) + ' V'], ['R', tt.R + ' Ω'], ['I = U/R', T.soVN(I, 3) + ' A'], ['I (mA)', T.soVN(I * 1000, 1) + ' mA']]);
    // Đồ thị
    const W = 820, H = 240, L = 50, B = 30, x = (u) => L + (u / 12) * (W - L - 20), y = (i) => H - B - (i / 1.5) * (H - B - 15);
    let s = [0, 0.5, 1, 1.5].map((v) => `<line x1="${L}" x2="${W - 10}" y1="${y(v)}" y2="${y(v)}" stroke="#eceff1"/><text x="${L - 6}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="#78909c">${T.soVN(v, 1)} A</text>`).join('') + [0, 3, 6, 9, 12].map((u) => `<text x="${x(u)}" y="${H - 10}" font-size="11" text-anchor="middle" fill="#78909c">${u} V</text>`).join('');
    s += `<line x1="${x(0)}" y1="${y(0)}" x2="${x(12)}" y2="${y(Math.min(1.5, 12 / tt.R))}" stroke="#1565c0" stroke-dasharray="5 4"/><text x="${x(12) - 4}" y="${y(Math.min(1.5, 12 / tt.R)) - 6}" font-size="11" text-anchor="end" fill="#1565c0">R = ${tt.R} Ω</text>`;
    tt.diem.forEach((d) => (s += `<circle cx="${x(d.U)}" cy="${y(Math.min(1.5, d.I))}" r="5" fill="${d.R === tt.R ? '#e53935' : '#bdbdbd'}"><title>U = ${d.U} V, I = ${T.soVN(d.I, 3)} A, R = ${d.R} Ω</title></circle>`));
    K.querySelector('#l7-dt').innerHTML = s;
    const cungR = tt.diem.filter((d) => d.R === tt.R).length;
    K.querySelector('#l7-nx').innerHTML = `Với R = ${tt.R} Ω: tăng U thì I tăng theo cùng tỉ lệ – các điểm đo nằm trên một đường thẳng qua gốc toạ độ. ${cungR ? `Em đã ghi ${cungR} điểm với R = ${tt.R} Ω.` : 'Hãy đổi U và bấm "Ghi điểm đo" vài lần.'} Tăng R thì đường thẳng thoải hơn (I nhỏ hơn).`;
  }
  function veDay() {
    K.querySelectorAll('[data-vl]').forEach((b) => b.classList.toggle('chon', b.dataset.vl === tt.vl));
    const R = dienTroDay(VL[tt.vl].rho, tt.l, tt.S), dai = 80 + (tt.l / 10) * 640, day = 4 + tt.S * 10;
    K.querySelector('#l7-day').innerHTML = `<rect x="40" y="${45 - day / 2}" width="${dai}" height="${day}" rx="${day / 2}" fill="${{ dong: '#d4793a', nhom: '#b0bec5', nicrom: '#78909c' }[tt.vl]}"/>`;
    K.querySelector('#l7-day-so').innerHTML = T.bangSo([['Vật liệu', VL[tt.vl].ten], ['ρ', ((r) => { const [a, b] = r.toExponential().split('e'); return a.replace('.', ',') + '·10' + b.replace('-', '⁻').replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]); })(VL[tt.vl].rho) + ' Ω·m'], ['Điện trở R', T.soVN(R, 3) + ' Ω']]);
  }

  function kiemChung(cau, d) {
    const n = (k) => +d[k];
    switch (cau.kiemChung.loai) {
      case 'cuong_do': return T.kiemSo(cau, n('U') / n('R'), 'A');
      case 'hieu_dien_the': return T.kiemSo(cau, n('I') * n('R'), 'V');
      case 'dien_tro': return T.kiemSo(cau, n('U') / n('I'), 'Ω');
      case 'dien_tro_day': return T.kiemSo(cau, dienTroDay(n('rho'), n('l'), n('S_mm2')), 'Ω');
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }
  const MP = { moTa: 'Đo I và U trên mạch điện', thamSo: {} };
  const cauSo = (o) => T.cauSo(Object.assign({ chuDe: ID, moPhong: MP }, o));
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'tinh_I': {
        const U = T.chon([3, 6, 9, 12]), R = T.chon([4, 6, 10, 12, 20, 30]), e = U / R;
        if (mucDo === 3) return cauSo({ kyNang, mucDo, noiDung: `Đặt hiệu điện thế ${U} V vào hai đầu điện trở ${R} Ω. Cường độ dòng điện bằng bao nhiêu mA?`, e: e * 1000, d: 1, donVi: 'mA', nhieu: [[e, 'DOI_MA'], [U * R, 'NHAN_THAY_CHIA'], [(R / U) * 1000, 'NHAN_THAY_CHIA'], [e * 100, 'DOI_MA']], goiY: 'Tính I (A) rồi đổi: 1 A = 1 000 mA.', giaiThich: `I = ${U}/${R} = ${T.soVN(e, 3)} A = ${T.soVN(e * 1000, 1)} mA.`, kiemChung: null });
        return cauSo({ kyNang, mucDo, noiDung: `Đặt hiệu điện thế ${U} V vào hai đầu một điện trở ${R} Ω. Cường độ dòng điện chạy qua điện trở là:`, e, d: 2, donVi: 'A', nhieu: [[U * R, 'NHAN_THAY_CHIA'], [R / U, 'NHAN_THAY_CHIA'], [U + R, 'NHAN_THAY_CHIA'], [e * 10, 'DOI_MA']], goiY: 'I = U / R.', giaiThich: `I = ${U} / ${R} = ${T.soVN(e, 3)} A.`, kiemChung: { loai: 'cuong_do', duLieu: { U, R } } });
      }
      case 'tinh_U_R': {
        if (mucDo === 1) { const I = T.chon([0.2, 0.5, 1, 1.5]), R = T.chon([10, 12, 20]), e = I * R; return cauSo({ kyNang, mucDo, noiDung: `Dòng điện ${T.soVN(I)} A chạy qua điện trở ${R} Ω. Hiệu điện thế giữa hai đầu điện trở là:`, e, donVi: 'V', nhieu: [[I / R, 'NHAN_THAY_CHIA'], [R / I, 'NHAN_THAY_CHIA'], [I + R, 'NHAN_THAY_CHIA']], goiY: 'U = I·R.', giaiThich: `U = ${T.soVN(I)} × ${R} = ${T.soVN(e)} V.`, kiemChung: { loai: 'hieu_dien_the', duLieu: { I, R } } }); }
        const U = T.chon([6, 9, 12, 24]), I = T.chon([0.2, 0.3, 0.5, 0.6]), e = U / I;
        return cauSo({ kyNang, mucDo, noiDung: mucDo === 2 ? `Khi đặt hiệu điện thế ${U} V vào hai đầu một dây dẫn, dòng điện qua dây là ${T.soVN(I)} A. Điện trở của dây là:` : `Một bóng đèn sáng bình thường khi hiệu điện thế ${U} V, dòng điện ${T.soVN(I * 1000, 0)} mA. Điện trở của đèn khi đó là:`, e, d: 1, donVi: 'Ω', nhieu: [[U * I, 'NHAN_THAY_CHIA'], [I / U, 'NHAN_THAY_CHIA'], [U / (I * 1000), 'DOI_MA'], [U * 1000 * I, 'DOI_MA']], goiY: mucDo === 3 ? 'Đổi mA ra A trước: R = U / I.' : 'R = U / I.', giaiThich: `R = ${U} / ${T.soVN(I)} = ${T.soVN(e, 1)} Ω.`, kiemChung: { loai: 'dien_tro', duLieu: { U, I } } });
      }
      case 'dien_tro_day': {
        const vl = T.chon(Object.keys(VL)), l = T.chon([2, 5, 10, 20]), S = T.chon([0.5, 1, 2]), e = dienTroDay(VL[vl].rho, l, S), rhoChu = { dong: '1,7.10⁻⁸', nhom: '2,8.10⁻⁸', nicrom: '1,1.10⁻⁶' }[vl];
        if (mucDo === 1) return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: 'Hai dây đồng cùng tiết diện, dây thứ nhất dài gấp 3 lần dây thứ hai. So sánh điện trở của hai dây:', dung: 'R₁ = 3R₂', sai: [['R₁ = R₂/3', 'NHAM_TI_LE_NGHICH'], ['R₁ = R₂', 'NHAM_TI_LE_NGHICH'], ['R₁ = 9R₂', 'NHAM_TI_LE_NGHICH']], goiY: 'R tỉ lệ thuận với chiều dài.', giaiThich: 'R = ρl/S: l gấp 3 → R gấp 3.', moPhong: { moTa: 'Thay đổi chiều dài dây', thamSo: { phan: 'day' } } });
        return cauSo({ kyNang, mucDo, noiDung: `Một dây ${VL[vl].ten.toLowerCase()} dài ${l} m, tiết diện ${T.soVN(S, 1)} mm², điện trở suất ${rhoChu} Ω·m. Điện trở của dây là:`, e, d: e < 1 ? 3 : 2, donVi: 'Ω', nhieu: [[(VL[vl].rho * l) / S, 'DOI_MM2'], [(VL[vl].rho * S * 1e-6) / l, 'NHAM_TI_LE_NGHICH'], [e * 1000, 'DOI_MM2'], [e / 1000, 'DOI_MM2'], [e * 2, 'NHAM_TI_LE_NGHICH']], goiY: 'R = ρ·l/S; đổi 1 mm² = 10⁻⁶ m².', giaiThich: `R = ${rhoChu} × ${l} / (${T.soVN(S, 1)}.10⁻⁶) = ${T.soVN(e, 3)} Ω.`, moPhong: { moTa: 'Thử dây dẫn trên mô phỏng', thamSo: { phan: 'day' } }, kiemChung: { loai: 'dien_tro_day', duLieu: { rho: VL[vl].rho, l, S_mm2: S } } });
      }
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'l7-', [
    ['dinh_luat_ohm', 1, 'Nội dung định luật Ohm là:', 'Cường độ dòng điện qua dây dẫn tỉ lệ thuận với hiệu điện thế và tỉ lệ nghịch với điện trở của dây', [['Cường độ dòng điện tỉ lệ thuận với điện trở', 'NHAM_TI_LE_NGHICH'], ['Hiệu điện thế tỉ lệ nghịch với cường độ dòng điện', 'NHAM_TI_LE_NGHICH'], ['Điện trở tỉ lệ thuận với hiệu điện thế', 'NHAM_TI_LE_NGHICH']], 'I = U/R.', 'I tỉ lệ thuận với U, tỉ lệ nghịch với R.'],
    ['dinh_luat_ohm', 2, 'Giữ nguyên điện trở, tăng hiệu điện thế lên 2 lần thì cường độ dòng điện:', 'Tăng 2 lần', [['Giảm 2 lần', 'NHAM_TI_LE_NGHICH'], ['Không đổi', 'NHAM_TI_LE_NGHICH'], ['Tăng 4 lần', 'NHAN_THAY_CHIA']], 'I tỉ lệ thuận với U.', 'I = U/R: U gấp đôi → I gấp đôi.'],
    ['dinh_luat_ohm', 3, 'Giữ nguyên hiệu điện thế, thay điện trở 10 Ω bằng điện trở 30 Ω thì cường độ dòng điện:', 'Giảm 3 lần', [['Tăng 3 lần', 'NHAM_TI_LE_NGHICH'], ['Không đổi', 'NHAM_TI_LE_NGHICH'], ['Giảm 20 lần', 'NHAN_THAY_CHIA']], 'I tỉ lệ nghịch với R.', 'R gấp 3 → I giảm 3 lần.'],
    ['do_thi_IU', 1, 'Đồ thị biểu diễn sự phụ thuộc của I vào U của một điện trở là:', 'Đường thẳng đi qua gốc toạ độ', [['Đường cong đi lên', 'NHAM_DO_THI'], ['Đường thẳng song song trục U', 'NHAM_DO_THI'], ['Đường thẳng không qua gốc toạ độ', 'NHAM_DO_THI']], 'Ghi điểm đo trên mô phỏng.', 'I tỉ lệ thuận với U → đường thẳng qua gốc.'],
    ['do_thi_IU', 2, 'Trên cùng đồ thị I – U, đường thẳng của điện trở lớn hơn sẽ:', 'Thoải hơn (dốc ít hơn)', [['Dốc hơn', 'NHAM_DO_THI'], ['Trùng với đường của điện trở nhỏ', 'NHAM_DO_THI'], ['Là đường cong', 'NHAM_DO_THI']], 'Cùng U, R lớn thì I nhỏ.', 'R lớn → I nhỏ hơn ở mỗi U → đường thoải hơn.'],
    ['dien_tro_day', 2, 'Điện trở của dây dẫn thay đổi thế nào khi tăng tiết diện dây lên 2 lần (giữ nguyên chiều dài, vật liệu)?', 'Giảm 2 lần', [['Tăng 2 lần', 'NHAM_TI_LE_NGHICH'], ['Không đổi', 'NHAM_TI_LE_NGHICH'], ['Giảm 4 lần', 'DOI_MM2']], 'R tỉ lệ nghịch với S.', 'R = ρl/S: S gấp đôi → R giảm một nửa.'],
    ['dien_tro_day', 3, 'Vì sao dây dẫn điện trong nhà thường làm bằng đồng, còn dây đốt nóng của bếp điện làm bằng nichrome?', 'Đồng có điện trở suất nhỏ (dẫn điện tốt); nichrome có điện trở suất lớn (toả nhiệt nhiều)', [['Đồng có điện trở suất lớn hơn nichrome', 'NHAM_TI_LE_NGHICH'], ['Nichrome dẫn điện tốt hơn đồng', 'NHAM_TI_LE_NGHICH'], ['Vì đồng rẻ hơn mọi kim loại', 'NHAM_TI_LE_NGHICH']], 'So sánh ρ.', 'ρ đồng ≈ 1,7.10⁻⁸ Ω·m, nichrome ≈ 1,1.10⁻⁶ Ω·m.'],
    ['don_vi', 1, '1 A bằng bao nhiêu mA?', '1 000 mA', [['100 mA', 'DOI_MA'], ['10 mA', 'DOI_MA'], ['0,001 mA', 'DOI_MA']], 'mili = phần nghìn.', '1 A = 1 000 mA.'],
    ['don_vi', 2, '0,5 mm² bằng bao nhiêu m²?', '0,5.10⁻⁶ m²', [['0,5.10⁻³ m²', 'DOI_MM2'], ['0,5.10⁻² m²', 'DOI_MM2'], ['500 m²', 'DOI_MM2']], '1 mm = 10⁻³ m nên 1 mm² = 10⁻⁶ m².', '0,5 mm² = 0,5.10⁻⁶ m².'],
    ['don_vi', 3, 'Đơn vị của điện trở suất ρ là:', 'Ω·m', [['Ω', 'DOI_MM2'], ['Ω/m', 'DOI_MM2'], ['V·A', 'NHAN_THAY_CHIA']], 'ρ = R·S/l.', 'ρ = R·S/l → đơn vị Ω·m²/m = Ω·m.']
  ], MP);
  const dat = (U, R) => { tt.U = U; tt.R = R; if (K) { T.datTruot(K, 'l7-U', U); T.datTruot(K, 'l7-R', R); ve(); } };
  const datDay = (vl, l, S) => { tt.vl = vl; tt.l = l; tt.S = S; if (K) { T.datTruot(K, 'l7-l', l); T.datTruot(K, 'l7-S', S); veDay(); } };
  const THU_THACH = [
    { ma: 'l7-tt1', kyNang: 'tinh_I', mucDo: 2, de: 'Chỉnh U và R để ampe kế chỉ đúng 0,5 A.', goiY: 'U = I·R = 0,5·R.', giaiThich: 'Ví dụ U = 10 V, R = 20 Ω hoặc U = 6 V, R = 12 Ω.',
      batDau() { dat(6, 20); },
      kiemTra() { const I = tt.U / tt.R; return Math.abs(I - 0.5) < 1e-9 ? { dat: true, phanHoi: `${T.soVN(tt.U, 1)} V / ${tt.R} Ω = 0,5 A.` } : { dat: false, phanHoi: `Ampe kế đang chỉ ${T.soVN(I, 3)} A.` }; },
      giaiMau() { dat(10, 20); } },
    { ma: 'l7-tt2', kyNang: 'do_thi_IU', mucDo: 2, de: 'Giữ R = 20 Ω, ghi ít nhất 3 điểm đo với 3 hiệu điện thế khác nhau để vẽ đồ thị I – U.', goiY: 'Đặt R = 20 Ω, đổi U rồi bấm "Ghi điểm đo" mỗi lần.', giaiThich: 'Các điểm nằm trên một đường thẳng qua gốc toạ độ: I tỉ lệ thuận với U.',
      batDau() { tt.diem = []; dat(6, 10); },
      kiemTra() { const u = new Set(tt.diem.filter((d) => d.R === 20).map((d) => d.U)); return u.size >= 3 ? { dat: true, phanHoi: `${u.size} điểm đo với R = 20 Ω.` } : { dat: false, phanHoi: `Mới có ${u.size} điểm với R = 20 Ω (U khác nhau).` }; },
      giaiMau() { tt.diem = [3, 6, 9].map((U) => ({ U, I: U / 20, R: 20 })); dat(9, 20); } },
    { ma: 'l7-tt3', kyNang: 'dien_tro_day', mucDo: 2, de: 'Tạo dây dẫn có điện trở LỚN NHẤT có thể với các thanh trượt.', goiY: 'R = ρl/S: chọn ρ lớn, l lớn, S nhỏ.', giaiThich: 'Nichrome, dài 10 m, tiết diện 0,1 mm² → R = 110 Ω.',
      batDau() { datDay('dong', 2, 0.5); },
      kiemTra() { const R = dienTroDay(VL[tt.vl].rho, tt.l, tt.S); return tt.vl === 'nicrom' && tt.l === 10 && tt.S === 0.1 ? { dat: true, phanHoi: `R = ${T.soVN(R, 1)} Ω.` } : { dat: false, phanHoi: `R hiện tại ${T.soVN(R, 3)} Ω – chưa lớn nhất.` }; },
      giaiMau() { datDay('nicrom', 10, 0.1); } }
  ];
  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'dinh_luat_ohm', ten: 'Định luật Ohm', moTa: 'I tỉ lệ thuận với U, nghịch với R' },
      { ma: 'tinh_I', ten: 'Tính cường độ dòng điện', moTa: 'I = U/R, đổi mA' },
      { ma: 'tinh_U_R', ten: 'Tính U và R', moTa: 'U = I·R, R = U/I' },
      { ma: 'do_thi_IU', ten: 'Đồ thị I – U', moTa: 'Đường thẳng qua gốc, độ dốc theo R' },
      { ma: 'dien_tro_day', ten: 'Điện trở dây dẫn', moTa: 'R = ρl/S' },
      { ma: 'don_vi', ten: 'Đơn vị', moTa: 'A, mA, Ω, mm², Ω·m' }
    ],
    maLoi: [
      { ma: 'NHAN_THAY_CHIA', ten: 'Nhân thay vì chia', giaiThich: 'I = U ÷ R; U = I × R; R = U ÷ I.', moPhongGoiY: { moTa: 'Đo I và U', thamSo: {} } },
      { ma: 'DOI_MA', ten: 'Đổi mA sai', giaiThich: '1 A = 1 000 mA.', moPhongGoiY: { moTa: 'Xem I theo A và mA', thamSo: {} } },
      { ma: 'DOI_MM2', ten: 'Đổi mm² sai', giaiThich: '1 mm² = 10⁻⁶ m² (không phải 10⁻³).', moPhongGoiY: { moTa: 'Thay tiết diện dây', thamSo: { phan: 'day' } } },
      { ma: 'NHAM_TI_LE_NGHICH', ten: 'Nhầm tỉ lệ thuận/nghịch', giaiThich: 'I tỉ lệ nghịch với R; R tỉ lệ thuận với l, nghịch với S.', moPhongGoiY: { moTa: 'Tăng R và xem I', thamSo: {} } },
      { ma: 'NHAM_DO_THI', ten: 'Đọc sai đồ thị I – U', giaiThich: 'Đồ thị là đường thẳng qua gốc; R lớn → đường thoải hơn.', moPhongGoiY: { moTa: 'Vẽ đồ thị I – U', thamSo: {} } }
    ],
    phamViKienThuc: 'Định luật Ohm I = U/R (I: A, U: V, R: Ω); đồ thị I – U là đường thẳng qua gốc; điện trở dây dẫn R = ρl/S (ρ đồng 1,7.10⁻⁸, nhôm 2,8.10⁻⁸, nichrome 1,1.10⁻⁶ Ω·m; 1 mm² = 10⁻⁶ m²); đổi đơn vị mA. moPhong.thamSo dạng {} hoặc {"phan":"day"}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. cuong_do: {"U":6,"R":20} → "0.3" (A). hieu_dien_the: {"I":0.5,"R":10} → "5". dien_tro: {"U":12,"I":0.5} → "24". dien_tro_day: {"rho":1.7e-8,"l":10,"S_mm2":0.5} → "0.34" (Ω). giaTri là số theo đơn vị chuẩn.',
    loaiKiemChung: ['cuong_do', 'hieu_dien_the', 'dien_tro', 'dien_tro_day'],
    veHoc,
    moPhongTheo(ts) { if (!K) return; if (ts && ts.phan === 'day') setTimeout(() => { const el = K.querySelector('#l7-day-khung'); el.scrollIntoView({ behavior: 'smooth' }); T.nhay(el); }, 300); else ve(); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_ohm', ten: 'Thợ điện nhí' },
    kiemThu() { return [{ ten: 'I = 6/20 = 0,3 A; R dây đồng 10 m, 0,5 mm² = 0,34 Ω', dat: Math.abs(6 / 20 - 0.3) < 1e-9 && Math.abs(dienTroDay(1.7e-8, 10, 0.5) - 0.34) < 1e-9 }]; }
  });
})();
