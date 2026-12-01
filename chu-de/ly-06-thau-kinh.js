/* =========================================================
   VẬT LÝ 6: THẤU KÍNH VÀ SỰ TẠO ẢNH
   Hội tụ: d > 2f ảnh thật, ngược, nhỏ hơn; d = 2f bằng vật; f < d < 2f lớn hơn; d < f ảnh ảo, cùng chiều, lớn hơn.
   Phân kì: luôn ảnh ảo, cùng chiều, nhỏ hơn vật.
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'ly-thau-kinh';

  // Khoảng cách ảnh theo công thức thấu kính (tham khảo): ảnh thật d' > 0, ảnh ảo d' < 0
  const khoangCachAnh = (loai, f, d) => (loai === 'hoi_tu' ? (d === f ? Infinity : (d * f) / (d - f)) : -(d * f) / (d + f));
  function tinhChat(loai, f, d) {
    if (loai === 'phan_ki') return { that: false, nguoc: false, co: 'nho' };
    if (Math.abs(d - f) < 1e-9) return null; // không có ảnh (chùm ló song song)
    if (d > f) return { that: true, nguoc: true, co: Math.abs(d - 2 * f) < 1e-9 ? 'bang' : d > 2 * f ? 'nho' : 'lon' };
    return { that: false, nguoc: false, co: 'lon' };
  }
  const maTC = (t) => (t ? (t.that ? 'that' : 'ao') + ',' + (t.nguoc ? 'nguoc' : 'cung') + ',' + t.co : 'khong_anh');
  const chuTC = (t) => (t ? `Ảnh ${t.that ? 'thật' : 'ảo'}, ${t.nguoc ? 'ngược chiều' : 'cùng chiều'}, ${{ nho: 'nhỏ hơn vật', lon: 'lớn hơn vật', bang: 'bằng vật' }[t.co]}` : 'Không cho ảnh');

  const tt = { loai: 'hoi_tu', f: 10, d: 25 };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Thấu kính</h2>
        <p><b>Thấu kính hội tụ</b> có phần rìa mỏng hơn phần giữa: chùm tia tới song song cho chùm tia ló hội tụ tại tiêu điểm F'. <b>Thấu kính phân kì</b> có phần rìa dày hơn phần giữa: chùm tia ló phân kì.</p>
        <p><b>Hai tia đặc biệt:</b> tia đi qua quang tâm O truyền thẳng; tia song song với trục chính cho tia ló đi qua (hoặc có đường kéo dài đi qua) tiêu điểm F'. f là tiêu cự.</p>
        <p><b>Kính lúp</b> là thấu kính hội tụ có tiêu cự ngắn; đặt vật trong khoảng tiêu cự để thấy ảnh ảo, cùng chiều, lớn hơn vật.</p></div>
      <div class="the khung-mo-phong"><h2>2. Dựng ảnh qua thấu kính</h2>
        <div class="dieu-khien"><div class="nhom-nut" id="l6-loai"><button data-loai="hoi_tu">Thấu kính hội tụ</button><button data-loai="phan_ki">Thấu kính phân kì</button></div></div>
        ${T.thanhTruot('l6-f', 'Tiêu cự f', 5, 15, 0.5, tt.f, 'cm')}${T.thanhTruot('l6-d', 'Khoảng cách vật d', 2, 38, 0.5, tt.d, 'cm')}
        <svg class="mo-phong" id="l6-svg" viewBox="0 0 820 340" role="img" aria-label="Dựng ảnh của vật qua thấu kính"></svg>
        <div id="l6-so"></div><p class="nhan-xet" id="l6-nx"></p></div>`;
    khung.querySelectorAll('[data-loai]').forEach((b) => (b.onclick = () => { tt.loai = b.dataset.loai; ve(); API.ghiHoatDongHoc('doi_thau_kinh', b.textContent); }));
    T.ganTruot(khung, 'l6-f', (v) => { tt.f = v; ve(); });
    T.ganTruot(khung, 'l6-d', (v) => { tt.d = v; ve(); API.ghiHoatDongHoc('dat_vat', `d = ${v} cm`); });
    ve();
  }
  function ve() {
    if (!K) return;
    K.querySelectorAll('[data-loai]').forEach((b) => b.classList.toggle('chon', b.dataset.loai === tt.loai));
    const S = 10, Ox = 440, Oy = 170, h = 3, hk = tt.loai === 'hoi_tu';
    const X = (cm) => Ox + cm * S, Y = (cm) => Oy - cm * S;
    const dp = khoangCachAnh(tt.loai, tt.f, tt.d), tc = tinhChat(tt.loai, tt.f, tt.d);
    const A = [X(-tt.d), Y(h)];
    let s = `<line x1="0" y1="${Oy}" x2="820" y2="${Oy}" stroke="#90a4ae"/>
      ${hk ? `<path d="M${Ox} ${Oy - 140} q14 140 0 280 q-14 -140 0 -280" fill="rgba(144,202,249,.5)" stroke="#1565c0" stroke-width="2"/>` : `<path d="M${Ox - 9} ${Oy - 140} h18 q-10 140 0 280 h-18 q10 -140 0 -280" fill="rgba(144,202,249,.5)" stroke="#1565c0" stroke-width="2"/>`}
      ${[-1, 1].map((k) => `<circle cx="${X(k * tt.f)}" cy="${Oy}" r="4" fill="#e65100"/><text x="${X(k * tt.f)}" y="${Oy + 18}" text-anchor="middle" font-size="12" fill="#e65100">${k < 0 ? 'F' : "F'"}</text>`).join('')}
      <text x="${Ox + 6}" y="${Oy + 18}" font-size="12">O</text>
      <line x1="${A[0]}" y1="${Oy}" x2="${A[0]}" y2="${A[1]}" stroke="#2e7d32" stroke-width="4"/><polygon points="${A[0] - 6},${A[1] + 8} ${A[0] + 6},${A[1] + 8} ${A[0]},${A[1] - 2}" fill="#2e7d32"/><text x="${A[0]}" y="${Oy + 18}" text-anchor="middle" font-size="12" fill="#2e7d32">vật</text>`;
    // Tia 1: song song trục chính → qua F' (hội tụ) hoặc kéo dài qua F (phân kì)
    const I = [Ox, A[1]];
    s += `<line x1="${A[0]}" y1="${A[1]}" x2="${I[0]}" y2="${I[1]}" stroke="#e53935" stroke-width="2"/>`;
    const keo = (x1, y1, x2, y2, L) => { const dx = x2 - x1, dy = y2 - y1, k = L / Math.hypot(dx, dy); return [x1 + dx * k, y1 + dy * k]; };
    if (hk) { const e = keo(I[0], I[1], X(tt.f), Oy, 700); s += `<line x1="${I[0]}" y1="${I[1]}" x2="${e[0]}" y2="${e[1]}" stroke="#e53935" stroke-width="2"/>`; if (tc && !tc.that) { const b = keo(I[0], I[1], X(tt.f), Oy, -700); s += `<line x1="${I[0]}" y1="${I[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#e53935" stroke-dasharray="5 4"/>`; } }
    else { const e = keo(X(-tt.f), Oy, I[0], I[1], 900); s += `<line x1="${I[0]}" y1="${I[1]}" x2="${e[0]}" y2="${e[1]}" stroke="#e53935" stroke-width="2"/><line x1="${I[0]}" y1="${I[1]}" x2="${X(-tt.f)}" y2="${Oy}" stroke="#e53935" stroke-dasharray="5 4"/>`; }
    // Tia 2: qua quang tâm truyền thẳng
    const e2 = keo(A[0], A[1], Ox, Oy, 1000); s += `<line x1="${A[0]}" y1="${A[1]}" x2="${e2[0]}" y2="${e2[1]}" stroke="#1e88e5" stroke-width="2"/>`;
    if (tc && !tc.that) { const b2 = keo(Ox, Oy, A[0], A[1], 900); s += `<line x1="${Ox}" y1="${Oy}" x2="${b2[0]}" y2="${b2[1]}" stroke="#1e88e5" stroke-dasharray="5 4"/>`; }
    // Ảnh
    if (tc && isFinite(dp)) { const hp = (h * dp) / tt.d, Bx = X(dp), By = Y(-hp); if (Bx > -50 && Bx < 870) s += `<line x1="${Bx}" y1="${Oy}" x2="${Bx}" y2="${By}" stroke="#6a1b9a" stroke-width="4" ${tc.that ? '' : 'stroke-dasharray="6 4"'}/><text x="${Bx}" y="${By + (hp > 0 ? 16 : -8)}" text-anchor="middle" font-size="12" fill="#6a1b9a">ảnh ${tc.that ? 'thật' : 'ảo'}</text>`; }
    K.querySelector('#l6-svg').innerHTML = s;
    const k = tc && isFinite(dp) ? Math.abs(dp / tt.d) : null;
    K.querySelector('#l6-so').innerHTML = T.bangSo([['Tiêu cự f', T.soVN(tt.f, 1) + ' cm'], ['Vị trí vật d', T.soVN(tt.d, 1) + ' cm'], ['Vị trí ảnh', tc && isFinite(dp) ? T.soVN(Math.abs(dp), 1) + ' cm' + (dp < 0 ? ' (cùng phía vật)' : '') : 'ở vô cực'], ['Ảnh lớn gấp', k ? T.soVN(k, 2) + ' lần vật' : '—']]);
    K.querySelector('#l6-nx').innerHTML = `<b>${chuTC(tc)}.</b> ` + (hk ? (tc ? (tc.that ? (tc.co === 'bang' ? 'Vật đặt tại 2f nên ảnh bằng vật.' : tc.co === 'nho' ? 'Vật ở ngoài khoảng 2f.' : 'Vật ở trong khoảng từ f đến 2f.') : 'Vật ở trong khoảng tiêu cự – thấu kính hoạt động như <b>kính lúp</b>.') : 'Vật đặt tại tiêu điểm: chùm tia ló song song, không cho ảnh.') : 'Thấu kính phân kì luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật, nằm trong khoảng tiêu cự.');
  }

  const tcTrongChu = (s) => { const c = String(s).toLowerCase(); if (/không (cho|có|tạo).*ảnh/.test(c)) return 'khong_anh'; const that = /thật/.test(c) ? 'that' : /ảo/.test(c) ? 'ao' : null, ch = /ngược/.test(c) ? 'nguoc' : /cùng chiều/.test(c) ? 'cung' : null, co = /lớn hơn/.test(c) ? 'lon' : /nhỏ hơn/.test(c) ? 'nho' : /bằng/.test(c) ? 'bang' : null; return that && ch && co ? that + ',' + ch + ',' + co : null; };
  function kiemChung(cau, d) {
    const kc = cau.kiemChung, loai = d.loai, f = +d.f, dd = +d.d;
    if (!['hoi_tu', 'phan_ki'].includes(loai) || !(f > 0) || !(dd > 0)) return { hopLe: false, lyDo: 'Thiếu dữ liệu thấu kính' };
    if (kc.loai === 'tinh_chat_anh') { const e = maTC(tinhChat(loai, f, dd)); if (String(kc.giaTri).trim() !== e) return { hopLe: false, lyDo: 'Tính chất đúng là ' + e }; return T.kiemLuaChon(cau, (s) => tcTrongChu(s) === e, e); }
    if (kc.loai === 'khoang_cach_anh') { const e = Math.abs(khoangCachAnh(loai, f, dd)); return T.kiemSo(cau, e, 'cm'); }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }
  const MP = (loai, f, d) => ({ moTa: 'Dựng ảnh trên mô phỏng', thamSo: { loai, f, d } });
  function taoCauHoi(kyNang, mucDo) {
    const f = T.chon([5, 8, 10, 12]);
    const cau = (loai, d, de) => { const tc = tinhChat(loai, f, d), dung = chuTC(tc), cacTC = [{ that: true, nguoc: true, co: 'nho' }, { that: true, nguoc: true, co: 'lon' }, { that: true, nguoc: true, co: 'bang' }, { that: false, nguoc: false, co: 'lon' }, { that: false, nguoc: false, co: 'nho' }, { that: true, nguoc: false, co: 'lon' }];
      return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: de, dung, sai: T.xaoTron(cacTC.filter((x) => chuTC(x) !== dung).map((x) => [chuTC(x), loai === 'phan_ki' ? 'NHAM_HOI_TU_PHAN_KI' : x.that !== (tc && tc.that) ? 'NHAM_THAT_AO' : 'NHAM_VUNG_DAT_VAT'])), goiY: loai === 'phan_ki' ? 'Thấu kính phân kì cho ảnh như thế nào với mọi vị trí vật?' : 'So sánh d với f và 2f.', giaiThich: `${loai === 'hoi_tu' ? 'Thấu kính hội tụ' : 'Thấu kính phân kì'}, f = ${f} cm, d = ${d} cm → ${dung.toLowerCase()}.`, moPhong: MP(loai, f, d), kiemChung: { loai: 'tinh_chat_anh', duLieu: { loai, f, d }, giaTri: maTC(tc) } }); };
    switch (kyNang) {
      case 'tinh_chat_anh_hoi_tu': { const d = mucDo === 1 ? T.chon([3 * f, 2 * f]) : mucDo === 2 ? T.chon([1.5 * f, 3 * f, 2 * f]) : T.chon([0.5 * f, 1.5 * f]); return cau('hoi_tu', d, `Đặt vật AB vuông góc với trục chính của thấu kính hội tụ có tiêu cự ${f} cm, cách thấu kính ${T.soVN(d, 1)} cm. Ảnh của AB có đặc điểm:`); }
      case 'tinh_chat_anh_phan_ki': { const d = T.chon([0.5 * f, f, 2 * f, 3 * f]); return cau('phan_ki', d, `Đặt vật AB trước thấu kính phân kì tiêu cự ${f} cm, cách thấu kính ${T.soVN(d, 1)} cm. Ảnh của AB có đặc điểm:`); }
      case 'kinh_lup': { if (mucDo < 3) { const d = 0.5 * f; return cau('hoi_tu', d, `Dùng kính lúp (thấu kính hội tụ, f = ${f} cm) quan sát con kiến đặt cách kính ${T.soVN(d, 1)} cm. Ảnh con kiến là:`); }
        const d = 0.5 * f, e = Math.abs(khoangCachAnh('hoi_tu', f, d));
        return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Kính lúp có tiêu cự ${f} cm, vật đặt cách kính ${T.soVN(d, 1)} cm. Dùng tam giác đồng dạng (hoặc công thức 1/f = 1/d − 1/d' cho ảnh ảo), ảnh ảo cách kính bao nhiêu cm?`, e, d: 1, donVi: 'cm', nhieu: [[d, 'NHAM_VUNG_DAT_VAT'], [f + d, 'NHAM_THAT_AO'], [f / 2, 'NHAM_VUNG_DAT_VAT'], [3 * f, 'NHAM_VUNG_DAT_VAT']], goiY: 'Vật ở giữa tiêu cự: ảnh ảo cách kính bằng tiêu cự.', giaiThich: `d' = d·f/(f − d) = ${T.soVN(e, 1)} cm; ảnh lớn gấp ${T.soVN(e / d)} lần.`, moPhong: MP('hoi_tu', f, d), kiemChung: { loai: 'khoang_cach_anh', duLieu: { loai: 'hoi_tu', f, d } } }); }
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'l6-', [
    ['nhan_biet', 1, 'Thấu kính hội tụ có đặc điểm nào?', 'Phần rìa mỏng hơn phần giữa', [['Phần rìa dày hơn phần giữa', 'NHAM_HOI_TU_PHAN_KI'], ['Hai mặt đều phẳng', 'NHAM_HOI_TU_PHAN_KI'], ['Luôn có màu xanh', 'NHAM_HOI_TU_PHAN_KI']], 'Sờ vào kính lúp.', 'Thấu kính hội tụ: rìa mỏng; phân kì: rìa dày.'],
    ['nhan_biet', 2, 'Chiếu chùm tia sáng song song với trục chính vào thấu kính phân kì, chùm tia ló:', 'Loe rộng ra, có đường kéo dài đi qua tiêu điểm', [['Hội tụ tại tiêu điểm', 'NHAM_HOI_TU_PHAN_KI'], ['Vẫn song song', 'NHAM_TIA_DAC_BIET'], ['Bị phản xạ ngược lại', 'NHAM_TIA_DAC_BIET']], '"Phân kì" nghĩa là gì?', 'Phân kì làm chùm sáng loe ra.'],
    ['tia_dac_biet', 1, 'Tia sáng đi qua quang tâm của thấu kính thì:', 'Tiếp tục truyền thẳng, không đổi hướng', [['Bị lệch về tiêu điểm', 'NHAM_TIA_DAC_BIET'], ['Bị phản xạ trở lại', 'NHAM_TIA_DAC_BIET'], ['Song song với trục chính', 'NHAM_TIA_DAC_BIET']], 'Tia màu xanh trên mô phỏng.', 'Tia qua quang tâm truyền thẳng.'],
    ['tia_dac_biet', 2, 'Tia tới song song với trục chính của thấu kính hội tụ cho tia ló:', "Đi qua tiêu điểm F'", [['Song song với trục chính', 'NHAM_TIA_DAC_BIET'], ['Đi qua quang tâm', 'NHAM_TIA_DAC_BIET'], ["Có đường kéo dài qua F'", 'NHAM_HOI_TU_PHAN_KI']], 'Tia màu đỏ trên mô phỏng.', "Tia song song trục chính → tia ló qua F'."],
    ['tia_dac_biet', 3, 'Để dựng ảnh của một điểm sáng qua thấu kính, cần tối thiểu bao nhiêu tia sáng đặc biệt?', '2 tia', [['1 tia', 'NHAM_TIA_DAC_BIET'], ['3 tia', 'NHAM_TIA_DAC_BIET'], ['4 tia', 'NHAM_TIA_DAC_BIET']], 'Ảnh là giao điểm.', 'Giao điểm của 2 tia ló (hoặc đường kéo dài) là ảnh.'],
    ['ung_dung', 1, 'Kính lúp thực chất là:', 'Thấu kính hội tụ có tiêu cự ngắn', [['Thấu kính phân kì', 'NHAM_HOI_TU_PHAN_KI'], ['Gương phẳng', 'NHAM_HOI_TU_PHAN_KI'], ['Lăng kính', 'NHAM_HOI_TU_PHAN_KI']], 'Phóng to vật nhỏ.', 'Kính lúp là thấu kính hội tụ tiêu cự ngắn.'],
    ['ung_dung', 2, 'Muốn quan sát vật nhỏ qua kính lúp, phải đặt vật:', 'Trong khoảng tiêu cự của kính', [['Ngoài khoảng 2f', 'NHAM_VUNG_DAT_VAT'], ['Đúng tại tiêu điểm', 'NHAM_VUNG_DAT_VAT'], ['Ở rất xa kính', 'NHAM_VUNG_DAT_VAT']], 'Cần ảnh ảo, lớn hơn vật.', 'd < f cho ảnh ảo, cùng chiều, lớn hơn vật.'],
    ['ung_dung', 3, 'Máy ảnh dùng thấu kính hội tụ để tạo ảnh trên cảm biến. Ảnh đó có đặc điểm:', 'Ảnh thật, ngược chiều, nhỏ hơn vật', [['Ảnh ảo, cùng chiều, lớn hơn vật', 'NHAM_THAT_AO'], ['Ảnh thật, cùng chiều, lớn hơn vật', 'NHAM_THAT_AO'], ['Ảnh ảo, cùng chiều, nhỏ hơn vật', 'NHAM_HOI_TU_PHAN_KI']], 'Vật ở rất xa (d > 2f).', 'Vật ở xa → ảnh thật, ngược, nhỏ hơn hứng được trên cảm biến.'],
    ['ung_dung', 2, 'Người cận thị đeo kính phân kì. Ảnh tạo bởi kính phân kì luôn:', 'Ảo, cùng chiều, nhỏ hơn vật', [['Thật, ngược chiều, lớn hơn vật', 'NHAM_HOI_TU_PHAN_KI'], ['Ảo, cùng chiều, lớn hơn vật', 'NHAM_HOI_TU_PHAN_KI'], ['Thật, ngược chiều, nhỏ hơn vật', 'NHAM_HOI_TU_PHAN_KI']], 'Đặc điểm cố định của thấu kính phân kì.', 'Thấu kính phân kì luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật.']
  ], MP('hoi_tu', 10, 25));
  const dat = (loai, f, d) => { tt.loai = loai; tt.f = f; tt.d = d; if (K) { T.datTruot(K, 'l6-f', f); T.datTruot(K, 'l6-d', d); ve(); } };
  const THU_THACH = [
    { ma: 'l6-tt1', kyNang: 'tinh_chat_anh_hoi_tu', mucDo: 2, de: 'Dùng thấu kính hội tụ, đặt vật sao cho ảnh thật BẰNG vật.', goiY: 'Vật cách thấu kính bao nhiêu lần tiêu cự?', giaiThich: 'd = 2f cho ảnh thật, ngược chiều, bằng vật (và cách thấu kính 2f).',
      batDau() { dat('hoi_tu', 10, 30); },
      kiemTra() { const t = tinhChat(tt.loai, tt.f, tt.d); return tt.loai === 'hoi_tu' && t && t.co === 'bang' ? { dat: true, phanHoi: `d = ${T.soVN(tt.d, 1)} cm = 2f.` } : { dat: false, phanHoi: chuTC(t) + '.' }; },
      giaiMau() { dat('hoi_tu', 10, 20); } },
    { ma: 'l6-tt2', kyNang: 'kinh_lup', mucDo: 3, de: 'Dùng thấu kính hội tụ như kính lúp: tạo ảnh ảo lớn gấp ít nhất 2 lần vật.', goiY: 'Đặt vật trong khoảng tiêu cự, nhưng không quá sát thấu kính.', giaiThich: 'Với d < f, ảnh ảo lớn gấp f/(f − d) lần; cần d ≥ f/2.',
      batDau() { dat('hoi_tu', 10, 30); },
      kiemTra() { const t = tinhChat(tt.loai, tt.f, tt.d); if (tt.loai !== 'hoi_tu' || !t || t.that) return { dat: false, phanHoi: 'Chưa tạo được ảnh ảo bằng thấu kính hội tụ.' }; const k = Math.abs(khoangCachAnh('hoi_tu', tt.f, tt.d) / tt.d); return k >= 2 ? { dat: true, phanHoi: `Ảnh ảo lớn gấp ${T.soVN(k)} lần.` } : { dat: false, phanHoi: `Ảnh mới lớn gấp ${T.soVN(k)} lần.` }; },
      giaiMau() { dat('hoi_tu', 10, 6); } },
    { ma: 'l6-tt3', kyNang: 'tinh_chat_anh_phan_ki', mucDo: 1, de: 'Thử mọi vị trí đặt vật với thấu kính phân kì, rồi tạo một ảnh ảo nhỏ hơn vật bằng thấu kính phân kì với vật cách kính trên 30 cm.', goiY: 'Chọn thấu kính phân kì, kéo vật ra xa.', giaiThich: 'Thấu kính phân kì luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật – vật càng xa ảnh càng nhỏ.',
      batDau() { dat('hoi_tu', 10, 15); },
      kiemTra() { return tt.loai === 'phan_ki' && tt.d > 30 ? { dat: true, phanHoi: 'Ảnh ảo, cùng chiều, rất nhỏ.' } : { dat: false, phanHoi: tt.loai !== 'phan_ki' ? 'Hãy chọn thấu kính phân kì.' : 'Vật cần cách kính trên 30 cm.' }; },
      giaiMau() { dat('phan_ki', 10, 35); } }
  ];
  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'nhan_biet', ten: 'Nhận biết thấu kính', moTa: 'Hội tụ: rìa mỏng; phân kì: rìa dày' },
      { ma: 'tia_dac_biet', ten: 'Tia sáng đặc biệt', moTa: 'Qua quang tâm; song song trục chính' },
      { ma: 'tinh_chat_anh_hoi_tu', ten: 'Ảnh qua thấu kính hội tụ', moTa: 'Tính chất ảnh theo vị trí vật' },
      { ma: 'tinh_chat_anh_phan_ki', ten: 'Ảnh qua thấu kính phân kì', moTa: 'Luôn ảo, cùng chiều, nhỏ hơn' },
      { ma: 'kinh_lup', ten: 'Kính lúp', moTa: 'Cách dùng, độ phóng to' },
      { ma: 'ung_dung', ten: 'Ứng dụng', moTa: 'Máy ảnh, kính cận, kính lúp' }
    ],
    maLoi: [
      { ma: 'NHAM_HOI_TU_PHAN_KI', ten: 'Nhầm thấu kính hội tụ và phân kì', giaiThich: 'Hội tụ: rìa mỏng, có thể cho ảnh thật; phân kì: rìa dày, luôn cho ảnh ảo nhỏ hơn.', moPhongGoiY: { moTa: 'Đổi loại thấu kính', thamSo: { loai: 'phan_ki', f: 10, d: 20 } } },
      { ma: 'NHAM_THAT_AO', ten: 'Nhầm ảnh thật và ảnh ảo', giaiThich: 'Ảnh thật ngược chiều, hứng được trên màn; ảnh ảo cùng chiều, không hứng được.', moPhongGoiY: { moTa: 'Đưa vật qua tiêu điểm', thamSo: { loai: 'hoi_tu', f: 10, d: 8 } } },
      { ma: 'NHAM_VUNG_DAT_VAT', ten: 'Nhầm vùng đặt vật', giaiThich: 'd > 2f: ảnh nhỏ hơn; f < d < 2f: lớn hơn; d < f: ảnh ảo lớn hơn.', moPhongGoiY: { moTa: 'Kéo vật qua các vùng', thamSo: { loai: 'hoi_tu', f: 10, d: 15 } } },
      { ma: 'NHAM_TIA_DAC_BIET', ten: 'Vẽ sai tia đặc biệt', giaiThich: "Tia qua O truyền thẳng; tia song song trục chính → qua F' (hội tụ).", moPhongGoiY: { moTa: 'Xem hai tia đặc biệt', thamSo: { loai: 'hoi_tu', f: 10, d: 25 } } }
    ],
    phamViKienThuc: 'Thấu kính hội tụ (rìa mỏng) và phân kì (rìa dày); quang tâm O, trục chính, tiêu điểm F, F\', tiêu cự f; hai tia đặc biệt; tính chất ảnh qua thấu kính hội tụ theo vị trí vật (d > 2f, d = 2f, f < d < 2f, d < f, d = f không cho ảnh); thấu kính phân kì luôn cho ảnh ảo, cùng chiều, nhỏ hơn; kính lúp; máy ảnh, kính cận. Lựa chọn về tính chất ảnh viết dạng "Ảnh thật, ngược chiều, nhỏ hơn vật". moPhong.thamSo dạng {"loai":"hoi_tu","f":10,"d":25} (đơn vị cm).',
    quyUocKiemChung: 'duLieu là chuỗi JSON. tinh_chat_anh: {"loai":"hoi_tu","f":10,"d":25} → "that,nguoc,nho" (dạng thật/ảo: that|ao; chiều: nguoc|cung; độ lớn: nho|lon|bang; d = f với hội tụ → "khong_anh"). khoang_cach_anh: {"loai","f","d"} → khoảng cách ảnh tới thấu kính (cm, giá trị dương).',
    loaiKiemChung: ['tinh_chat_anh', 'khoang_cach_anh'],
    veHoc, moPhongTheo(ts) { dat(ts && ts.loai === 'phan_ki' ? 'phan_ki' : 'hoi_tu', Math.min(15, Math.max(5, +ts.f || 10)), Math.min(38, Math.max(2, +ts.d || 25))); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_thau_kinh', ten: 'Nhà quang học nhí' },
    kiemThu() { return [{ ten: 'Hội tụ f = 10: d = 30 → thật ngược nhỏ; d = 5 → ảo cùng lớn; d = 20 → bằng', dat: maTC(tinhChat('hoi_tu', 10, 30)) === 'that,nguoc,nho' && maTC(tinhChat('hoi_tu', 10, 5)) === 'ao,cung,lon' && maTC(tinhChat('hoi_tu', 10, 20)) === 'that,nguoc,bang' }]; }
  });
})();
