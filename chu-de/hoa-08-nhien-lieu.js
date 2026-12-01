/* =========================================================
   HOÁ HỌC 8: NHIÊN LIỆU VÀ NĂNG LƯỢNG
   Nhiệt lượng toả ra, khí CO₂ thải ra, sử dụng nhiên liệu hiệu quả, an toàn.
   ========================================================= */
(function () {
  const T = PTN.tienIch, H = PTN.hoa;
  const ID = 'hoa-nhien-lieu';
  // q: năng suất toả nhiệt (MJ/kg, giá trị gần đúng); ct: công thức dùng để ước tính CO₂
  const NL = {
    cui: { ten: 'Củi khô', q: 10, ct: 'C6H10O5', loai: 'rắn', ghi: 'coi như cellulose' },
    than: { ten: 'Than đá', q: 27, ct: 'C', loai: 'rắn', ghi: 'coi như carbon tinh khiết' },
    con: { ten: 'Cồn (ethylic alcohol)', q: 27, ct: 'C2H6O', loai: 'lỏng', ghi: '' },
    xang: { ten: 'Xăng', q: 46, ct: 'C8H18', loai: 'lỏng', ghi: 'coi như octane' },
    gas: { ten: 'Khí đốt (gas)', q: 44, ct: 'C4H10', loai: 'khí', ghi: 'coi như butane' },
    metan: { ten: 'Biogas (methane)', q: 50, ct: 'CH4', loai: 'khí', ghi: '' },
    hydro: { ten: 'Hydrogen', q: 120, ct: 'H2', loai: 'khí', ghi: '' }
  };
  const co2MoiGam = (k) => { const n = NL[k], a = H.phanTich(n.ct); return ((a.C || 0) * 44) / H.M(n.ct); };
  const NUOC = 2, C_NUOC = 4.2, T0 = 25, HIEU_SUAT = 0.5; // 2 kg nước, kJ/(kg·K), bếp hiệu suất 50%
  const Q_SOI = Math.round(NUOC * C_NUOC * (100 - T0) / HIEU_SUAT); // kJ nhiên liệu cần toả ra

  const tt = { nl: 'cui', m: 0, ghi: null };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Nhiên liệu</h2>
        <p><b>Nhiên liệu</b> là chất cháy được, khi cháy toả nhiều nhiệt: rắn (củi, than), lỏng (xăng, dầu, cồn), khí (khí thiên nhiên, gas, biogas, hydrogen). Phần lớn nhiên liệu chứa carbon nên khi cháy thải ra <b>CO₂</b> – khí gây hiệu ứng nhà kính; than, dầu còn thải SO₂ gây mưa acid.</p>
        <p><b>Năng suất toả nhiệt q</b> (MJ/kg): nhiệt lượng toả ra khi đốt cháy hoàn toàn 1 kg nhiên liệu. Khi m tính bằng gam: <b>Q (kJ) = q × m</b>.</p>
        <p>Sử dụng nhiên liệu hiệu quả: cung cấp đủ không khí, tăng diện tích tiếp xúc (chẻ nhỏ củi, phun xăng thành sương), điều chỉnh lượng nhiên liệu phù hợp. Ưu tiên năng lượng sạch, tái tạo.</p></div>
      <div class="the khung-mo-phong"><h2>2. Đun sôi nồi nước</h2>
        <p>Nồi chứa ${NUOC} kg nước ở ${T0} °C, bếp có hiệu suất ${HIEU_SUAT * 100}% (một nửa nhiệt lượng làm nóng nước).</p>
        <label class="o-chon">Nhiên liệu <select id="h8-nl">${Object.entries(NL).map(([k, v]) => `<option value="${k}">${v.ten} (q = ${v.q} MJ/kg)</option>`).join('')}</select></label>
        ${T.thanhTruot('h8-m', 'Khối lượng đốt', 0, 200, 0.5, tt.m, 'g')}
        <svg class="mo-phong" id="h8-svg" viewBox="0 0 820 220" role="img" aria-label="Nồi nước trên bếp"></svg><div id="h8-so"></div><p class="nhan-xet" id="h8-nx"></p></div>`;
    khung.querySelector('#h8-nl').value = tt.nl;
    khung.querySelector('#h8-nl').onchange = (e) => { tt.nl = e.target.value; ve(); };
    T.ganTruot(khung, 'h8-m', (v) => { tt.m = v; ve(); });
    ve();
  }
  const nhietLuong = () => NL[tt.nl].q * tt.m;
  const nhietDo = () => Math.min(100, Math.round((T0 + (nhietLuong() * HIEU_SUAT) / (NUOC * C_NUOC)) * 100) / 100);
  const co2 = () => co2MoiGam(tt.nl) * tt.m;
  function ve() {
    if (!K) return;
    const t = nhietDo(), soi = t >= 100, n = NL[tt.nl];
    const muc = 130 - (t - 25) * 0.8;
    K.querySelector('#h8-svg').innerHTML = `<rect x="320" y="60" width="180" height="100" rx="8" fill="#eceff1" stroke="#546e7a" stroke-width="3"/><rect x="323" y="80" width="174" height="77" fill="${soi ? '#90caf9' : `rgb(${170 + t * 0.8},${215 - t * 0.6},${245 - t * 1.2})`}"/>
      ${soi ? Array.from({ length: 8 }, (_, i) => `<circle cx="${340 + i * 20}" cy="140" r="5" fill="#fff"><animate attributeName="cy" values="150;85" dur="${0.6 + (i % 3) * 0.2}s" repeatCount="indefinite"/></circle>`).join('') + '<path d="M360 50 q10 -20 0 -40 M410 50 q10 -20 0 -40 M460 50 q10 -20 0 -40" stroke="#b0bec5" stroke-width="3" fill="none"/>' : ''}
      ${tt.m > 0 ? `<path d="M380 195 q15 -30 30 0 q15 -30 30 0" fill="${tt.nl === 'hydro' || tt.nl === 'metan' || tt.nl === 'gas' ? '#42a5f5' : '#ff7043'}"/>` : ''}<rect x="340" y="196" width="140" height="10" fill="#37474f"/>
      <rect x="600" y="40" width="20" height="140" rx="10" fill="#fff" stroke="#546e7a"/><rect x="603" y="${180 - (t / 100) * 137}" width="14" height="${(t / 100) * 137}" rx="7" fill="#e53935"/><text x="630" y="${185 - (t / 100) * 137}" font-size="14" font-weight="700">${T.soVN(t, 1)} °C</text>
      <rect x="120" y="${muc}" width="${Math.min(140, co2() * 0.7)}" height="18" fill="#9e9e9e"/><text x="120" y="${muc - 6}" font-size="12">CO₂ thải ra</text>`;
    K.querySelector('#h8-so').innerHTML = T.bangSo([['Nhiệt lượng toả ra', T.soVN(nhietLuong(), 1) + ' kJ'], ['Cần để sôi', T.soVN(Q_SOI, 0) + ' kJ'], ['Nhiệt độ nước', T.soVN(t, 1) + ' °C'], ['CO₂ thải ra', T.soVN(co2(), 1) + ' g']]);
    K.querySelector('#h8-nx').innerHTML = tt.m === 0 ? 'Chọn nhiên liệu và kéo thanh khối lượng.' : (soi ? `💧 Nước đã sôi! Dùng ${T.soVN(tt.m, 1)} g ${n.ten.toLowerCase()}, thải ${T.soVN(co2(), 1)} g CO₂.` : `Nước mới ${T.soVN(t, 1)} °C.`) + (n.ghi ? ` <small>(CO₂ ước tính, ${n.ghi})</small>` : '') + (tt.nl === 'hydro' ? ' Hydrogen cháy chỉ tạo nước – nhiên liệu sạch.' : '');
    if (API && tt.ghi !== tt.nl && tt.m > 0) { tt.ghi = tt.nl; API.ghiHoatDongHoc('dot_nhien_lieu', tt.nl); }
  }

  /* ---------- Kiểm chứng ---------- */
  function kiemChung(cau, d) {
    const n = NL[d.nl];
    if (!n) return { hopLe: false, lyDo: 'Nhiên liệu không hỗ trợ' };
    switch (cau.kiemChung.loai) {
      case 'nhiet_luong': return T.kiemSo(cau, n.q * +d.m, 'kJ');
      case 'khoi_luong_can': return T.kiemSo(cau, +d.Q / n.q, 'g');
      case 'khoi_luong_co2': return T.kiemSo(cau, co2MoiGam(d.nl) * +d.m, 'g');
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- Sinh câu hỏi ---------- */
  const MP = (nl) => ({ moTa: 'Đun nước bằng ' + NL[nl].ten.toLowerCase(), thamSo: { nl } });
  function taoCauHoi(kyNang, mucDo) {
    if (kyNang === 'nhiet_luong') {
      const nl = T.chon(['cui', 'than', 'xang', 'gas', 'hydro']), n = NL[nl];
      if (mucDo <= 2) { const m = mucDo === 1 ? T.chon([100, 200, 500, 1000]) : T.chon([25, 40, 150, 2500]); const e = n.q * m; return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Năng suất toả nhiệt của ${n.ten.toLowerCase()} là ${n.q} MJ/kg. Đốt cháy hoàn toàn ${m.toLocaleString('vi-VN')} g ${n.ten.toLowerCase()} toả ra nhiệt lượng:`, e, d: 1, donVi: 'kJ', nhieu: [[n.q * m * 1000, 'SAI_DON_VI'], [(n.q * m) / 1000, 'SAI_DON_VI'], [n.q + m, 'SAI_CONG_THUC_Q'], [m / n.q, 'SAI_CONG_THUC_Q']], goiY: '1 MJ/kg = 1 kJ/g. Q (kJ) = q × m (g).', giaiThich: `Q = ${n.q} × ${m} = ${e.toLocaleString('vi-VN')} kJ.`, moPhong: MP(nl), kiemChung: { loai: 'nhiet_luong', duLieu: { nl, m } } }); }
      const Q = T.chon([630, 1260, 2520, 840]), e = Q / n.q;
      return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Cần một nhiệt lượng ${Q.toLocaleString('vi-VN')} kJ. Khối lượng ${n.ten.toLowerCase()} (q = ${n.q} MJ/kg) cần đốt cháy hoàn toàn là:`, e, d: 2, donVi: 'g', nhieu: [[Q * n.q, 'SAI_CONG_THUC_Q'], [Q / n.q / 1000, 'SAI_DON_VI'], [(Q / n.q) * 2, 'SAI_CONG_THUC_Q'], [Q / n.q * 1000, 'SAI_DON_VI']], goiY: 'm (g) = Q (kJ) / q (MJ/kg).', giaiThich: `m = ${Q} / ${n.q} = ${T.soVN(e)} g.`, moPhong: MP(nl), kiemChung: { loai: 'khoi_luong_can', duLieu: { nl, Q } } });
    }
    if (kyNang === 'moi_truong') {
      if (mucDo === 1) return null;
      const nl = mucDo === 2 ? T.chon(['than', 'metan']) : T.chon(['gas', 'xang', 'con']), n = NL[nl], m = T.chon([12, 16, 46, 58, 100]), e = co2MoiGam(nl) * m, a = H.phanTich(n.ct);
      return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Đốt cháy hoàn toàn ${m} g ${H.ct(n.ct)} (${n.ten.toLowerCase()}${n.ghi ? ', ' + n.ghi : ''}). Khối lượng CO₂ tạo thành là:`, e, d: 2, donVi: 'g', nhieu: [[m, 'SAI_TI_LE_MOL'], [(m / H.M(n.ct)) * 44, 'SAI_TI_LE_MOL'], [(m / H.M(n.ct)) * (a.C || 1) * 22.4, 'SAI_TI_LE_MOL'], [e * 2, 'SAI_TI_LE_MOL'], [(m * 12) / 44, 'SAI_TI_LE_MOL']], goiY: `Mỗi phân tử ${H.ct(n.ct)} tạo ${a.C} phân tử CO₂ (bảo toàn C).`, giaiThich: `n = ${m}/${H.M(n.ct)} mol → n(CO₂) = ${a.C} × n → m(CO₂) = ${T.soVN(e)} g.`, moPhong: MP(nl), kiemChung: { loai: 'khoi_luong_co2', duLieu: { nl, m } } });
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'h8-', [
    ['phan_loai', 1, 'Nhiên liệu nào sau đây là nhiên liệu khí?', 'Khí biogas', [['Than đá', 'NHAM_PHAN_LOAI'], ['Xăng', 'NHAM_PHAN_LOAI'], ['Củi', 'NHAM_PHAN_LOAI']], 'Ở nhiệt độ thường là chất khí.', 'Biogas (methane) là nhiên liệu khí.'],
    ['phan_loai', 2, 'Nhiên liệu hoá thạch gồm:', 'Than đá, dầu mỏ, khí thiên nhiên', [['Củi, rơm, rạ', 'NHAM_PHAN_LOAI'], ['Hydrogen, cồn', 'NHAM_PHAN_LOAI'], ['Gió, ánh sáng mặt trời', 'NHAM_PHAN_LOAI']], 'Hình thành từ xác sinh vật hàng triệu năm.', 'Than, dầu, khí thiên nhiên là nhiên liệu hoá thạch, không tái tạo.'],
    ['phan_loai', 3, 'Vì sao hydrogen được coi là nhiên liệu sạch?', 'Vì khi cháy chỉ tạo ra nước', [['Vì hydrogen rất rẻ', 'NHAM_PHAN_LOAI'], ['Vì hydrogen không cháy', 'NHAM_PHAN_LOAI'], ['Vì hydrogen tạo ít CO₂ hơn than', 'NHAM_MOI_TRUONG']], '2H₂ + O₂ → 2H₂O.', 'Không có carbon nên không tạo CO₂.'],
    ['moi_truong', 1, 'Khí thải nào từ việc đốt nhiên liệu là nguyên nhân chính gây hiệu ứng nhà kính?', 'CO₂', [['O₂', 'NHAM_MOI_TRUONG'], ['N₂', 'NHAM_MOI_TRUONG'], ['H₂O', 'NHAM_MOI_TRUONG']], 'Khí tạo ra khi đốt carbon.', 'CO₂ giữ nhiệt trong khí quyển.'],
    ['moi_truong', 2, 'Đốt than đá có lẫn lưu huỳnh thải ra khí SO₂ gây ra:', 'Mưa acid', [['Thủng tầng ozone', 'NHAM_MOI_TRUONG'], ['Tăng oxygen trong không khí', 'NHAM_MOI_TRUONG'], ['Nước biển ngọt hơn', 'NHAM_MOI_TRUONG']], 'SO₂ là oxide acid.', 'SO₂ tan trong nước mưa tạo acid.'],
    ['su_dung', 1, 'Để củi cháy tốt hơn, người ta thường:', 'Chẻ nhỏ củi và xếp thưa để có nhiều không khí', [['Xếp củi thật chặt', 'NHAM_SU_DUNG'], ['Tưới nước lên củi', 'NHAM_SU_DUNG'], ['Đậy kín bếp', 'NHAM_SU_DUNG']], 'Tăng diện tích tiếp xúc với oxygen.', 'Chẻ nhỏ, xếp thưa giúp cháy hoàn toàn.'],
    ['su_dung', 2, 'Khi bếp gas có ngọn lửa màu vàng và có muội đen, nguyên nhân thường là:', 'Thiếu không khí, gas cháy không hoàn toàn', [['Thừa không khí', 'NHAM_SU_DUNG'], ['Gas quá sạch', 'NHAM_SU_DUNG'], ['Nồi quá nhẹ', 'NHAM_SU_DUNG']], 'Ngọn lửa xanh là cháy hoàn toàn.', 'Cần chỉnh cửa gió để có đủ không khí.'],
    ['su_dung', 3, 'Khi phát hiện rò rỉ gas trong bếp, việc làm đúng là:', 'Khoá van gas, mở cửa cho thoáng, không bật/tắt thiết bị điện', [['Bật quạt điện để thổi gas ra', 'NHAM_SU_DUNG'], ['Bật lửa để kiểm tra chỗ rò', 'NHAM_SU_DUNG'], ['Đóng kín cửa lại', 'NHAM_SU_DUNG']], 'Tia lửa điện có thể gây nổ.', 'Ngắt nguồn gas, thông gió, tránh tia lửa.'],
    ['nhiet_luong', 1, 'Năng suất toả nhiệt của nhiên liệu cho biết:', 'Nhiệt lượng toả ra khi đốt cháy hoàn toàn 1 kg nhiên liệu', [['Nhiệt độ của ngọn lửa', 'SAI_CONG_THUC_Q'], ['Thời gian nhiên liệu cháy hết', 'SAI_CONG_THUC_Q'], ['Khối lượng CO₂ thải ra', 'NHAM_MOI_TRUONG']], 'Đơn vị MJ/kg.', 'q = Q/m.']
  ], MP('cui'));

  const datLai = () => { tt.nl = 'cui'; tt.m = 0; if (K) { K.querySelector('#h8-nl').value = 'cui'; T.datTruot(K, 'h8-m', 0); ve(); } };
  const THU_THACH = [
    { ma: 'h8-tt1', kyNang: 'nhiet_luong', mucDo: 1, de: 'Đun sôi nồi nước (100 °C).', goiY: `Cần nhiên liệu toả ra ${Q_SOI} kJ.`, giaiThich: `Q nước = 2 × 4,2 × 75 = 630 kJ; hiệu suất 50% → cần ${Q_SOI} kJ.`,
      batDau: datLai, kiemTra() { return nhietDo() >= 100 ? { dat: true, phanHoi: `Nước sôi với ${T.soVN(tt.m, 1)} g ${NL[tt.nl].ten.toLowerCase()}.` } : { dat: false, phanHoi: `Nước mới ${T.soVN(nhietDo(), 1)} °C.` }; }, giaiMau() { tt.nl = 'cui'; tt.m = 130; } },
    { ma: 'h8-tt2', kyNang: 'moi_truong', mucDo: 3, de: 'Đun sôi nồi nước mà lượng CO₂ thải ra không quá 75 g.', goiY: 'So sánh CO₂ của từng nhiên liệu khi đun sôi. Nhiên liệu nào có q lớn và ít carbon?', giaiThich: 'Biogas (methane) cần ≈ 25 g, thải ≈ 69 g CO₂; hydrogen không thải CO₂.',
      batDau: datLai, kiemTra() { if (nhietDo() < 100) return { dat: false, phanHoi: 'Nước chưa sôi.' }; return co2() <= 75 ? { dat: true, phanHoi: `Sôi rồi, chỉ thải ${T.soVN(co2(), 1)} g CO₂.` } : { dat: false, phanHoi: `Nước sôi nhưng thải ${T.soVN(co2(), 1)} g CO₂.` }; }, giaiMau() { tt.nl = 'metan'; tt.m = 25.5; } },
    { ma: 'h8-tt3', kyNang: 'nhiet_luong', mucDo: 2, de: 'Đun sôi nồi nước chỉ với không quá 12 g nhiên liệu.', goiY: 'Chọn nhiên liệu có năng suất toả nhiệt lớn nhất.', giaiThich: `Hydrogen q = 120 MJ/kg: m = ${Q_SOI}/120 = 10,5 g.`,
      batDau: datLai, kiemTra() { if (nhietDo() < 100) return { dat: false, phanHoi: 'Nước chưa sôi.' }; return tt.m <= 12 ? { dat: true, phanHoi: `Chỉ ${T.soVN(tt.m, 1)} g ${NL[tt.nl].ten.toLowerCase()}.` } : { dat: false, phanHoi: `Đã dùng ${T.soVN(tt.m, 1)} g.` }; }, giaiMau() { tt.nl = 'hydro'; tt.m = 10.5; } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'phan_loai', ten: 'Các loại nhiên liệu', moTa: 'Rắn, lỏng, khí; hoá thạch, tái tạo, nhiên liệu sạch' },
      { ma: 'nhiet_luong', ten: 'Nhiệt lượng toả ra', moTa: 'Q = q × m' },
      { ma: 'moi_truong', ten: 'Nhiên liệu và môi trường', moTa: 'CO₂, SO₂, CO; tính lượng CO₂' },
      { ma: 'su_dung', ten: 'Sử dụng hiệu quả, an toàn', moTa: 'Cung cấp đủ không khí, xử lí rò rỉ gas' }
    ],
    maLoi: [
      { ma: 'NHAM_PHAN_LOAI', ten: 'Nhầm loại nhiên liệu', giaiThich: 'Hoá thạch: than, dầu, khí thiên nhiên; sạch: hydrogen.', moPhongGoiY: { moTa: 'Thử hydrogen', thamSo: { nl: 'hydro' } } },
      { ma: 'SAI_CONG_THUC_Q', ten: 'Sai công thức nhiệt lượng', giaiThich: 'Q = q × m.', moPhongGoiY: { moTa: 'Đun bằng than', thamSo: { nl: 'than' } } },
      { ma: 'SAI_DON_VI', ten: 'Đổi sai đơn vị', giaiThich: '1 MJ/kg = 1 kJ/g; 1 MJ = 1000 kJ.', moPhongGoiY: { moTa: 'Đun bằng gas', thamSo: { nl: 'gas' } } },
      { ma: 'SAI_TI_LE_MOL', ten: 'Tính sai lượng CO₂', giaiThich: 'Số mol CO₂ = số nguyên tử C × số mol nhiên liệu; m = n × 44.', moPhongGoiY: { moTa: 'Đun bằng biogas', thamSo: { nl: 'metan' } } },
      { ma: 'NHAM_MOI_TRUONG', ten: 'Nhầm tác động môi trường', giaiThich: 'CO₂: hiệu ứng nhà kính; SO₂: mưa acid; CO: độc.', moPhongGoiY: { moTa: 'Đun bằng than', thamSo: { nl: 'than' } } },
      { ma: 'NHAM_SU_DUNG', ten: 'Sử dụng nhiên liệu chưa đúng', giaiThich: 'Đủ không khí, tăng diện tích tiếp xúc, an toàn khi rò rỉ gas.', moPhongGoiY: { moTa: 'Đun bằng củi', thamSo: { nl: 'cui' } } }
    ],
    phamViKienThuc: 'KHTN 9 – Nhiên liệu rắn, lỏng, khí; nhiên liệu hoá thạch, nhiên liệu sạch (hydrogen); năng suất toả nhiệt q (MJ/kg): củi 10, than đá 27, cồn 27, xăng 46, khí đốt 44, biogas 50, hydrogen 120 (giá trị gần đúng dùng trong ứng dụng); Q (kJ) = q × m (g). Tác động môi trường (CO2, SO2, CO), sử dụng hiệu quả và an toàn. moPhong.thamSo: {"nl":"than"} (cui, than, con, xang, gas, metan, hydro).',
    quyUocKiemChung: 'duLieu là chuỗi JSON, nl ∈ cui | than | con | xang | gas | metan | hydro. nhiet_luong: {"nl":"than","m":100} → Q (kJ) với m tính bằng gam. khoi_luong_can: {"nl":"gas","Q":1260} → m (g). khoi_luong_co2: {"nl":"metan","m":16} → g CO₂ (than coi là C, xăng là C8H18, gas là C4H10, cồn là C2H6O).',
    loaiKiemChung: ['nhiet_luong', 'khoi_luong_can', 'khoi_luong_co2'],
    veHoc,
    moPhongTheo(ts) { if (!K || !ts || !NL[ts.nl]) return; tt.nl = ts.nl; K.querySelector('#h8-nl').value = ts.nl; tt.m = Math.min(200, Math.ceil(Q_SOI / NL[ts.nl].q)); T.datTruot(K, 'h8-m', tt.m); ve(); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'dau_bep_xanh', ten: 'Đầu bếp xanh' },
    kiemThu() { return [{ ten: 'Cần 1260 kJ để đun sôi; biogas ≤ 75 g CO₂, gas > 75 g', dat: Q_SOI === 1260 && co2MoiGam('metan') * (1260 / 50) <= 75 && co2MoiGam('gas') * (1260 / 44) > 75 }, { ten: 'Hydrogen không tạo CO₂', dat: co2MoiGam('hydro') === 0 }]; }
  });
})();
