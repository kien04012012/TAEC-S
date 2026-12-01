/* =========================================================
   VẬT LÝ 5: LĂNG KÍNH, TÁN SẮC ÁNH SÁNG VÀ MÀU SẮC VẬT
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'ly-lang-kinh';
  const PHO = [['đỏ', '#e53935'], ['da cam', '#fb8c00'], ['vàng', '#fdd835'], ['lục', '#43a047'], ['lam', '#1e88e5'], ['chàm', '#3949ab'], ['tím', '#8e24aa']];
  const ANH_SANG = { trang: { ten: 'trắng', mau: '#ffffff' }, do: { ten: 'đỏ', mau: '#e53935' }, luc: { ten: 'xanh lục', mau: '#43a047' }, lam: { ten: 'xanh lam', mau: '#1e88e5' } };
  const VAT = { do: { ten: 'Quả táo đỏ', mau: 'do' }, luc: { ten: 'Chiếc lá xanh lục', mau: 'luc' }, lam: { ten: 'Áo xanh lam', mau: 'lam' }, trang: { ten: 'Tờ giấy trắng', mau: 'trang' }, den: { ten: 'Tấm vải đen', mau: 'den' } };
  const TEN_MAU = { do: 'đỏ', luc: 'xanh lục', lam: 'xanh lam', trang: 'trắng', den: 'đen' };
  const HEX = { do: '#e53935', luc: '#43a047', lam: '#1e88e5', trang: '#ffffff', den: '#212121' };
  // Vật màu nào tán xạ (hắt lại) tốt ánh sáng màu đó; vật trắng hắt mọi màu; vật đen không hắt màu nào
  const mauNhinThay = (vat, as) => (vat === 'den' ? 'den' : vat === 'trang' ? as : as === 'trang' ? vat : as === vat ? vat : 'den');

  const tt = { as: 'trang', vat: 'do', asVat: 'trang' };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Lăng kính và tán sắc ánh sáng</h2>
        <p><b>Lăng kính</b> là khối chất trong suốt có dạng lăng trụ tam giác. Tia sáng đơn sắc qua lăng kính bị khúc xạ hai lần và <b>lệch về phía đáy</b>.</p>
        <p><b>Tán sắc ánh sáng:</b> chùm ánh sáng trắng qua lăng kính bị tách thành dải màu <b>đỏ, da cam, vàng, lục, lam, chàm, tím</b> (quang phổ). Ánh sáng tím lệch nhiều nhất, đỏ lệch ít nhất. Lăng kính không tạo ra màu mà chỉ <b>tách</b> các màu có sẵn trong ánh sáng trắng.</p></div>
      <div class="the khung-mo-phong"><h2>2. Chiếu ánh sáng qua lăng kính</h2>
        <div class="dieu-khien"><b>Ánh sáng chiếu vào:</b><div class="nhom-nut nho" id="l5-as">${Object.entries(ANH_SANG).map(([k, v]) => `<button data-as="${k}">${v.ten}</button>`).join('')}</div></div>
        <svg class="mo-phong" id="l5-svg" viewBox="0 0 820 300" role="img" aria-label="Ánh sáng qua lăng kính"></svg><p class="nhan-xet" id="l5-nx"></p></div>
      <div class="the khung-mo-phong" id="l5-vat-khung"><h2>3. Màu sắc của vật dưới các ánh sáng màu</h2>
        <div class="dieu-khien"><b>Vật:</b><div class="nhom-nut nho" id="l5-vat">${Object.entries(VAT).map(([k, v]) => `<button data-vat="${k}">${v.ten}</button>`).join('')}</div></div>
        <div class="dieu-khien"><b>Ánh sáng:</b><div class="nhom-nut nho" id="l5-asv">${Object.entries(ANH_SANG).map(([k, v]) => `<button data-asv="${k}">${v.ten}</button>`).join('')}</div></div>
        <div class="hai-cot"><svg viewBox="0 0 260 200" width="260" id="l5-phong" role="img" aria-label="Vật trong phòng tối được chiếu sáng"></svg><p class="nhan-xet" id="l5-vat-nx"></p></div></div>`;
    khung.querySelectorAll('[data-as]').forEach((b) => (b.onclick = () => { tt.as = b.dataset.as; ve(); API.ghiHoatDongHoc('chieu_lang_kinh', ANH_SANG[tt.as].ten); }));
    khung.querySelectorAll('[data-vat]').forEach((b) => (b.onclick = () => { tt.vat = b.dataset.vat; ve(); }));
    khung.querySelectorAll('[data-asv]').forEach((b) => (b.onclick = () => { tt.asVat = b.dataset.asv; ve(); API.ghiHoatDongHoc('mau_vat', VAT[tt.vat].ten + ' dưới ánh sáng ' + ANH_SANG[tt.asVat].ten); }));
    ve();
  }
  function ve() {
    if (!K) return;
    K.querySelectorAll('[data-as]').forEach((b) => b.classList.toggle('chon', b.dataset.as === tt.as));
    K.querySelectorAll('[data-vat]').forEach((b) => b.classList.toggle('chon', b.dataset.vat === tt.vat));
    K.querySelectorAll('[data-asv]').forEach((b) => b.classList.toggle('chon', b.dataset.asv === tt.asVat));
    // Lăng kính: đỉnh ở trên, đáy ở dưới
    let s = `<rect width="820" height="300" fill="#263238"/><polygon points="400,40 300,240 500,240" fill="rgba(200,230,255,.35)" stroke="#b3e5fc" stroke-width="2"/><text x="400" y="262" fill="#b3e5fc" font-size="12" text-anchor="middle">đáy lăng kính</text>
      <line x1="40" y1="150" x2="352" y2="150" stroke="${tt.as === 'trang' ? '#fff' : ANH_SANG[tt.as].mau}" stroke-width="5"/>`;
    const tia = (lech, mau) => { const ra = [445, 150 + lech * 0.4], cuoi = [790, 150 + lech * 2.2]; return `<line x1="352" y1="150" x2="${ra[0]}" y2="${ra[1]}" stroke="${mau}" stroke-width="3" opacity=".8"/><line x1="${ra[0]}" y1="${ra[1]}" x2="${cuoi[0]}" y2="${cuoi[1]}" stroke="${mau}" stroke-width="3"/>`; };
    if (tt.as === 'trang') PHO.forEach(([ten, m], i) => (s += tia(30 + i * 7, m) + `<text x="796" y="${150 + (30 + i * 7) * 2.2 + 4}" fill="${m}" font-size="11">${ten}</text>`));
    else { const viTri = { do: 0, luc: 3, lam: 4 }[tt.as]; s += tia(30 + viTri * 7, ANH_SANG[tt.as].mau); }
    s += `<rect x="790" y="180" width="6" height="110" fill="#eceff1"/><text x="770" y="175" fill="#eceff1" font-size="11" text-anchor="end">màn</text>`;
    K.querySelector('#l5-svg').innerHTML = s;
    K.querySelector('#l5-nx').innerHTML = tt.as === 'trang' ? 'Ánh sáng trắng bị <b>tán sắc</b> thành 7 màu: đỏ lệch ít nhất, tím lệch nhiều nhất (về phía đáy).' : `Ánh sáng ${ANH_SANG[tt.as].ten} là ánh sáng <b>đơn sắc</b>: qua lăng kính chỉ bị lệch về phía đáy, <b>không bị tách màu</b>.`;
    const kq = mauNhinThay(VAT[tt.vat].mau, tt.asVat), den = kq === 'den';
    K.querySelector('#l5-phong').innerHTML = `<rect width="260" height="200" fill="#111"/><polygon points="130,0 60,140 200,140" fill="${ANH_SANG[tt.asVat].mau}" opacity=".18"/><circle cx="130" cy="8" r="8" fill="${ANH_SANG[tt.asVat].mau}"/>
      <rect x="85" y="100" width="90" height="70" rx="${tt.vat === 'do' ? 40 : 8}" fill="${HEX[kq]}" stroke="#555"/><text x="130" y="192" fill="#eee" font-size="12" text-anchor="middle">${VAT[tt.vat].ten} → ${TEN_MAU[kq]}</text>`;
    K.querySelector('#l5-vat-nx').innerHTML = `<b>${VAT[tt.vat].ten}</b> dưới ánh sáng <b>${ANH_SANG[tt.asVat].ten}</b> trông màu <b>${TEN_MAU[kq]}</b>. ` + (tt.vat === 'trang' ? 'Vật màu trắng tán xạ tốt mọi ánh sáng màu.' : tt.vat === 'den' ? 'Vật màu đen hầu như không tán xạ ánh sáng màu nào.' : den ? `Vật màu ${TEN_MAU[tt.vat]} tán xạ kém ánh sáng ${ANH_SANG[tt.asVat].ten} nên trông tối (đen).` : `Vật màu ${TEN_MAU[tt.vat]} tán xạ tốt ánh sáng màu ${TEN_MAU[tt.vat]}.`);
  }

  const mauTrongChu = (s) => { const c = String(s).toLowerCase(), ds = []; if (/đỏ/.test(c)) ds.push('do'); if (/lục/.test(c)) ds.push('luc'); if (/lam/.test(c)) ds.push('lam'); if (/trắng/.test(c)) ds.push('trang'); if (/đen/.test(c)) ds.push('den'); return ds; };
  function kiemChung(cau, d) {
    const kc = cau.kiemChung;
    if (kc.loai === 'mau_vat') {
      if (!HEX[d.vat] || !ANH_SANG[d.anhSang]) return { hopLe: false, lyDo: 'Thiếu dữ liệu màu' };
      const e = mauNhinThay(d.vat, d.anhSang);
      if (String(kc.giaTri).trim() !== e) return { hopLe: false, lyDo: 'Màu đúng là ' + e };
      return T.kiemLuaChon(cau, (s) => { const ds = mauTrongChu(s); return ds.length === 1 && ds[0] === e; }, e);
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }
  const MP = { moTa: 'Thử chiếu ánh sáng màu lên vật', thamSo: { phan: 'mau_vat' } };
  function taoCauHoi(kyNang, mucDo) {
    if (kyNang !== 'mau_sac_vat') return null;
    const vat = T.chon(mucDo === 1 ? ['do', 'luc', 'lam'] : ['do', 'luc', 'lam', 'trang', 'den']), as = T.chon(mucDo === 1 ? ['trang', vat] : ['do', 'luc', 'lam']);
    const e = mauNhinThay(vat, as), cap = (m) => 'Màu ' + TEN_MAU[m];
    const nhieu = ['do', 'luc', 'lam', 'trang', 'den'].filter((m) => m !== e).map((m) => [cap(m), m === vat ? 'NHAM_MAU_VAT' : m === as ? 'NHAM_MAU_VAT' : 'NHAM_MAU_VAT']);
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Trong phòng tối, chiếu ánh sáng ${ANH_SANG[as].ten} vào ${VAT[vat].ten.toLowerCase()}. Ta thấy vật có màu gì?`, dung: cap(e), sai: T.xaoTron(nhieu), goiY: 'Vật màu nào tán xạ tốt ánh sáng màu đó; vật trắng tán xạ mọi màu; vật đen không tán xạ.', giaiThich: `${VAT[vat].ten} dưới ánh sáng ${ANH_SANG[as].ten} trông màu ${TEN_MAU[e]}.`, moPhong: { moTa: 'Thử trên mô phỏng màu sắc vật', thamSo: { phan: 'mau_vat', vat, anhSang: as } }, kiemChung: { loai: 'mau_vat', duLieu: { vat, anhSang: as }, giaTri: e } });
  }
  const MPL = { moTa: 'Chiếu ánh sáng trắng qua lăng kính', thamSo: { anhSang: 'trang' } };
  const NH = T.nganHangKhaiNiem(ID, 'l5-', [
    ['lang_kinh', 1, 'Tia sáng đơn sắc đi qua lăng kính bị lệch về phía:', 'Đáy lăng kính', [['Đỉnh lăng kính', 'NHAM_LECH_DAY'], ['Không bị lệch', 'NHAM_LECH_DAY'], ['Lúc lệch về đỉnh, lúc lệch về đáy', 'NHAM_LECH_DAY']], 'Xem mô phỏng lăng kính.', 'Tia sáng qua lăng kính luôn lệch về phía đáy.'],
    ['lang_kinh', 2, 'Tia sáng qua lăng kính bị khúc xạ mấy lần?', 'Hai lần: khi vào và khi ra khỏi lăng kính', [['Một lần', 'NHAM_LECH_DAY'], ['Không lần nào', 'NHAM_LECH_DAY'], ['Ba lần', 'NHAM_LECH_DAY']], 'Đi qua hai mặt bên.', 'Khúc xạ ở mặt bên thứ nhất và mặt bên thứ hai.'],
    ['tan_sac', 1, 'Chiếu chùm ánh sáng trắng qua lăng kính, ta thu được:', 'Một dải màu từ đỏ đến tím', [['Chùm sáng trắng lệch về đáy', 'NGHI_LANG_KINH_TAO_MAU'], ['Chỉ ánh sáng đỏ', 'NHAM_THU_TU_MAU'], ['Không có ánh sáng ló ra', 'NHAM_LECH_DAY']], 'Hiện tượng tán sắc.', 'Ánh sáng trắng bị tán sắc thành dải màu.'],
    ['tan_sac', 2, 'Nhận định nào đúng về tán sắc ánh sáng?', 'Ánh sáng trắng gồm nhiều ánh sáng màu; lăng kính chỉ tách chúng ra', [['Lăng kính nhuộm màu cho ánh sáng trắng', 'NGHI_LANG_KINH_TAO_MAU'], ['Ánh sáng đỏ qua lăng kính cũng bị tách thành 7 màu', 'NGHI_LANG_KINH_TAO_MAU'], ['Mọi màu lệch như nhau', 'NHAM_THU_TU_MAU']], 'Thử chiếu ánh sáng đỏ qua lăng kính.', 'Lăng kính không tạo màu; ánh sáng đơn sắc không bị tán sắc.'],
    ['tan_sac', 3, 'Cầu vồng sau cơn mưa được giải thích bằng hiện tượng nào?', 'Tán sắc ánh sáng Mặt Trời qua các giọt nước', [['Phản xạ toàn phần trên mây', 'NHAM_LECH_DAY'], ['Ánh sáng Mặt Trời có màu thay đổi', 'NGHI_LANG_KINH_TAO_MAU'], ['Giọt nước tự phát ra ánh sáng màu', 'NGHI_LANG_KINH_TAO_MAU']], 'Giọt nước như lăng kính nhỏ.', 'Ánh sáng trắng khúc xạ, tán sắc trong giọt nước tạo cầu vồng.'],
    ['quang_pho', 1, 'Thứ tự các màu trong quang phổ ánh sáng trắng là:', 'Đỏ, da cam, vàng, lục, lam, chàm, tím', [['Tím, vàng, đỏ, lam, lục, chàm, da cam', 'NHAM_THU_TU_MAU'], ['Đỏ, vàng, da cam, lam, lục, tím, chàm', 'NHAM_THU_TU_MAU'], ['Trắng, đen, đỏ, vàng, lục, lam, tím', 'NHAM_THU_TU_MAU']], 'Nhớ câu: "Đỏ – Cam – Vàng – Lục – Lam – Chàm – Tím".', 'Quang phổ: đỏ, da cam, vàng, lục, lam, chàm, tím.'],
    ['quang_pho', 2, 'Khi ánh sáng trắng qua lăng kính, màu nào bị lệch nhiều nhất?', 'Tím', [['Đỏ', 'NHAM_THU_TU_MAU'], ['Vàng', 'NHAM_THU_TU_MAU'], ['Các màu lệch như nhau', 'NHAM_THU_TU_MAU']], 'Màu ở cuối dải quang phổ.', 'Tím lệch nhiều nhất, đỏ lệch ít nhất.'],
    ['mau_sac_vat', 2, 'Vì sao ban ngày ta thấy lá cây có màu xanh lục?', 'Vì lá tán xạ mạnh ánh sáng màu lục trong ánh sáng trắng chiếu tới', [['Vì lá tự phát ra ánh sáng xanh lục', 'NGHI_LANG_KINH_TAO_MAU'], ['Vì lá hấp thụ ánh sáng màu lục', 'NHAM_MAU_VAT'], ['Vì ánh sáng Mặt Trời màu xanh lục', 'NHAM_MAU_VAT']], 'Vật có màu nào tán xạ mạnh màu đó.', 'Lá cây tán xạ ánh sáng lục và hấp thụ phần lớn các màu khác.'],
    ['thuc_te', 2, 'Sân khấu dùng đèn màu đỏ chiếu vào diễn viên mặc áo trắng. Khán giả thấy áo màu gì?', 'Đỏ', [['Trắng', 'NHAM_MAU_VAT'], ['Đen', 'NHAM_MAU_VAT'], ['Xanh lam', 'NHAM_MAU_VAT']], 'Vật trắng tán xạ mọi màu.', 'Áo trắng tán xạ ánh sáng đỏ nên trông màu đỏ.'],
    ['thuc_te', 3, 'Vì sao mùa hè nên mặc áo sáng màu?', 'Vì vật sáng màu hấp thụ ít ánh sáng (năng lượng) nên đỡ nóng hơn', [['Vì áo sáng màu tán xạ ít ánh sáng', 'NHAM_MAU_VAT'], ['Vì áo tối màu hắt hết ánh sáng', 'NHAM_MAU_VAT'], ['Vì màu áo không ảnh hưởng đến nhiệt', 'NHAM_MAU_VAT']], 'Vật đen hấp thụ gần hết ánh sáng.', 'Áo tối màu hấp thụ nhiều ánh sáng, nóng lên nhanh.']
  ], MPL);
  const THU_THACH = [
    { ma: 'l5-tt1', kyNang: 'mau_sac_vat', mucDo: 2, de: 'Chọn ánh sáng để quả táo đỏ trông màu ĐEN.', goiY: 'Vật đỏ tán xạ kém ánh sáng không phải màu đỏ.', giaiThich: 'Dưới ánh sáng xanh lục hoặc xanh lam, táo đỏ hầu như không hắt lại ánh sáng nên trông đen.',
      batDau() { tt.vat = 'luc'; tt.asVat = 'trang'; ve(); },
      kiemTra() { return tt.vat === 'do' && mauNhinThay('do', tt.asVat) === 'den' ? { dat: true, phanHoi: 'Táo đỏ trông đen dưới ánh sáng ' + ANH_SANG[tt.asVat].ten + '.' } : { dat: false, phanHoi: `${VAT[tt.vat].ten} đang trông màu ${TEN_MAU[mauNhinThay(VAT[tt.vat].mau, tt.asVat)]}.` }; },
      giaiMau() { tt.vat = 'do'; tt.asVat = 'lam'; ve(); } },
    { ma: 'l5-tt2', kyNang: 'mau_sac_vat', mucDo: 1, de: 'Làm cho tờ giấy trắng trông có màu xanh lam.', goiY: 'Vật trắng tán xạ mọi ánh sáng màu chiếu vào.', giaiThich: 'Chiếu ánh sáng xanh lam vào giấy trắng.',
      batDau() { tt.vat = 'do'; tt.asVat = 'trang'; ve(); },
      kiemTra() { return tt.vat === 'trang' && tt.asVat === 'lam' ? { dat: true, phanHoi: 'Giấy trắng trông màu xanh lam.' } : { dat: false, phanHoi: `${VAT[tt.vat].ten} đang trông màu ${TEN_MAU[mauNhinThay(VAT[tt.vat].mau, tt.asVat)]}.` }; },
      giaiMau() { tt.vat = 'trang'; tt.asVat = 'lam'; ve(); } },
    { ma: 'l5-tt3', kyNang: 'tan_sac', mucDo: 1, de: 'Tạo ra dải màu cầu vồng trên màn sau lăng kính.', goiY: 'Ánh sáng nào chứa đủ các màu?', giaiThich: 'Chỉ ánh sáng trắng (nhiều màu) mới bị tán sắc thành dải màu.',
      batDau() { tt.as = 'do'; ve(); },
      kiemTra() { return tt.as === 'trang' ? { dat: true, phanHoi: '7 màu: đỏ → tím.' } : { dat: false, phanHoi: 'Ánh sáng ' + ANH_SANG[tt.as].ten + ' là ánh sáng đơn sắc, không bị tách màu.' }; },
      giaiMau() { tt.as = 'trang'; ve(); } }
  ];
  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'lang_kinh', ten: 'Lăng kính', moTa: 'Đường đi tia sáng qua lăng kính' },
      { ma: 'tan_sac', ten: 'Tán sắc ánh sáng', moTa: 'Ánh sáng trắng tách thành dải màu' },
      { ma: 'quang_pho', ten: 'Quang phổ', moTa: 'Thứ tự màu, màu lệch nhiều/ít' },
      { ma: 'mau_sac_vat', ten: 'Màu sắc của vật', moTa: 'Vật màu gì dưới ánh sáng màu gì' },
      { ma: 'thuc_te', ten: 'Vận dụng thực tế', moTa: 'Cầu vồng, sân khấu, quần áo' }
    ],
    maLoi: [
      { ma: 'NHAM_LECH_DAY', ten: 'Sai hướng lệch của tia sáng', giaiThich: 'Tia sáng qua lăng kính luôn lệch về phía đáy.', moPhongGoiY: { moTa: 'Chiếu ánh sáng đỏ qua lăng kính', thamSo: { anhSang: 'do' } } },
      { ma: 'NHAM_THU_TU_MAU', ten: 'Nhầm thứ tự màu quang phổ', giaiThich: 'Đỏ – da cam – vàng – lục – lam – chàm – tím; tím lệch nhiều nhất.', moPhongGoiY: { moTa: 'Chiếu ánh sáng trắng', thamSo: { anhSang: 'trang' } } },
      { ma: 'NGHI_LANG_KINH_TAO_MAU', ten: 'Nghĩ lăng kính tạo ra màu', giaiThich: 'Các màu có sẵn trong ánh sáng trắng; lăng kính chỉ tách chúng ra.', moPhongGoiY: { moTa: 'So sánh ánh sáng trắng và ánh sáng đỏ', thamSo: { anhSang: 'do' } } },
      { ma: 'NHAM_MAU_VAT', ten: 'Nhầm màu sắc vật', giaiThich: 'Vật màu nào tán xạ tốt màu đó; vật trắng tán xạ mọi màu; vật đen không tán xạ.', moPhongGoiY: { moTa: 'Thử màu sắc vật', thamSo: { phan: 'mau_vat' } } }
    ],
    phamViKienThuc: 'Lăng kính: tia sáng khúc xạ 2 lần, lệch về phía đáy. Tán sắc: ánh sáng trắng tách thành đỏ, da cam, vàng, lục, lam, chàm, tím; tím lệch nhiều nhất, đỏ ít nhất; ánh sáng đơn sắc không bị tán sắc. Màu sắc vật: vật màu nào tán xạ tốt ánh sáng màu đó, vật trắng tán xạ mọi màu, vật đen không tán xạ; vật màu dưới ánh sáng màu khác trông tối/đen. Cầu vồng. moPhong.thamSo dạng {"anhSang":"trang"} hoặc {"phan":"mau_vat","vat":"do","anhSang":"lam"} (vat: do | luc | lam | trang | den; anhSang: trang | do | luc | lam).',
    quyUocKiemChung: 'duLieu là chuỗi JSON. mau_vat: {"vat":"do","anhSang":"luc"} → màu nhìn thấy: "do" | "luc" | "lam" | "trang" | "den"; lựa chọn đúng chứa đúng một từ màu (đỏ, xanh lục, xanh lam, trắng, đen).',
    loaiKiemChung: ['mau_vat'],
    veHoc,
    moPhongTheo(ts) {
      if (!K) return;
      if (ts && ANH_SANG[ts.anhSang] && ts.phan !== 'mau_vat') tt.as = ts.anhSang;
      if (ts && ts.phan === 'mau_vat') { if (HEX[ts.vat]) tt.vat = ts.vat; if (ANH_SANG[ts.anhSang]) tt.asVat = ts.anhSang; setTimeout(() => { const el = K.querySelector('#l5-vat-khung'); el.scrollIntoView({ behavior: 'smooth' }); T.nhay(el); }, 300); }
      ve();
    },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_lang_kinh', ten: 'Phù thuỷ cầu vồng' },
    kiemThu() { return [{ ten: 'Táo đỏ dưới ánh sáng lam → đen; giấy trắng dưới ánh sáng đỏ → đỏ', dat: mauNhinThay('do', 'lam') === 'den' && mauNhinThay('trang', 'do') === 'do' && mauNhinThay('luc', 'trang') === 'luc' }]; }
  });
})();
