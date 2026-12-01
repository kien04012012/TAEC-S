/* =========================================================
   CHỦ ĐỀ 1: LAI MỘT CẶP TÍNH TRẠNG (MENDEL)
   ---------------------------------------------------------
   ĐÂY LÀ FILE MẪU cho mọi chủ đề. Thứ tự các phần:
     1. Kiến thức nền (hàm tính toán di truyền)
     2. Hình vẽ
     3. Phần HỌC (mô phỏng)
     4. Kiểm chứng câu hỏi
     5. Bộ sinh câu hỏi tự động (dùng khi không có AI)
     6. Ngân hàng câu hỏi viết sẵn
     7. Thử thách thêm
     8. Đăng ký chủ đề (hợp đồng chung)
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'mendel-mot-cap';

  /* =========================================================
     1. KIẾN THỨC NỀN
     ========================================================= */
  // 4 tính trạng Mendel nghiên cứu (đều trội hoàn toàn)
  const TINH_TRANG = {
    mau_hat: { ten: 'Màu hạt', troi: 'vàng', lan: 'xanh', tien: 'hạt', mauTroi: '#f4c430', mauLan: '#7cb342', ve: 'hat' },
    hinh_hat: { ten: 'Hình dạng hạt', troi: 'trơn', lan: 'nhăn', tien: 'hạt', mauTroi: '#e2c15a', mauLan: '#cfae4a', ve: 'hat_nhan' },
    chieu_cao: { ten: 'Chiều cao thân', troi: 'cao', lan: 'thấp', tien: 'cây', mauTroi: '#2e7d32', mauLan: '#9ccc65', ve: 'cay' },
    mau_hoa: { ten: 'Màu hoa', troi: 'tím', lan: 'trắng', tien: 'hoa', mauTroi: '#8e24aa', mauLan: '#e0e0e0', ve: 'hoa' }
  };
  const KIEU_GEN = ['AA', 'Aa', 'aa'];
  const CAC_PHEP_LAI = [['AA', 'AA'], ['AA', 'Aa'], ['AA', 'aa'], ['Aa', 'Aa'], ['Aa', 'aa'], ['aa', 'aa']];

  // Ghép 2 alen thành kiểu gen, chữ hoa đứng trước: ('a','A') -> 'Aa'
  const ghep = (x, y) => [x, y].sort((m, n) => (m === 'A' ? 0 : 1) - (n === 'A' ? 0 : 1)).join('');
  const chuanKG = (g) => (typeof g === 'string' && /^[Aa]{2}$/.test(g) ? ghep(g[0], g[1]) : null);
  const laTroi = (kg) => kg.includes('A');
  // Lai 2 kiểu gen: trả về 4 ô Punnett, số đếm kiểu gen và kiểu hình
  const laiGiong = (p1, p2) => {
    const o = [];
    for (const x of p1) for (const y of p2) o.push(ghep(x, y));
    const kg = { AA: 0, Aa: 0, aa: 0 }, kh = { troi: 0, lan: 0 };
    o.forEach((k) => { kg[k]++; kh[laTroi(k) ? 'troi' : 'lan']++; });
    return { o, kg, kh };
  };
  // Viết tỉ lệ dạng chuẩn (dùng để kiểm chứng): "1AA:2Aa:1aa", "100%Aa", "3troi:1lan"
  const viTiLe = (dem, thuTu) => {
    const co = thuTu.filter((k) => dem[k] > 0);
    if (co.length === 1) return '100%' + co[0];
    const r = T.rutGon(co.map((k) => dem[k]));
    return co.map((k, i) => r[i] + k).join(':');
  };
  const tiLeKG = (p1, p2) => viTiLe(laiGiong(p1, p2).kg, KIEU_GEN);
  const tiLeKH = (p1, p2) => viTiLe(laiGiong(p1, p2).kh, ['troi', 'lan']);
  // Hiển thị cho học sinh: "1AA:2Aa:1aa" -> "1 AA : 2 Aa : 1 aa"; "3troi:1lan" -> "3 hạt vàng : 1 hạt xanh"
  const hienKG = (s) => s.replace('100%', '100% ').replace(/(\d)([Aa])/g, '$1 $2').split(':').join(' : ');
  const tenKH = (tt, la) => TINH_TRANG[tt].tien + ' ' + TINH_TRANG[tt][la];
  const hienKH = (s, tt) => s.replace('100%troi', '100% ' + tenKH(tt, 'troi')).replace('100%lan', '100% ' + tenKH(tt, 'lan'))
    .replace(/(\d+)troi/g, '$1 ' + tenKH(tt, 'troi')).replace(/(\d+)lan/g, '$1 ' + tenKH(tt, 'lan')).split(':').join(' : ');
  // Chuẩn hoá chữ của lựa chọn để so sánh: đổi tên kiểu hình thành troi/lan, bỏ khoảng trắng
  const chuanHoa = (s) => T.boKhoangTrang(s).replace(/(hạt|cây|thân|hoa|có|kiểuhình)/gi, '')
    .replace(/(vàng|trơn|cao|tím|trội)/gi, 'troi').replace(/(xanh|nhăn|thấp|trắng|lặn)/gi, 'lan');
  const soA = (g) => g.split('A').length - 1;
  const sapPhepLai = (a, b) => [chuanKG(a), chuanKG(b)].sort((x, y) => soA(y) - soA(x)).join(' x '); // "Aa x aa"

  /* =========================================================
     2. HÌNH VẼ
     ========================================================= */
  // Vẽ hình theo tính trạng: hạt, hạt nhăn, cây cao/thấp, hoa
  function veHinh(tt, troi, co = 60) {
    const t = TINH_TRANG[tt], mau = troi ? t.mauTroi : t.mauLan;
    if (t.ve === 'hat') return T.hatDau(mau, co);
    if (t.ve === 'hat_nhan') return T.hatDau(mau, co, !troi);
    if (t.ve === 'cay') {
      const h = troi ? 50 : 24;
      return `<svg width="${co}" height="${co}" viewBox="0 0 60 60" aria-hidden="true"><rect x="12" y="54" width="36" height="4" rx="2" fill="#8d6e63"/>
        <path d="M30 54 V${54 - h}" stroke="${mau}" stroke-width="4"/>${[0.3, 0.6, 0.9].map((k, i) => `<ellipse cx="${i % 2 ? 22 : 38}" cy="${54 - h * k}" rx="8" ry="4" fill="${mau}" transform="rotate(${i % 2 ? -25 : 25} ${i % 2 ? 22 : 38} ${54 - h * k})"/>`).join('')}</svg>`;
    }
    return `<svg width="${co}" height="${co}" viewBox="0 0 60 60" aria-hidden="true">${[0, 72, 144, 216, 288].map((g) => `<ellipse cx="30" cy="16" rx="9" ry="13" fill="${mau}" stroke="rgba(0,0,0,.18)" transform="rotate(${g} 30 30)"/>`).join('')}<circle cx="30" cy="30" r="6" fill="#ffca28"/></svg>`;
  }

  /* =========================================================
     3. PHẦN HỌC – MÔ PHỎNG
     ========================================================= */
  const THUAT_NGU = {
    'Tính trạng': 'Đặc điểm của sinh vật có thể quan sát được, ví dụ: màu hạt, chiều cao thân.',
    'Alen trội (A)': 'Alen biểu hiện ra kiểu hình ngay cả khi chỉ có 1 bản sao (Aa vẫn cho kiểu hình trội).',
    'Alen lặn (a)': 'Alen chỉ biểu hiện khi đứng thành cặp aa.',
    'Kiểu gen': 'Tổ hợp các alen của một cơ thể, ví dụ AA, Aa, aa.',
    'Kiểu hình': 'Tính trạng biểu hiện ra bên ngoài, ví dụ hạt vàng hoặc hạt xanh.',
    'Đồng hợp': 'Kiểu gen có 2 alen giống nhau: AA hoặc aa (còn gọi là thuần chủng).',
    'Dị hợp': 'Kiểu gen có 2 alen khác nhau: Aa.',
    'Giao tử': 'Tế bào sinh dục chỉ mang 1 alen của cặp. Cây Aa tạo 2 loại giao tử A và a với tỉ lệ bằng nhau.',
    'P, F1, F2': 'P là thế hệ bố mẹ, F1 là đời con thứ nhất, F2 là đời con của F1.',
    'Lai phân tích': 'Lai cơ thể mang tính trạng trội với cơ thể mang tính trạng lặn (aa) để biết cơ thể trội là AA hay Aa.'
  };

  const trangThai = { p1: 'Aa', p2: 'Aa', tt: 'mau_hat', ketQuaGieo: null };
  let K = null, API = null; // K = khung phần Học

  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Mendel và hạt đậu Hà Lan</h2>
        <p>Gregor Mendel (1822–1884) trồng đậu Hà Lan và theo dõi từng tính trạng. Ông kí hiệu alen trội bằng chữ in hoa (<b>A</b>) và alen lặn bằng chữ thường (<b>a</b>). Mỗi cây mang <b>2 alen</b>, nhận 1 từ bố và 1 từ mẹ.</p>
        <p class="goi-y">Bấm vào từng thuật ngữ để xem giải thích:</p>
        <div class="thuat-ngu">${Object.keys(THUAT_NGU).map((k) => `<button data-tn="${k}">${k}</button>`).join('')}</div>
        <div class="giai-thich" id="m1-giai-thich">Chọn một thuật ngữ ở trên.</div></div>

      <div class="the khung-mo-phong"><h2>2. Mô phỏng phép lai</h2>
        <div class="dieu-khien"><b>Tính trạng:</b><div class="nhom-nut nho" id="m1-tt">${Object.entries(TINH_TRANG).map(([k, v]) => `<button data-tt="${k}">${v.ten}</button>`).join('')}</div></div>
        <p class="goi-y" id="m1-quy-uoc"></p>
        <div class="bo-me" style="display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center;text-align:center">
          <div><b>Cây bố (P)</b><div id="m1-hinh-p1"></div><div class="nhom-nut" id="m1-chon-p1"></div><div class="giao-tu" id="m1-gt-p1"></div></div>
          <div style="font-size:2rem;color:#90a4ae;font-weight:700">×</div>
          <div><b>Cây mẹ (P)</b><div id="m1-hinh-p2"></div><div class="nhom-nut" id="m1-chon-p2"></div><div class="giao-tu" id="m1-gt-p2"></div></div>
        </div>
        <div class="hang-nut"><span class="goi-y">Thí nghiệm mẫu:</span>
          <button class="nut phu nho" data-mau="AA,aa">P thuần chủng: AA × aa</button>
          <button class="nut phu nho" data-mau="Aa,Aa">F1 × F1: Aa × Aa</button>
          <button class="nut phu nho" data-mau="Aa,aa">Lai phân tích: Aa × aa</button></div>
        <div class="hai-cot" style="margin-top:14px">
          <div><h3>Bảng Punnett</h3><div class="punnett" id="m1-punnett"></div></div>
          <div><h3>Kết quả đời con</h3>
            <div>Tỉ lệ kiểu gen: <b class="ti-le" id="m1-tl-kg"></b></div><div id="m1-thanh-kg"></div>
            <div style="margin-top:10px">Tỉ lệ kiểu hình: <b class="ti-le" id="m1-tl-kh"></b></div><div id="m1-thanh-kh"></div>
            <div class="nhan-xet" id="m1-nhan-xet"></div></div></div></div>

      <div class="the"><h2>3. Gieo hạt thử nghiệm</h2>
        <p>Bảng Punnett cho tỉ lệ <i>lí thuyết</i>. Ngoài thực tế, mỗi cây con được tạo ra ngẫu nhiên. Hãy gieo thử và xem <b>số cây càng nhiều thì kết quả càng gần lí thuyết</b>. (Mendel đếm được 6022 hạt vàng : 2001 hạt xanh ≈ 3 : 1.)</p>
        <div class="dieu-khien"><label>Số cây con: <b id="m1-so-nhan">100</b></label>
          <input type="range" id="m1-so" min="8" max="2000" step="4" value="100" aria-label="Số cây con">
          <button class="nut" id="m1-gieo">Gieo hạt</button></div>
        <canvas id="m1-ruong" height="220" aria-label="Ruộng đậu mô phỏng"></canvas>
        <div class="ket-qua" id="m1-kq-gieo"></div></div>`;

    const style = document.createElement('style');
    style.textContent = `.punnett{display:grid;grid-template-columns:52px 96px 96px;grid-template-rows:52px 96px 96px;gap:4px}
      .punnett div{display:flex;align-items:center;justify-content:center;border-radius:10px;font-weight:800}
      .punnett .tieu-de{background:#e8f5e9;color:#1b5e20;font-size:1.2rem}.punnett .goc{font-size:.7rem;color:#90a4ae;font-weight:600;text-align:center}
      .punnett .o{background:#fff;border:2px solid #d7e3d5;flex-direction:column;opacity:0;transform:scale(.6);transition:all .35s}
      .punnett .o.hien{opacity:1;transform:scale(1)}.punnett .o.dien{opacity:1;transform:none;cursor:pointer;font-size:1.15rem;user-select:none}
      .punnett .o.dung{border-color:#2e7d32;background:#e8f5e9}.punnett .o.sai{border-color:#d32f2f;background:#ffebee}
      .giao-tu{display:flex;justify-content:center;gap:8px;margin-top:8px}.gt{width:46px;height:46px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:800;border:2px dashed #90a4ae;background:#fafafa}
      .gt small{font-size:.62rem;color:#78909c}.ti-le{color:var(--mau-chu-de)}
      @media(max-width:700px){.punnett{grid-template-columns:44px 80px 80px;grid-template-rows:44px 80px 80px;margin:auto}.bo-me{grid-template-columns:1fr!important}}`;
    khung.prepend(style);

    const $ = (s) => khung.querySelector(s);
    khung.querySelectorAll('[data-tn]').forEach((b) => (b.onclick = () => {
      khung.querySelectorAll('[data-tn]').forEach((x) => x.classList.toggle('chon', x === b));
      $('#m1-giai-thich').innerHTML = `<b>${b.dataset.tn}:</b> ${THUAT_NGU[b.dataset.tn]}`;
    }));
    khung.querySelectorAll('[data-tt]').forEach((b) => (b.onclick = () => { trangThai.tt = b.dataset.tt; veMoPhong(); api.ghiHoatDongHoc('doi_tinh_trang', TINH_TRANG[trangThai.tt].ten); }));
    khung.querySelectorAll('[data-mau]').forEach((b) => (b.onclick = () => { const [a, c] = b.dataset.mau.split(','); datBoMe(a, c); }));
    $('#m1-so').oninput = () => ($('#m1-so-nhan').textContent = $('#m1-so').value);
    $('#m1-gieo').onclick = gieoHat;
    veMoPhong();
  }

  function datBoMe(p1, p2) {
    if (p1) trangThai.p1 = p1;
    if (p2) trangThai.p2 = p2;
    veMoPhong();
    API && API.ghiHoatDongHoc('xem_phep_lai', trangThai.p1 + ' x ' + trangThai.p2);
  }

  function nhanXet(p1, p2) {
    const cap = [p1, p2].sort().join('×');
    return {
      'AA×aa': '<b>Định luật đồng tính:</b> P thuần chủng khác nhau → F1 đều là Aa và chỉ biểu hiện tính trạng trội. Đây cũng là lai phân tích cho 100% trội, chứng tỏ cây trội là <b>AA</b>.',
      'Aa×Aa': '<b>Định luật phân li:</b> Mỗi cây Aa tạo 2 loại giao tử A và a với tỉ lệ bằng nhau. Thụ tinh ngẫu nhiên cho tỉ lệ kiểu gen 1 : 2 : 1 và kiểu hình <b>3 trội : 1 lặn</b>. Tính trạng lặn "ẩn" ở F1 đã xuất hiện trở lại.',
      'Aa×aa': '<b>Lai phân tích:</b> Đời con phân li 1 trội : 1 lặn, chứng tỏ cây mang tính trạng trội đem lai là dị hợp <b>Aa</b>.',
      'AA×Aa': 'Đời con 100% trội nhưng có 2 kiểu gen (AA và Aa). Kiểu hình giống nhau chưa chắc kiểu gen đã giống nhau!',
      'AA×AA': 'Bố mẹ thuần chủng trội → đời con luôn thuần chủng trội.',
      'aa×aa': 'Hai cây mang tính trạng lặn (aa) chỉ tạo giao tử a → đời con luôn mang tính trạng lặn.'
    }[cap] || '';
  }

  function veMoPhong() {
    if (!K) return;
    const $ = (s) => K.querySelector(s);
    const { p1, p2, tt } = trangThai, t = TINH_TRANG[tt];
    K.querySelectorAll('[data-tt]').forEach((b) => b.classList.toggle('chon', b.dataset.tt === tt));
    $('#m1-quy-uoc').innerHTML = `Quy ước: <b>A</b> – ${t.tien} ${t.troi} (trội), <b>a</b> – ${t.tien} ${t.lan} (lặn).`;
    ['p1', 'p2'].forEach((p) => {
      $('#m1-chon-' + p).innerHTML = KIEU_GEN.map((k) => `<button class="${trangThai[p] === k ? 'chon' : ''}" data-kg="${k}">${k}</button>`).join('');
      $('#m1-chon-' + p).querySelectorAll('button').forEach((b) => (b.onclick = () => (p === 'p1' ? datBoMe(b.dataset.kg, null) : datBoMe(null, b.dataset.kg))));
      const kg = trangThai[p];
      $('#m1-hinh-' + p).innerHTML = veHinh(tt, laTroi(kg), 70) + `<div>${t.tien[0].toUpperCase() + t.tien.slice(1)} ${laTroi(kg) ? t.troi : t.lan}</div>`;
      const loai = [...new Set(kg.split(''))];
      $('#m1-gt-' + p).innerHTML = loai.map((a) => `<div class="gt">${a}<small>${loai.length === 1 ? '100%' : '1/2'}</small></div>`).join('');
    });
    const r = laiGiong(p1, p2);
    let html = `<div class="goc">bố \\ mẹ</div><div class="tieu-de">${p2[0]}</div><div class="tieu-de">${p2[1]}</div>`;
    for (let i = 0; i < 2; i++) {
      html += `<div class="tieu-de">${p1[i]}</div>`;
      for (let j = 0; j < 2; j++) { const k = r.o[i * 2 + j]; html += `<div class="o">${veHinh(tt, laTroi(k), 42)}<span>${k}</span></div>`; }
    }
    const bang = $('#m1-punnett'); bang.innerHTML = html;
    bang.querySelectorAll('.o').forEach((o, i) => setTimeout(() => o.classList.add('hien'), 150 + i * 220));
    $('#m1-tl-kg').textContent = hienKG(tiLeKG(p1, p2));
    $('#m1-tl-kh').textContent = hienKH(tiLeKH(p1, p2), tt);
    $('#m1-thanh-kg').innerHTML = T.thanh('AA', r.kg.AA * 25, '#ffca28') + T.thanh('Aa', r.kg.Aa * 25, '#ffb300') + T.thanh('aa', r.kg.aa * 25, '#9ccc65');
    $('#m1-thanh-kh').innerHTML = T.thanh(t.tien + ' ' + t.troi, r.kh.troi * 25, t.mauTroi) + T.thanh(t.tien + ' ' + t.lan, r.kh.lan * 25, t.mauLan === '#e0e0e0' ? '#bdbdbd' : t.mauLan);
    $('#m1-nhan-xet').innerHTML = nhanXet(p1, p2);
    trangThai.ketQuaGieo = null; veRuong();
    $('#m1-kq-gieo').innerHTML = `<span class="goi-y">Bấm "Gieo hạt" để thử với phép lai ${p1} × ${p2}.</span>`;
  }

  // Mỗi cây con: lấy ngẫu nhiên 1 alen từ bố và 1 alen từ mẹ
  const sinhMotCay = (p1, p2) => ghep(p1[Math.floor(Math.random() * 2)], p2[Math.floor(Math.random() * 2)]);

  function gieoHat() {
    const $ = (s) => K.querySelector(s);
    const n = +$('#m1-so').value, { p1, p2, tt } = trangThai, t = TINH_TRANG[tt];
    trangThai.ketQuaGieo = Array.from({ length: n }, () => sinhMotCay(p1, p2));
    veRuong(true);
    const troi = trangThai.ketQuaGieo.filter(laTroi).length, lan = n - troi;
    const lt = laiGiong(p1, p2).kh;
    $('#m1-kq-gieo').innerHTML = `<span>${veHinh(tt, true, 20)} ${t.troi}: ${troi} (${((troi / n) * 100).toFixed(1)}%)</span>
      <span>${veHinh(tt, false, 20)} ${t.lan}: ${lan} (${((lan / n) * 100).toFixed(1)}%)</span>
      <span>Trội : lặn ≈ ${lan ? (troi / lan).toFixed(2) + ' : 1' : 'không có cây lặn'}</span>
      <span class="goi-y">Lí thuyết: ${lt.troi * 25}% ${t.troi} – ${lt.lan * 25}% ${t.lan}</span>`;
    API.ghiHoatDongHoc('gieo_hat', `${p1} x ${p2}, ${n} cây`);
  }

  function veRuong(hoatHinh) {
    const cv = K && K.querySelector('#m1-ruong'); if (!cv) return;
    const rong = cv.clientWidth || 800, cao = 220;
    const ds = trangThai.ketQuaGieo, n = ds ? ds.length : 0, t = TINH_TRANG[trangThai.tt];
    const co = n ? Math.max(3, Math.floor(Math.sqrt((rong * cao) / n))) : 20, cot = Math.max(1, Math.floor(rong / co));
    cv.width = rong; cv.height = n ? Math.max(cao, Math.ceil(n / cot) * co) : cao;
    const ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (!n) { ctx.fillStyle = '#b0bec5'; ctx.font = '16px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Ruộng đang trống – hãy gieo hạt!', rong / 2, cao / 2); return; }
    let i = 0;
    const buoc = hoatHinh ? Math.max(4, Math.ceil(n / 40)) : n;
    (function ve() {
      for (let d = 0; d < buoc && i < n; d++, i++) {
        ctx.beginPath(); ctx.arc((i % cot) * co + co / 2, Math.floor(i / cot) * co + co / 2, co * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = laTroi(ds[i]) ? t.mauTroi : (t.mauLan === '#e0e0e0' ? '#bdbdbd' : t.mauLan); ctx.fill();
      }
      if (i < n) requestAnimationFrame(ve);
    })();
  }

  /* =========================================================
     4. KIỂM CHỨNG CÂU HỎI (code tự tính lại đáp án)
     ========================================================= */
  const LOAI_KIEM_CHUNG = ['ti_le_kg', 'ti_le_kh', 'phan_tram_lan', 'so_luong_lan', 'giao_tu', 'kieu_hinh', 'kieu_gen_bo_me'];

  // Lấy tập giao tử viết trong một lựa chọn: "A và a" -> ['A','a']; "Aa" -> ['Aa']
  const giaoTuTrongChu = (s) => (String(s).match(/(?<![A-Za-zÀ-ỹ])[Aa]{1,2}(?![A-Za-zÀ-ỹ])/g) || []);
  const capTrongChu = (s) => (String(s).match(/(?<![A-Za-zÀ-ỹ])(AA|Aa|aA|aa)(?![A-Za-zÀ-ỹ])/g) || []).map(chuanKG);

  function kiemChung(cau, d) {
    const kc = cau.kiemChung, gt = T.boKhoangTrang(kc.giaTri);
    const sai = (lyDo) => ({ hopLe: false, lyDo });
    const can = (...ds) => ds.every((k) => chuanKG(d[k])) || sai('Thiếu/sai kiểu gen trong duLieu');
    switch (kc.loai) {
      case 'ti_le_kg': case 'ti_le_kh': case 'phan_tram_lan': case 'so_luong_lan': {
        const c = can('p1', 'p2'); if (c !== true) return c;
        const p1 = chuanKG(d.p1), p2 = chuanKG(d.p2);
        if (kc.loai === 'ti_le_kg') { const e = tiLeKG(p1, p2); if (gt !== e) return sai(`Tỉ lệ kiểu gen đúng là ${e}, AI ghi ${gt}`); return T.kiemLuaChon(cau, (s) => T.boKhoangTrang(s).includes(e), e); }
        if (kc.loai === 'ti_le_kh') { const e = tiLeKH(p1, p2); if (chuanHoa(gt) !== e) return sai(`Tỉ lệ kiểu hình đúng là ${e}, AI ghi ${gt}`); return T.kiemLuaChon(cau, (s) => chuanHoa(s).includes(e), e); }
        const lan = laiGiong(p1, p2).kh.lan / 4;
        if (kc.loai === 'phan_tram_lan') { const e = lan * 100; if (+gt !== e) return sai(`Phần trăm lặn đúng là ${e}`); return T.kiemLuaChon(cau, T.khopSo(e), e + '%'); }
        const n = +d.tongSo; if (!(n > 0)) return sai('Thiếu tongSo');
        const e = n * lan; if (!Number.isInteger(e)) return sai('Số lượng lí thuyết không nguyên');
        if (+gt !== e) return sai(`Số cá thể lặn đúng là ${e}`);
        return T.kiemLuaChon(cau, T.khopSo(e), String(e));
      }
      case 'giao_tu': {
        const g = chuanKG(d.kieuGen); if (!g) return sai('Thiếu kieuGen');
        const e = [...new Set(g.split(''))].sort().join(',');
        if (gt.split(',').sort().join(',') !== e) return sai(`Giao tử đúng là ${e}`);
        return T.kiemLuaChon(cau, (s) => { const ds = giaoTuTrongChu(s); return ds.length > 0 && ds.every((x) => x.length === 1) && [...new Set(ds)].sort().join(',') === e; }, e);
      }
      case 'kieu_hinh': {
        const g = chuanKG(d.kieuGen); if (!g) return sai('Thiếu kieuGen');
        const e = laTroi(g) ? 'troi' : 'lan', khac = e === 'troi' ? 'lan' : 'troi';
        if (gt !== e) return sai(`Kiểu hình đúng là ${e}`);
        return T.kiemLuaChon(cau, (s) => { const c = chuanHoa(s); return c.includes(e) && !c.includes(khac); }, e);
      }
      case 'kieu_gen_bo_me': {
        const c = can('p1', 'p2'); if (c !== true) return c;
        const muc = chuanHoa(d.tiLeKH || '');
        if (tiLeKH(d.p1, d.p2) !== muc) return sai('Phép lai trong duLieu không cho đúng tỉ lệ đề bài');
        if (T.boKhoangTrang(gt) !== T.boKhoangTrang(sapPhepLai(d.p1, d.p2))) return sai('giaTri phải là phép lai ' + sapPhepLai(d.p1, d.p2));
        return T.kiemLuaChon(cau, (s) => { const ds = capTrongChu(s); return ds.length === 2 && tiLeKH(ds[0], ds[1]) === muc; }, 'phép lai cho tỉ lệ ' + muc);
      }
    }
    return sai('Loại kiểm chứng chưa hỗ trợ');
  }

  /* =========================================================
     5. BỘ SINH CÂU HỎI TỰ ĐỘNG (offline, luôn đúng vì tự tính)
     ========================================================= */
  const cau = (o) => T.taoCau(Object.assign({ chuDe: ID }, o));
  const ttNN = () => T.chon(Object.keys(TINH_TRANG));
  const ttMoPhong = (p1, p2, tt) => ({ moTa: `Xem phép lai ${p1} × ${p2}`, thamSo: { p1, p2, tinhTrang: tt } });

  // Tạo các đáp án nhiễu dạng tỉ lệ kiểu gen
  const nhieuKG = (dung, khRatio, tt) => [
    [hienKH(khRatio, tt), 'NHAM_TI_LE'], ['1 AA : 2 Aa : 1 aa', 'TINH_SAI'], ['1 AA : 1 aa', 'GIAO_TU_2_ALEN'],
    ['100% Aa', 'TINH_SAI'], ['1 Aa : 1 aa', 'TINH_SAI'], ['1 AA : 1 Aa', 'TINH_SAI'], ['100% AA', 'NHAM_KG_KH'], ['3 AA : 1 aa', 'NHAM_TI_LE']
  ].filter(([s]) => T.boKhoangTrang(s) !== T.boKhoangTrang(hienKG(dung)));
  const nhieuKH = (dung, tt) => [
    [hienKH('3troi:1lan', tt), 'TINH_SAI'], [hienKH('1troi:1lan', tt), 'TINH_SAI'], ['1 AA : 2 Aa : 1 aa', 'NHAM_TI_LE'],
    [hienKH('100%troi', tt), 'NHAM_TROI_LAN'], [hienKH('100%lan', tt), 'NHAM_TROI_LAN'], [`100% ${TINH_TRANG[tt].tien} trung gian`, 'TRUNG_GIAN'], [hienKH('1troi:2lan', tt), 'NHAM_TI_LE']
  ].filter(([s]) => chuanHoa(s) !== dung && !chuanHoa(s).includes(dung));

  function taoCauHoi(kyNang, mucDo) {
    const tt = ttNN(), t = TINH_TRANG[tt];
    const quyUoc = `Ở đậu Hà Lan, A (${t.tien} ${t.troi}) trội hoàn toàn so với a (${t.tien} ${t.lan}).`;
    const xao = T.xaoTron;
    switch (kyNang) {
      case 'thuat_ngu': {
        const hoi = T.chon([['dị hợp', 'Aa', 'NHAM_KG_KH'], ['đồng hợp trội', 'AA', 'NHAM_TROI_LAN'], ['đồng hợp lặn', 'aa', 'NHAM_TROI_LAN']]);
        if (mucDo === 1) return cau({ kyNang, mucDo, noiDung: `Kiểu gen nào sau đây là ${hoi[0]}?`, dung: hoi[1], sai: xao(KIEU_GEN.filter((k) => k !== hoi[1]).map((k) => [k, hoi[2]])).concat([['A', 'GIAO_TU_2_ALEN']]), goiY: 'Đồng hợp: 2 alen giống nhau; dị hợp: 2 alen khác nhau.', giaiThich: `${hoi[1]} là kiểu gen ${hoi[0]}.` });
        if (mucDo === 2) return cau({ kyNang, mucDo, noiDung: `${quyUoc} Cây ${t.tien} ${t.troi} thuần chủng có kiểu gen nào?`, dung: 'AA', sai: [['Aa', 'NHAM_KG_KH'], ['aa', 'NHAM_TROI_LAN'], ['A', 'GIAO_TU_2_ALEN']], goiY: 'Thuần chủng = đồng hợp.', giaiThich: 'Thuần chủng là đồng hợp; mang tính trạng trội nên là AA.' });
        return cau({ kyNang, mucDo, noiDung: `${quyUoc} Hai cây cùng có kiểu hình ${t.tien} ${t.troi}. Nhận định nào đúng?`, dung: 'Hai cây có thể khác kiểu gen (AA hoặc Aa)', sai: [['Hai cây chắc chắn cùng kiểu gen', 'NHAM_KG_KH'], ['Hai cây đều có kiểu gen aa', 'NHAM_TROI_LAN'], ['Hai cây đều có kiểu gen Aa vì trội', 'NHAM_KG_KH']], goiY: 'Cùng kiểu hình chưa chắc cùng kiểu gen.', giaiThich: 'Kiểu hình trội có thể do AA hoặc Aa quy định.' });
      }
      case 'kg_kh': {
        if (mucDo === 1) {
          const g = T.chon(KIEU_GEN), troi = laTroi(g);
          return cau({ kyNang, mucDo, noiDung: `${quyUoc} Cây có kiểu gen ${g} có kiểu hình gì?`, dung: `${t.tien} ${troi ? t.troi : t.lan}`.replace(/^./, (c) => c.toUpperCase()),
            sai: [[`${t.tien} ${troi ? t.lan : t.troi}`.replace(/^./, (c) => c.toUpperCase()), 'NHAM_TROI_LAN'], [`Vừa ${t.troi} vừa ${t.lan}`, 'TRUNG_GIAN'], ['Không xác định được', 'NHAM_KG_KH']],
            goiY: 'Chỉ cần có 1 alen trội A là biểu hiện tính trạng trội.', giaiThich: `${g} ${troi ? 'có alen trội A' : 'chỉ có alen lặn'} nên cho ${t.tien} ${troi ? t.troi : t.lan}.`, kiemChung: { loai: 'kieu_hinh', duLieu: { kieuGen: g }, giaTri: troi ? 'troi' : 'lan' } });
        }
        if (mucDo === 2) {
          const x = T.chon(['A', 'a']), y = T.chon(['A', 'a']), g = ghep(x, y), troi = laTroi(g);
          return cau({ kyNang, mucDo, noiDung: `${quyUoc} Một cây con nhận alen ${x} từ bố và alen ${y} từ mẹ. Cây con có kiểu hình gì?`, dung: `${t.tien} ${troi ? t.troi : t.lan}`.replace(/^./, (c) => c.toUpperCase()),
            sai: [[`${t.tien} ${troi ? t.lan : t.troi}`.replace(/^./, (c) => c.toUpperCase()), 'NHAM_TROI_LAN'], [`Trung gian giữa ${t.troi} và ${t.lan}`, 'TRUNG_GIAN'], ['Giống hệt cây mẹ', 'NHAM_KG_KH']],
            goiY: 'Ghép 2 alen thành kiểu gen trước.', giaiThich: `Cây con có kiểu gen ${g} nên kiểu hình là ${t.tien} ${troi ? t.troi : t.lan}.`, kiemChung: { loai: 'kieu_hinh', duLieu: { kieuGen: g }, giaTri: troi ? 'troi' : 'lan' } });
        }
        return cau({ kyNang, mucDo, noiDung: `${quyUoc} Một cây ${t.tien} ${t.troi} tự thụ phấn, đời con có cả cây ${t.tien} ${t.lan}. Cây ban đầu có kiểu gen nào?`, dung: 'Aa', sai: [['AA', 'NHAM_KG_KH'], ['aa', 'NHAM_TROI_LAN'], ['Không đủ dữ kiện để kết luận', 'NHAM_KG_KH']], goiY: 'Cây con mang tính trạng lặn phải có kiểu gen aa.', giaiThich: 'Con aa nhận a từ cây ban đầu, mà cây đó mang tính trạng trội nên là Aa.', moPhong: ttMoPhong('Aa', 'Aa', tt) });
      }
      case 'giao_tu': {
        if (mucDo === 1) {
          const g = T.chon(KIEU_GEN), e = [...new Set(g.split(''))];
          const hienDung = e.length === 2 ? 'A và a' : 'Chỉ ' + e[0];
          return cau({ kyNang, mucDo, noiDung: `Cơ thể có kiểu gen ${g} tạo ra những loại giao tử nào?`, dung: hienDung,
            sai: xao([['A và a', 'TINH_SAI'], ['Chỉ A', 'TINH_SAI'], ['Chỉ a', 'TINH_SAI'], [g, 'GIAO_TU_2_ALEN'], ['AA và aa', 'GIAO_TU_2_ALEN']]),
            goiY: 'Mỗi giao tử chỉ mang 1 alen của cặp.', giaiThich: `Hai alen của ${g} phân li về các giao tử nên tạo ${hienDung.toLowerCase()}.`, kiemChung: { loai: 'giao_tu', duLieu: { kieuGen: g }, giaTri: e.sort().join(',') } });
        }
        if (mucDo === 2) return cau({ kyNang, mucDo, noiDung: 'Cơ thể Aa giảm phân bình thường, giao tử mang alen a chiếm tỉ lệ bao nhiêu?', dung: '1/2', sai: [['1/4', 'TINH_SAI'], ['100%', 'GIAO_TU_2_ALEN'], ['3/4', 'NHAM_TI_LE']], goiY: 'Aa tạo 2 loại giao tử với tỉ lệ bằng nhau.', giaiThich: 'Aa tạo giao tử A và a, mỗi loại 1/2.', moPhong: ttMoPhong('Aa', 'aa', tt) });
        return cau({ kyNang, mucDo, noiDung: `${quyUoc} P thuần chủng: ${t.tien} ${t.troi} × ${t.tien} ${t.lan}. Cây F1 tạo ra những loại giao tử nào?`, dung: 'A và a', sai: [['Chỉ A', 'NHAM_TROI_LAN'], ['Aa', 'GIAO_TU_2_ALEN'], ['AA và aa', 'GIAO_TU_2_ALEN']], goiY: 'Tìm kiểu gen F1 trước.', giaiThich: 'F1 là Aa nên tạo 2 loại giao tử A và a.', moPhong: ttMoPhong('AA', 'aa', tt), kiemChung: { loai: 'giao_tu', duLieu: { kieuGen: 'Aa' }, giaTri: 'A,a' } });
      }
      case 'punnett': {
        const [p1, p2] = T.chon(mucDo === 1 ? CAC_PHEP_LAI : [['Aa', 'Aa'], ['Aa', 'aa'], ['AA', 'Aa']]);
        if (mucDo === 1) {
          const x = T.chon(p1.split('')), y = T.chon(p2.split('')), g = ghep(x, y);
          return cau({ kyNang, mucDo, noiDung: `Trong bảng Punnett của phép lai ${p1} × ${p2}, ô ghép giao tử ${x} của bố với giao tử ${y} của mẹ có kiểu gen gì?`, dung: g, sai: xao(KIEU_GEN.filter((k) => k !== g).map((k) => [k, 'TINH_SAI'])).concat([[x + y + y, 'GIAO_TU_2_ALEN']]), goiY: 'Ô = alen đầu hàng + alen đầu cột.', giaiThich: `${x} + ${y} = ${g}.`, moPhong: ttMoPhong(p1, p2, tt) });
        }
        const r = laiGiong(p1, p2);
        if (mucDo === 2) {
          const hoi = T.chon(KIEU_GEN), so = r.kg[hoi];
          return cau({ kyNang, mucDo, noiDung: `Bảng Punnett của phép lai ${p1} × ${p2} có 4 ô. Có bao nhiêu ô mang kiểu gen ${hoi}?`, dung: so + ' ô', sai: [0, 1, 2, 3, 4].filter((x) => x !== so).map((x) => [x + ' ô', 'TINH_SAI']).slice(0, 3), goiY: 'Viết đủ 4 ô rồi đếm.', giaiThich: `Bốn ô là ${r.o.join(', ')} → có ${so} ô ${hoi}.`, moPhong: ttMoPhong(p1, p2, tt) });
        }
        const so = r.kh.troi;
        return cau({ kyNang, mucDo, noiDung: `${quyUoc} Trong 4 ô của bảng Punnett phép lai ${p1} × ${p2}, có bao nhiêu ô cho ${t.tien} ${t.troi}?`, dung: so + ' ô', sai: [[r.kg.AA + ' ô', 'NHAM_KG_KH'], ...[0, 1, 2, 3, 4].filter((x) => x !== so).map((x) => [x + ' ô', 'TINH_SAI'])], goiY: 'Ô có ít nhất 1 alen A đều cho kiểu hình trội.', giaiThich: `Các ô ${r.o.join(', ')}: ${so} ô có alen A.`, moPhong: ttMoPhong(p1, p2, tt) });
      }
      case 'ti_le_kg': {
        const [p1, p2] = mucDo === 1 ? T.chon([['AA', 'aa'], ['AA', 'AA'], ['aa', 'aa'], ['Aa', 'Aa']]) : T.chon([['Aa', 'Aa'], ['Aa', 'aa'], ['AA', 'Aa']]);
        const e = tiLeKG(p1, p2);
        const de = mucDo === 3 ? `${quyUoc} Cho F1 (Aa) lai với cây có kiểu gen ${p2 === 'Aa' ? p1 : p2}. Tỉ lệ kiểu gen ở đời con là:` : `Phép lai ${p1} × ${p2} cho tỉ lệ kiểu gen ở đời con là:`;
        const [q1, q2] = mucDo === 3 ? ['Aa', p2 === 'Aa' ? p1 : p2] : [p1, p2];
        const e2 = tiLeKG(q1, q2);
        return cau({ kyNang, mucDo, noiDung: de, dung: hienKG(e2), sai: xao(nhieuKG(e2, tiLeKH(q1, q2), tt)), goiY: 'Lập bảng Punnett rồi gộp các ô giống nhau.', giaiThich: `Bảng Punnett ${q1} × ${q2} cho ${hienKG(e2)}.`, moPhong: ttMoPhong(q1, q2, tt), kiemChung: { loai: 'ti_le_kg', duLieu: { p1: q1, p2: q2 }, giaTri: e2 } });
      }
      case 'ti_le_kh': {
        if (mucDo === 3) {
          const [p1, p2] = T.chon([['Aa', 'Aa'], ['Aa', 'aa']]), n = T.chon([200, 400, 800, 1200]), lan = (n * laiGiong(p1, p2).kh.lan) / 4;
          return cau({ kyNang, mucDo, noiDung: `${quyUoc} Lai ${p1} × ${p2}, thu được ${n} cây con. Theo lí thuyết, có khoảng bao nhiêu cây ${t.tien} ${t.lan}?`, dung: String(lan),
            sai: [[String(n / 2 === lan ? n / 4 : n / 2), 'TINH_SAI'], [String((n * 3) / 4), 'NHAM_TROI_LAN'], [String(n / 3), 'NHAM_TI_LE'], [String(n / 8), 'TINH_SAI']].filter(([s]) => Number.isInteger(+s) && +s !== lan),
            goiY: 'Tìm tỉ lệ kiểu hình lặn rồi nhân với tổng số cây.', giaiThich: `Phép lai ${p1} × ${p2} cho ${laiGiong(p1, p2).kh.lan * 25}% lặn → ${lan} cây.`, moPhong: ttMoPhong(p1, p2, tt), kiemChung: { loai: 'so_luong_lan', duLieu: { p1, p2, tongSo: n }, giaTri: String(lan) } });
        }
        const [p1, p2] = mucDo === 1 ? T.chon([['AA', 'aa'], ['Aa', 'Aa'], ['aa', 'aa']]) : T.chon([['Aa', 'Aa'], ['Aa', 'aa'], ['AA', 'Aa']]);
        const e = tiLeKH(p1, p2);
        return cau({ kyNang, mucDo, noiDung: `${quyUoc} Phép lai ${p1} × ${p2} cho tỉ lệ kiểu hình ở đời con là:`, dung: hienKH(e, tt), sai: xao(nhieuKH(e, tt)), goiY: 'Gộp các ô có alen A thành kiểu hình trội.', giaiThich: `${p1} × ${p2} → ${hienKH(e, tt)}.`, moPhong: ttMoPhong(p1, p2, tt), kiemChung: { loai: 'ti_le_kh', duLieu: { p1, p2 }, giaTri: e } });
      }
      case 'lai_phan_tich': {
        if (mucDo === 1) return cau({ kyNang, mucDo, noiDung: `${quyUoc} Muốn biết cây ${t.tien} ${t.troi} là AA hay Aa, người ta lai nó với cây nào?`, dung: `Cây ${t.tien} ${t.lan} (aa)`, sai: [[`Cây ${t.tien} ${t.troi} (AA)`, 'SAI_LAI_PHAN_TICH'], [`Cây ${t.tien} ${t.troi} (Aa)`, 'SAI_LAI_PHAN_TICH'], ['Cho cây đó tự thụ phấn rồi đếm giao tử', 'GIAO_TU_2_ALEN']], goiY: 'Lai phân tích dùng cơ thể mang tính trạng lặn.', giaiThich: 'Lai phân tích là lai với cơ thể mang tính trạng lặn (aa).', moPhong: ttMoPhong('Aa', 'aa', tt) });
        const dong = T.chon([true, false]);
        if (mucDo === 2) return cau({ kyNang, mucDo, noiDung: `${quyUoc} Lai phân tích một cây ${t.tien} ${t.troi}, đời con thu được ${dong ? '100% ' + t.tien + ' ' + t.troi : '1 ' + t.tien + ' ' + t.troi + ' : 1 ' + t.tien + ' ' + t.lan}. Cây đem lai có kiểu gen:`, dung: dong ? 'AA' : 'Aa', sai: [[dong ? 'Aa' : 'AA', 'SAI_LAI_PHAN_TICH'], ['aa', 'NHAM_TROI_LAN'], ['Không xác định được', 'NHAM_KG_KH']], goiY: 'Đời con có cá thể lặn chứng tỏ cây trội đã cho giao tử a.', giaiThich: dong ? 'Đời con đồng tính trội → cây chỉ cho giao tử A → AA.' : 'Đời con có cây lặn → cây cho cả giao tử a → Aa.', moPhong: ttMoPhong(dong ? 'AA' : 'Aa', 'aa', tt) });
        const n = T.chon([120, 240, 400]);
        return cau({ kyNang, mucDo, noiDung: `${quyUoc} Lai phân tích cây ${t.tien} ${t.troi} dị hợp, thu được ${n} cây con. Số cây ${t.tien} ${t.lan} theo lí thuyết là:`, dung: String(n / 2), sai: [[String(n / 4), 'NHAM_TI_LE'], ['0', 'SAI_LAI_PHAN_TICH'], [String((n * 3) / 4), 'NHAM_TROI_LAN']], goiY: 'Aa × aa cho tỉ lệ 1 : 1.', giaiThich: `Aa × aa → 1 trội : 1 lặn → ${n / 2} cây lặn.`, moPhong: ttMoPhong('Aa', 'aa', tt), kiemChung: { loai: 'so_luong_lan', duLieu: { p1: 'Aa', p2: 'aa', tongSo: n }, giaTri: String(n / 2) } });
      }
      case 'bai_toan_nguoc': {
        const [p1, p2] = mucDo === 1 ? T.chon([['aa', 'aa'], ['Aa', 'Aa']]) : T.chon([['Aa', 'Aa'], ['Aa', 'aa']]);
        const muc = tiLeKH(p1, p2);
        const nhieu = CAC_PHEP_LAI.filter(([a, b]) => tiLeKH(a, b) !== muc).map(([a, b]) => [`${a} × ${b}`, a === 'AA' || b === 'AA' ? 'NHAM_TROI_LAN' : 'NHAM_TI_LE']);
        const deTiLe = mucDo === 3 ? `thu được ${muc === '3troi:1lan' ? '603 cây ' + t.troi + ' : 198 cây ' + t.lan : '311 cây ' + t.troi + ' : 305 cây ' + t.lan}` : `có tỉ lệ ${hienKH(muc, tt)}`;
        return cau({ kyNang, mucDo, noiDung: `${quyUoc} Đời con của một phép lai ${deTiLe}. Kiểu gen của bố mẹ là:`, dung: `${p1} × ${p2}`, sai: xao(nhieu), goiY: mucDo === 3 ? 'Tính xem tỉ lệ thực tế gần với tỉ lệ nào (3 : 1 hay 1 : 1).' : 'Thử từng phép lai bằng bảng Punnett.', giaiThich: `${p1} × ${p2} cho ${hienKH(muc, tt)}.`, moPhong: ttMoPhong(p1, p2, tt), kiemChung: { loai: 'kieu_gen_bo_me', duLieu: { p1, p2, tiLeKH: muc }, giaTri: sapPhepLai(p1, p2) } });
      }
    }
    return null;
  }

  /* =========================================================
     6. NGÂN HÀNG CÂU HỎI VIẾT SẴN (câu khái niệm + 8 câu của bản demo)
     ========================================================= */
  const MP = (p1, p2) => ({ moTa: `Xem phép lai ${p1} × ${p2}`, thamSo: { p1, p2 } });
  const NH = [
    { ma: 'm1-01', kyNang: 'thuat_ngu', mucDo: 1, noiDung: 'Tính trạng là gì?', dung: 'Đặc điểm của sinh vật có thể quan sát được', sai: [['Một đoạn DNA quy định protein', 'NHAM_KG_KH'], ['Tổ hợp các alen của cơ thể', 'NHAM_KG_KH'], ['Tế bào sinh dục mang 1 alen', 'GIAO_TU_2_ALEN']], goiY: 'Ví dụ: màu hạt, chiều cao thân.', giaiThich: 'Tính trạng là đặc điểm hình thái, cấu tạo, sinh lí quan sát được.' },
    { ma: 'm1-02', kyNang: 'thuat_ngu', mucDo: 1, noiDung: 'Kiểu gen nào sau đây là đồng hợp?', dung: 'AA và aa', sai: [['Chỉ Aa', 'NHAM_KG_KH'], ['AA và Aa', 'NHAM_TROI_LAN'], ['Chỉ AA', 'NHAM_TROI_LAN']], goiY: 'Đồng hợp: 2 alen giống nhau.', giaiThich: 'AA và aa đều có 2 alen giống nhau.' },
    { ma: 'm1-03', kyNang: 'thuat_ngu', mucDo: 2, noiDung: 'Vì sao Mendel chọn các cây đậu thuần chủng làm bố mẹ (P)?', dung: 'Để đời con F1 có kết quả ổn định, dễ phân tích', sai: [['Vì cây thuần chủng luôn mang tính trạng trội', 'NHAM_TROI_LAN'], ['Vì cây thuần chủng có kiểu gen Aa', 'NHAM_KG_KH'], ['Vì cây thuần chủng không tạo giao tử', 'GIAO_TU_2_ALEN']], goiY: 'Thuần chủng = đồng hợp, đời sau giống bố mẹ.', giaiThich: 'Cây thuần chủng (đồng hợp) cho giao tử giống nhau nên kết quả lai ổn định, dễ tìm quy luật.' },
    { ma: 'm1-04', kyNang: 'thuat_ngu', mucDo: 2, noiDung: 'Phát biểu nào đúng về alen trội và alen lặn?', dung: 'Trong kiểu gen Aa, chỉ alen A biểu hiện ra kiểu hình', sai: [['Trong kiểu gen Aa, cả hai alen cùng biểu hiện', 'TRUNG_GIAN'], ['Alen lặn không bao giờ biểu hiện', 'NHAM_TROI_LAN'], ['Alen trội luôn có nhiều hơn alen lặn trong quần thể', 'NHAM_TROI_LAN']], goiY: 'Nghĩ tới kiểu hình của Aa và aa.', giaiThich: 'Trội hoàn toàn: Aa biểu hiện tính trạng của A; alen lặn vẫn biểu hiện khi ở dạng aa.' },
    { ma: 'm1-05', kyNang: 'thuat_ngu', mucDo: 3, noiDung: 'Theo Mendel, "nhân tố di truyền" (ngày nay gọi là gì) quy định tính trạng?', dung: 'Gene (alen)', sai: [['Kiểu hình', 'NHAM_KG_KH'], ['Giao tử', 'GIAO_TU_2_ALEN'], ['Tính trạng trội', 'NHAM_TROI_LAN']], goiY: 'Nhân tố di truyền nằm trong tế bào và truyền qua giao tử.', giaiThich: 'Nhân tố di truyền của Mendel ngày nay gọi là gene; mỗi dạng của gene là một alen.' },
    { ma: 'm1-06', kyNang: 'thuat_ngu', mucDo: 3, noiDung: 'Nội dung của quy luật phân li là gì?', dung: 'Mỗi tính trạng do một cặp alen quy định; khi tạo giao tử, 2 alen của cặp phân li đồng đều về các giao tử', sai: [['Khi tạo giao tử, cả cặp alen đi vào cùng một giao tử', 'GIAO_TU_2_ALEN'], ['F2 luôn có tỉ lệ kiểu gen 3 : 1', 'NHAM_TI_LE'], ['Alen lặn bị alen trội làm biến mất ở F1', 'NHAM_TROI_LAN']], goiY: 'Nhớ chuyện giao tử của Aa.', giaiThich: 'Quy luật phân li: 2 alen của cặp phân li đồng đều về giao tử, mỗi giao tử chỉ chứa 1 alen.' },
    { ma: 'm1-07', kyNang: 'lai_phan_tich', mucDo: 1, noiDung: 'Phép lai phân tích là lai cơ thể mang tính trạng trội với:', dung: 'Cơ thể mang tính trạng lặn (aa)', sai: [['Cơ thể mang tính trạng trội', 'SAI_LAI_PHAN_TICH'], ['Cơ thể dị hợp Aa', 'SAI_LAI_PHAN_TICH'], ['Chính nó (tự thụ phấn)', 'SAI_LAI_PHAN_TICH']], goiY: 'Cơ thể nào chỉ cho 1 loại giao tử a?', giaiThich: 'Cơ thể aa chỉ cho giao tử a nên kiểu hình đời con phản ánh giao tử của cơ thể trội.', moPhong: MP('Aa', 'aa') },
    { ma: 'm1-08', kyNang: 'lai_phan_tich', mucDo: 2, noiDung: 'Mục đích của phép lai phân tích là:', dung: 'Xác định cơ thể mang tính trạng trội là đồng hợp hay dị hợp', sai: [['Tạo ra cơ thể thuần chủng lặn', 'SAI_LAI_PHAN_TICH'], ['Làm xuất hiện tính trạng trung gian', 'TRUNG_GIAN'], ['Tăng số loại giao tử của cơ thể trội', 'GIAO_TU_2_ALEN']], goiY: 'AA và Aa có cùng kiểu hình…', giaiThich: 'Lai phân tích giúp biết cơ thể trội là AA (con đồng tính) hay Aa (con 1 : 1).', moPhong: MP('AA', 'aa') },
    { ma: 'm1-09', kyNang: 'lai_phan_tich', mucDo: 3, noiDung: 'Một nông dân có lô hạt đậu vàng, muốn chọn cây thuần chủng (AA) để làm giống. Cách nào chắc chắn nhất?', dung: 'Lai phân tích từng cây; giữ cây cho đời con 100% hạt vàng', sai: [['Chọn cây có hạt vàng đậm nhất', 'NHAM_KG_KH'], ['Lai hai cây hạt vàng với nhau, giữ cây cho cả hạt xanh', 'SAI_LAI_PHAN_TICH'], ['Giữ cây cho đời con 1 vàng : 1 xanh khi lai với aa', 'NHAM_TI_LE']], goiY: 'AA × aa cho kết quả thế nào?', giaiThich: 'AA × aa → 100% vàng; Aa × aa → 1 : 1. Cây cho đời con đồng tính là AA.', moPhong: MP('AA', 'aa') },
    // 8 câu của bản demo
    { ma: 'm1-d1', kyNang: 'kg_kh', mucDo: 1, noiDung: 'Ở đậu Hà Lan, A (hạt vàng) trội hoàn toàn so với a (hạt xanh). Cây có kiểu gen Aa cho hạt màu gì?', dung: 'Hạt vàng', sai: [['Hạt xanh', 'NHAM_TROI_LAN'], ['Hạt vàng-xanh', 'TRUNG_GIAN'], ['Không xác định', 'NHAM_KG_KH']], goiY: 'Aa có alen trội không?', giaiThich: 'Aa có alen trội A nên biểu hiện tính trạng trội: hạt vàng.', moPhong: MP('Aa', 'Aa'), kiemChung: { loai: 'kieu_hinh', duLieu: { kieuGen: 'Aa' }, giaTri: 'troi' } },
    { ma: 'm1-d2', kyNang: 'ti_le_kg', mucDo: 1, noiDung: 'P thuần chủng: AA × aa. Kiểu gen của F1 là:', dung: '100% Aa', sai: [['100% AA', 'NHAM_TROI_LAN'], ['1 AA : 1 aa', 'GIAO_TU_2_ALEN'], ['1 AA : 2 Aa : 1 aa', 'NHAM_TI_LE']], goiY: 'Bố chỉ cho giao tử A, mẹ chỉ cho giao tử a.', giaiThich: 'Mọi hạt F1 đều nhận A từ bố và a từ mẹ → Aa.', moPhong: MP('AA', 'aa'), kiemChung: { loai: 'ti_le_kg', duLieu: { p1: 'AA', p2: 'aa' }, giaTri: '100%Aa' } },
    { ma: 'm1-d3', kyNang: 'ti_le_kh', mucDo: 2, noiDung: 'Cho F1 (Aa) hạt vàng tự thụ phấn. Tỉ lệ kiểu hình ở F2 là:', dung: '3 hạt vàng : 1 hạt xanh', sai: [['1 hạt vàng : 1 hạt xanh', 'TINH_SAI'], ['100% hạt vàng', 'NHAM_TROI_LAN'], ['1 hạt vàng : 2 hạt xanh', 'NHAM_TI_LE']], goiY: 'AA và Aa đều hạt vàng.', giaiThich: 'F2: 1 AA : 2 Aa : 1 aa → 3 vàng : 1 xanh.', moPhong: MP('Aa', 'Aa'), kiemChung: { loai: 'ti_le_kh', duLieu: { p1: 'Aa', p2: 'Aa' }, giaTri: '3troi:1lan' } },
    { ma: 'm1-d4', kyNang: 'ti_le_kg', mucDo: 2, noiDung: 'Tỉ lệ kiểu gen ở F2 khi lai Aa × Aa là:', dung: '1 AA : 2 Aa : 1 aa', sai: [['3 AA : 1 aa', 'NHAM_TI_LE'], ['1 Aa : 1 aa', 'TINH_SAI'], ['1 AA : 1 aa', 'GIAO_TU_2_ALEN']], goiY: 'Mỗi bên cho A và a với tỉ lệ 1/2.', giaiThich: 'AA = 1/4, Aa = 2/4, aa = 1/4.', moPhong: MP('Aa', 'Aa'), kiemChung: { loai: 'ti_le_kg', duLieu: { p1: 'Aa', p2: 'Aa' }, giaTri: '1AA:2Aa:1aa' } },
    { ma: 'm1-d5', kyNang: 'lai_phan_tich', mucDo: 1, noiDung: 'Trong phép lai phân tích, cơ thể đem lai với cơ thể mang tính trạng trội có kiểu gen nào?', dung: 'aa', sai: [['AA', 'SAI_LAI_PHAN_TICH'], ['Aa', 'SAI_LAI_PHAN_TICH'], ['A', 'GIAO_TU_2_ALEN']], goiY: 'Cơ thể mang tính trạng lặn.', giaiThich: 'Cơ thể lặn aa chỉ cho giao tử a.', moPhong: MP('Aa', 'aa') },
    { ma: 'm1-d6', kyNang: 'bai_toan_nguoc', mucDo: 2, noiDung: 'Lai phân tích một cây hạt vàng, đời con thu được 1 hạt vàng : 1 hạt xanh. Phép lai đó là:', dung: 'Aa × aa', sai: [['AA × aa', 'SAI_LAI_PHAN_TICH'], ['Aa × Aa', 'NHAM_TI_LE'], ['AA × Aa', 'NHAM_TROI_LAN']], goiY: 'Đời con có hạt xanh (aa).', giaiThich: 'Đời con 1 : 1 → cây vàng là Aa, lai với aa.', moPhong: MP('Aa', 'aa'), kiemChung: { loai: 'kieu_gen_bo_me', duLieu: { p1: 'Aa', p2: 'aa', tiLeKH: '1troi:1lan' }, giaTri: 'Aa x aa' } },
    { ma: 'm1-d7', kyNang: 'giao_tu', mucDo: 1, noiDung: 'Cơ thể có kiểu gen Aa tạo ra mấy loại giao tử?', dung: '2 loại: A và a, tỉ lệ 1 : 1', sai: [['1 loại: Aa', 'GIAO_TU_2_ALEN'], ['2 loại: AA và aa', 'GIAO_TU_2_ALEN'], ['4 loại', 'TINH_SAI']], goiY: 'Mỗi giao tử chỉ mang 1 alen.', giaiThich: 'Hai alen phân li về 2 giao tử khác nhau → A và a, mỗi loại 1/2.', moPhong: MP('Aa', 'aa') },
    { ma: 'm1-d8', kyNang: 'bai_toan_nguoc', mucDo: 3, noiDung: 'Hai cây hạt vàng lai với nhau, đời con có cả hạt xanh. Kiểu gen của 2 cây bố mẹ là:', dung: 'Aa × Aa', sai: [['AA × AA', 'NHAM_TROI_LAN'], ['AA × Aa', 'NHAM_TROI_LAN'], ['Aa × aa', 'NHAM_KG_KH']], goiY: 'Con hạt xanh (aa) nhận a từ cả bố và mẹ.', giaiThich: 'Con aa nhận a từ cả hai, mà bố mẹ đều vàng → cả hai đều Aa.', moPhong: MP('Aa', 'Aa') }
  ].map((c) => Object.assign(T.taoCau(Object.assign({ chuDe: ID }, c)), { ma: c.ma }));

  /* =========================================================
     7. THỬ THÁCH THÊM: tự điền bảng Punnett + dự đoán
     ========================================================= */
  function thuThachThem(khung, api) {
    khung.innerHTML = `<div class="the"><h2>Tự điền bảng Punnett</h2>
        <p>Phép lai: <b id="m1t-de"></b>. Bấm vào mỗi ô để đổi kiểu gen (AA → Aa → aa).</p>
        <div class="punnett" id="m1t-bang"></div>
        <div class="hang-nut"><button class="nut" id="m1t-kt">Kiểm tra</button><button class="nut phu" id="m1t-moi">Đề khác</button></div>
        <div class="phan-hoi" id="m1t-ph" hidden></div></div>
      <div class="the"><h2>Thử thách dự đoán</h2><p id="m1d-de"></p>
        <div class="dieu-khien"><input type="number" id="m1d-so" placeholder="Số cây lặn" aria-label="Dự đoán số cây lặn">
          <button class="nut" id="m1d-kt">Gieo và kiểm tra</button><button class="nut phu" id="m1d-moi">Đề khác</button></div>
        <div class="phan-hoi" id="m1d-ph" hidden></div></div>`;
    const $ = (s) => khung.querySelector(s);
    let bai, duDoan;
    const taoBai = () => { const [p1, p2] = T.chon([['Aa', 'Aa'], ['Aa', 'aa'], ['AA', 'Aa'], ['AA', 'aa'], ['aa', 'Aa']]); bai = { p1, p2, dien: ['?', '?', '?', '?'], xong: false }; $('#m1t-de').textContent = `${p1} × ${p2}`; $('#m1t-ph').hidden = true; veBai(); };
    const veBai = (kq) => {
      let h = `<div class="goc">bố \\ mẹ</div><div class="tieu-de">${bai.p2[0]}</div><div class="tieu-de">${bai.p2[1]}</div>`;
      for (let i = 0; i < 2; i++) { h += `<div class="tieu-de">${bai.p1[i]}</div>`; for (let j = 0; j < 2; j++) { const k = i * 2 + j, g = bai.dien[k]; h += `<div class="o dien ${kq ? (kq[k] ? 'dung' : 'sai') : ''}" data-o="${k}" tabindex="0" role="button" aria-label="Ô ${k + 1}: ${g}">${g === '?' ? '?' : T.hatDau(laTroi(g) ? '#f4c430' : '#7cb342', 34) + '<span>' + g + '</span>'}</div>`; } }
      $('#m1t-bang').innerHTML = h;
      $('#m1t-bang').querySelectorAll('[data-o]').forEach((o) => { const doi = () => { if (bai.xong) return; const ds = ['?', 'AA', 'Aa', 'aa'], k = +o.dataset.o, v = ds.indexOf(bai.dien[k]); bai.dien[k] = ds[v === 3 ? 1 : v + 1]; veBai(); }; o.onclick = doi; o.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); doi(); } }; });
    };
    $('#m1t-kt').onclick = () => {
      if (bai.xong) return;
      const da = laiGiong(bai.p1, bai.p2).o, kq = da.map((d, i) => d === bai.dien[i]);
      veBai(kq); const ph = $('#m1t-ph'); ph.hidden = false;
      const dung = kq.every(Boolean);
      ph.className = 'phan-hoi ' + (dung ? 'dung' : 'sai');
      ph.innerHTML = dung ? '<b>✓ Tuyệt vời! Em điền đúng cả 4 ô.</b> Bấm "Đề khác" để làm tiếp.' : '<b>✗ Còn ô sai (viền đỏ).</b> Gợi ý: mỗi ô = alen đầu hàng + alen đầu cột.';
      if (dung) bai.xong = true;
      api.capNhatKyNang('punnett', dung, 2);
    };
    $('#m1t-moi').onclick = taoBai;
    const taoDuDoan = () => { const [p1, p2] = T.chon([['Aa', 'Aa'], ['Aa', 'aa']]), n = T.chon([200, 400, 800]); duDoan = { p1, p2, n, xong: false }; $('#m1d-de').innerHTML = `Lai <b>${p1} × ${p2}</b> (A: hạt vàng, a: hạt xanh), thu được <b>${n}</b> hạt. Em dự đoán có khoảng bao nhiêu <b>hạt xanh</b>?`; $('#m1d-so').value = ''; $('#m1d-ph').hidden = true; };
    $('#m1d-kt').onclick = () => {
      const v = parseInt($('#m1d-so').value, 10);
      if (isNaN(v)) { T.thongBao('Hãy nhập một con số trước nhé!'); return; }
      const { p1, p2, n } = duDoan, lt = (laiGiong(p1, p2).kh.lan / 4) * n;
      const thuc = Array.from({ length: n }, () => sinhMotCay(p1, p2)).filter((k) => k === 'aa').length;
      const dung = Math.abs(v - lt) <= n * 0.05;
      const ph = $('#m1d-ph'); ph.hidden = false; ph.className = 'phan-hoi ' + (dung ? 'dung' : 'sai');
      ph.innerHTML = `Gieo thử ${n} hạt được <b>${thuc} hạt xanh</b>. Theo lí thuyết là <b>${lt}</b> hạt (${(lt / n) * 100}%). ${dung ? '<b>✓ Dự đoán rất tốt!</b>' : '<b>✗ Dự đoán còn xa.</b> Hãy xem lại tỉ lệ kiểu hình của phép lai này.'}`;
      if (!duDoan.xong) { api.capNhatKyNang('ti_le_kh', dung, 2); duDoan.xong = true; }
    };
    $('#m1d-moi').onclick = taoDuDoan;
    taoBai(); taoDuDoan();
  }

  /* =========================================================
     8. ĐĂNG KÝ CHỦ ĐỀ
     ========================================================= */

  /* =========================================================
     THỬ THÁCH TRONG MÔ PHỎNG (học sinh thao tác, máy đọc trạng thái để chấm)
     ========================================================= */
  const THU_THACH = [
    { ma: 'm1-tt1', kyNang: 'lai_phan_tich', mucDo: 2, de: 'Chọn kiểu gen cây bố và cây mẹ sao cho đời con có tỉ lệ kiểu hình 1 trội : 1 lặn.', goiY: 'Một bên phải tạo được cả giao tử A và a, bên kia chỉ tạo giao tử a.', giaiThich: 'Aa × aa (lai phân tích cây dị hợp) cho 1 trội : 1 lặn.',
      batDau() { trangThai.tt = 'mau_hat'; datBoMe('AA', 'AA'); },
      kiemTra() { const r = tiLeKH(trangThai.p1, trangThai.p2); return r === '1troi:1lan' ? { dat: true, phanHoi: `${trangThai.p1} × ${trangThai.p2} cho 1 : 1.` } : { dat: false, phanHoi: `Phép lai ${trangThai.p1} × ${trangThai.p2} đang cho ${hienKH(r, trangThai.tt)}.` }; },
      giaiMau() { datBoMe('Aa', 'aa'); } },
    { ma: 'm1-tt2', kyNang: 'bai_toan_nguoc', mucDo: 3, de: 'Chọn hai cây bố mẹ ĐỀU mang tính trạng trội nhưng đời con vẫn xuất hiện cây mang tính trạng lặn.', goiY: 'Cây con lặn (aa) phải nhận alen a từ cả bố và mẹ.', giaiThich: 'Aa × Aa: cả hai mang tính trạng trội nhưng đều cho giao tử a → 1/4 đời con là aa.',
      batDau() { datBoMe('AA', 'AA'); },
      kiemTra() { const { p1, p2 } = trangThai; if (!laTroi(p1) || !laTroi(p2)) return { dat: false, phanHoi: 'Cả bố và mẹ phải mang tính trạng trội.' }; return laiGiong(p1, p2).kh.lan ? { dat: true, phanHoi: 'Đời con có cây lặn.' } : { dat: false, phanHoi: 'Đời con chưa có cây mang tính trạng lặn.' }; },
      giaiMau() { datBoMe('Aa', 'Aa'); } },
    { ma: 'm1-tt3', kyNang: 'ti_le_kh', mucDo: 1, de: 'Với phép lai Aa × Aa, hãy gieo ít nhất 1000 hạt và quan sát tỉ lệ trội : lặn có gần 3 : 1 không.', goiY: 'Kéo thanh "Số cây con" lên từ 1000 trở lên rồi bấm "Gieo hạt".', giaiThich: 'Số cây càng nhiều, tỉ lệ thực tế càng gần tỉ lệ lí thuyết 3 : 1.',
      batDau() { datBoMe('Aa', 'Aa'); },
      kiemTra() { const { p1, p2, ketQuaGieo: k } = trangThai; if (p1 !== 'Aa' || p2 !== 'Aa') return { dat: false, phanHoi: 'Hãy chọn đúng phép lai Aa × Aa.' }; if (!k || k.length < 1000) return { dat: false, phanHoi: 'Em cần gieo ít nhất 1000 hạt.' }; const lan = k.filter((x) => x === 'aa').length; return { dat: true, phanHoi: `Tỉ lệ thu được ≈ ${((k.length - lan) / Math.max(lan, 1)).toFixed(2)} : 1.` }; },
      giaiMau() { datBoMe('Aa', 'Aa'); trangThai.ketQuaGieo = Array.from({ length: 1000 }, () => sinhMotCay('Aa', 'Aa')); } }
  ];

  PTN.dangKyChuDe({
    id: ID,
    phienBan: 1,
    kyNang: [
      { ma: 'thuat_ngu', ten: 'Thuật ngữ', moTa: 'Tính trạng, alen trội/lặn, kiểu gen, kiểu hình, đồng hợp, dị hợp, thuần chủng' },
      { ma: 'kg_kh', ten: 'Kiểu gen → kiểu hình', moTa: 'Biết kiểu gen suy ra kiểu hình (trội hoàn toàn)' },
      { ma: 'giao_tu', ten: 'Giao tử', moTa: 'Các loại giao tử và tỉ lệ của AA, Aa, aa' },
      { ma: 'punnett', ten: 'Bảng Punnett', moTa: 'Tổ hợp giao tử thành kiểu gen đời con' },
      { ma: 'ti_le_kg', ten: 'Tỉ lệ kiểu gen', moTa: 'Tỉ lệ kiểu gen đời con của một phép lai' },
      { ma: 'ti_le_kh', ten: 'Tỉ lệ kiểu hình', moTa: 'Tỉ lệ, phần trăm, số lượng kiểu hình đời con' },
      { ma: 'lai_phan_tich', ten: 'Lai phân tích', moTa: 'Mục đích, cách làm, đọc kết quả lai phân tích' },
      { ma: 'bai_toan_nguoc', ten: 'Bài toán ngược', moTa: 'Từ kết quả đời con suy ra kiểu gen bố mẹ' }
    ],
    maLoi: [
      { ma: 'NHAM_KG_KH', ten: 'Nhầm kiểu gen với kiểu hình', giaiThich: 'Kiểu gen là tổ hợp alen (AA, Aa, aa); kiểu hình là đặc điểm nhìn thấy (vàng, xanh).', moPhongGoiY: { moTa: 'Xem phép lai AA × Aa', thamSo: { p1: 'AA', p2: 'Aa' } } },
      { ma: 'GIAO_TU_2_ALEN', ten: 'Giao tử mang 2 alen', giaiThich: 'Mỗi giao tử chỉ mang 1 alen của cặp: Aa tạo giao tử A và a.', moPhongGoiY: { moTa: 'Xem giao tử của Aa × Aa', thamSo: { p1: 'Aa', p2: 'Aa' } } },
      { ma: 'TRUNG_GIAN', ten: 'Nghĩ Aa có kiểu hình trung gian', giaiThich: 'Với trội hoàn toàn, Aa có kiểu hình giống AA.', moPhongGoiY: { moTa: 'Xem phép lai AA × aa', thamSo: { p1: 'AA', p2: 'aa' } } },
      { ma: 'NHAM_TI_LE', ten: 'Nhầm tỉ lệ kiểu gen với kiểu hình', giaiThich: '1 AA : 2 Aa : 1 aa là tỉ lệ kiểu gen; gộp AA với Aa mới được tỉ lệ kiểu hình 3 : 1.', moPhongGoiY: { moTa: 'Xem phép lai Aa × Aa', thamSo: { p1: 'Aa', p2: 'Aa' } } },
      { ma: 'SAI_LAI_PHAN_TICH', ten: 'Sai cách lai phân tích', giaiThich: 'Lai phân tích phải dùng cơ thể mang tính trạng lặn (aa).', moPhongGoiY: { moTa: 'Xem phép lai Aa × aa', thamSo: { p1: 'Aa', p2: 'aa' } } },
      { ma: 'TINH_SAI', ten: 'Tổ hợp sai trong bảng Punnett', giaiThich: 'Mỗi ô = 1 alen từ bố + 1 alen từ mẹ; đếm đủ 4 ô.', moPhongGoiY: { moTa: 'Xem bảng Punnett Aa × Aa', thamSo: { p1: 'Aa', p2: 'Aa' } } },
      { ma: 'NHAM_TROI_LAN', ten: 'Nhầm alen trội với alen lặn', giaiThich: 'Chữ in hoa (A) là trội, chữ thường (a) là lặn; chỉ aa mới biểu hiện tính trạng lặn.', moPhongGoiY: { moTa: 'Xem phép lai Aa × aa', thamSo: { p1: 'Aa', p2: 'aa' } } }
    ],
    phamViKienThuc: 'Một gen có 2 alen: A trội hoàn toàn, a lặn. Tính trạng mặc định: màu hạt đậu Hà Lan (A vàng, a xanh); được dùng: hình dạng hạt (trơn trội, nhăn lặn), chiều cao thân (cao trội, thấp lặn), màu hoa (tím trội, trắng lặn). Thuật ngữ: tính trạng, alen, kiểu gen, kiểu hình, đồng hợp, dị hợp, thuần chủng, giao tử, P, F1, F2, lai phân tích, quy luật phân li. Không dùng trội không hoàn toàn, đồng trội, liên kết giới tính. Lựa chọn về tỉ lệ viết dạng "1 AA : 2 Aa : 1 aa" hoặc "3 hạt vàng : 1 hạt xanh"; phép lai viết dạng "Aa × aa". moPhong.thamSo dạng {"p1":"Aa","p2":"aa","tinhTrang":"mau_hat"} (tinhTrang: mau_hat | hinh_hat | chieu_cao | mau_hoa).',
    quyUocKiemChung: 'duLieu là chuỗi JSON. ti_le_kg: {"p1":"Aa","p2":"Aa"} → giaTri "1AA:2Aa:1aa" (bỏ thành phần 0, tối giản, thứ tự AA,Aa,aa; một loại thì "100%Aa"). ti_le_kh: {"p1","p2"} → "3troi:1lan" | "1troi:1lan" | "100%troi" | "100%lan". phan_tram_lan: {"p1","p2"} → "25". so_luong_lan: {"p1","p2","tongSo":800} → "200". giao_tu: {"kieuGen":"Aa"} → "A,a". kieu_hinh: {"kieuGen":"Aa"} → "troi". kieu_gen_bo_me: {"p1","p2","tiLeKH":"1troi:1lan"} → "Aa x aa". Câu khái niệm: loai "khong".',
    loaiKiemChung: LOAI_KIEM_CHUNG,
    veHoc,
    khiHien: () => veRuong(),
    moPhongTheo(ts) {
      if (ts && TINH_TRANG[ts.tinhTrang]) trangThai.tt = ts.tinhTrang;
      datBoMe(chuanKG(ts && ts.p1) || 'Aa', chuanKG(ts && ts.p2) || 'Aa');
    },
    kiemChung,
    taoCauHoi,
    nganHang: NH, thuThach: THU_THACH,
    thuThachThem,
    huyHieu: { ma: 'chuyen_gia_mendel_1', ten: 'Học trò của Mendel' },
    kiemThu() {
      const kq = [];
      const ky = { 'AA,AA': '100%AA', 'AA,Aa': '1AA:1Aa', 'AA,aa': '100%Aa', 'Aa,Aa': '1AA:2Aa:1aa', 'Aa,aa': '1Aa:1aa', 'aa,aa': '100%aa' };
      kq.push({ ten: 'laiGiong: đúng tỉ lệ kiểu gen cho cả 6 phép lai', dat: CAC_PHEP_LAI.every(([a, b]) => tiLeKG(a, b) === ky[a + ',' + b]) });
      kq.push({ ten: 'laiGiong: Aa × Aa cho 3 trội : 1 lặn', dat: tiLeKH('Aa', 'Aa') === '3troi:1lan' && tiLeKH('Aa', 'aa') === '1troi:1lan' });
      const c = T.taoCau({ chuDe: ID, kyNang: 'ti_le_kg', mucDo: 2, noiDung: 'Phép lai Aa × Aa cho tỉ lệ kiểu gen là:', dung: '1 AA : 2 Aa : 1 aa', sai: [['3 AA : 1 aa', 'NHAM_TI_LE'], ['1 Aa : 1 aa', 'TINH_SAI'], ['100% Aa', 'TINH_SAI']], goiY: 'x', giaiThich: 'x', kiemChung: { loai: 'ti_le_kg', duLieu: { p1: 'Aa', p2: 'Aa' }, giaTri: '1AA:2Aa:1aa' } });
      kq.push({ ten: 'Kiểm chứng: câu đúng được chấp nhận', dat: PTN.kiemTraCauHoi(c, PTN.cacChuDe[ID]).hopLe });
      const c2 = JSON.parse(JSON.stringify(c)); c2.kiemChung.giaTri = '3AA:1aa';
      kq.push({ ten: 'Kiểm chứng: AI ghi sai tỉ lệ bị loại', dat: !PTN.kiemTraCauHoi(c2, PTN.cacChuDe[ID]).hopLe });
      const c3 = JSON.parse(JSON.stringify(c)); c3.dapAnDung = (c.dapAnDung + 1) % 4; c3.maLoiTheoLuaChon = c3.maLoiTheoLuaChon.map((x, i) => (i === c3.dapAnDung ? null : x || 'TINH_SAI'));
      kq.push({ ten: 'Kiểm chứng: đánh dấu nhầm đáp án đúng bị loại', dat: !PTN.kiemTraCauHoi(c3, PTN.cacChuDe[ID]).hopLe });
      const c4 = T.taoCau({ chuDe: ID, kyNang: 'bai_toan_nguoc', mucDo: 2, noiDung: 'Đời con 100% hạt vàng. Kiểu gen bố mẹ là:', dung: 'AA × aa', sai: [['AA × Aa', 'NHAM_TROI_LAN'], ['Aa × aa', 'NHAM_TI_LE'], ['aa × aa', 'NHAM_TROI_LAN']], goiY: 'x', giaiThich: 'x', kiemChung: { loai: 'kieu_gen_bo_me', duLieu: { p1: 'AA', p2: 'aa', tiLeKH: '100%troi' }, giaTri: 'AA x aa' } });
      kq.push({ ten: 'Kiểm chứng: câu có 2 đáp án đúng bị loại', dat: !PTN.kiemTraCauHoi(c4, PTN.cacChuDe[ID]).hopLe });
      return kq;
    }
  });
})();
