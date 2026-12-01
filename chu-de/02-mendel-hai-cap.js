/* =========================================================
   CHỦ ĐỀ 2: LAI HAI CẶP TÍNH TRẠNG (MENDEL) – PHÂN LI ĐỘC LẬP
   A: hạt vàng > a: hạt xanh;  B: hạt trơn > b: hạt nhăn
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'mendel-hai-cap';

  /* ---------- 1. Kiến thức nền ---------- */
  const GEN_A = ['AA', 'Aa', 'aa'], GEN_B = ['BB', 'Bb', 'bb'];
  const KH = { TT: 'vàng, trơn', TL: 'vàng, nhăn', LT: 'xanh, trơn', LL: 'xanh, nhăn' };
  const THU_TU_KH = ['TT', 'TL', 'LT', 'LL'];
  const ghep = (x, y) => [x, y].sort((m, n) => (m === m.toUpperCase() ? 0 : 1) - (n === n.toUpperCase() ? 0 : 1)).join('');
  const chuan = (g) => { if (typeof g !== 'string') return null; const m = g.replace(/\s/g, '').match(/^([Aa])([Aa])([Bb])([Bb])$/); return m ? ghep(m[1], m[2]) + ghep(m[3], m[4]) : null; };
  // Giao tử của cơ thể 2 cặp gen: tổ hợp 1 alen gen A với 1 alen gen B (các loại có tỉ lệ bằng nhau)
  const giaoTu = (g) => { const a = [...new Set(g.slice(0, 2).split(''))], b = [...new Set(g.slice(2).split(''))]; const ds = []; a.forEach((x) => b.forEach((y) => ds.push(x + y))); return ds; };
  const kieuHinh = (g) => (g.includes('A') ? 'T' : 'L') + (g.includes('B') ? 'T' : 'L');
  const lai = (p1, p2) => {
    const g1 = giaoTu(p1), g2 = giaoTu(p2), o = [];
    g1.forEach((x) => g2.forEach((y) => o.push(ghep(x[0], y[0]) + ghep(x[1], y[1]))));
    const kh = { TT: 0, TL: 0, LT: 0, LL: 0 }; o.forEach((g) => kh[kieuHinh(g)]++);
    return { g1, g2, o, kh };
  };
  // Tỉ lệ kiểu hình dạng chuẩn "9:3:3:1" (thứ tự vàng trơn, vàng nhăn, xanh trơn, xanh nhăn; bỏ 0; tối giản)
  const tiLeKH = (p1, p2) => { const kh = lai(p1, p2).kh, co = THU_TU_KH.filter((k) => kh[k]); return co.length === 1 ? '100%' : T.rutGon(co.map((k) => kh[k])).join(':'); };
  const hienTiLe = (p1, p2) => { const kh = lai(p1, p2).kh, co = THU_TU_KH.filter((k) => kh[k]); if (co.length === 1) return '100% ' + KH[co[0]]; const r = T.rutGon(co.map((k) => kh[k])); return co.map((k, i) => r[i] + ' ' + KH[k]).join(' : '); };
  const phanSo = (tu, mau) => { const g = T.ucln(tu, mau); return tu / g + '/' + mau / g; };
  const tiLeMotKH = (p1, p2, k) => { const r = lai(p1, p2); return phanSo(r.kh[k], r.o.length); };
  const maKH = (s) => { const c = String(s).toLowerCase(); const v = c.includes('vàng') ? 'T' : c.includes('xanh') ? 'L' : null, b = c.includes('trơn') ? 'T' : c.includes('nhăn') ? 'L' : null; return v && b ? v + b : null; };
  const sapPhepLai = (a, b) => [chuan(a), chuan(b)].sort((x, y) => (y.match(/[AB]/g) || []).length - (x.match(/[AB]/g) || []).length).join(' x ');

  /* ---------- 2. Hình vẽ ---------- */
  const hat = (g, co) => T.hatDau(g.includes('A') ? '#f4c430' : '#7cb342', co, !g.includes('B'));

  /* ---------- 3. Phần Học ---------- */
  const tt = { a1: 'Aa', b1: 'Bb', a2: 'Aa', b2: 'Bb', loc: null, gieo: null };
  let K = null, API = null;
  const p1 = () => tt.a1 + tt.b1, p2 = () => tt.a2 + tt.b2;

  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `<style>
      .m2-punnett{display:grid;gap:3px;margin-top:8px}.m2-punnett div{display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:8px;font-weight:700;font-size:.82rem;min-height:58px;background:#fff;border:2px solid #d7e3d5;transition:all .3s}
      .m2-punnett .td{background:#f1f8e9;color:#33691e;font-size:.95rem;min-height:40px;border:none}.m2-punnett .mo{opacity:.18}.m2-punnett .sang{border-color:#558b2f;box-shadow:0 0 0 2px #c5e1a5}
      .m2-gt{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:6px}.m2-gt span{border:2px dashed #90a4ae;border-radius:999px;padding:4px 10px;font-weight:800;background:#fafafa}
      .m2-bo-me{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center;text-align:center}.m2-bo-me .nhom-nut{justify-content:center;margin-top:6px}
      .m2-nhan{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:8px}.m2-nhan div{padding:6px;text-align:center;border-radius:8px;background:#f1f8e9;font-size:.85rem}
      @media(max-width:700px){.m2-bo-me{grid-template-columns:1fr}.m2-punnett div{min-height:48px;font-size:.72rem}}</style>
      <div class="the"><h2>1. Thí nghiệm lai hai cặp tính trạng của Mendel</h2>
        <p>Mendel lai đậu <b>hạt vàng, trơn</b> thuần chủng (AABB) với <b>hạt xanh, nhăn</b> (aabb). F1 đều vàng, trơn (AaBb). Cho F1 tự thụ phấn, F2 thu được <b>315 vàng trơn : 108 vàng nhăn : 101 xanh trơn : 32 xanh nhăn</b> ≈ <b>9 : 3 : 3 : 1</b>.</p>
        <p><b>Quy luật phân li độc lập:</b> các cặp alen quy định các tính trạng khác nhau phân li độc lập với nhau trong quá trình tạo giao tử. Nhờ đó xuất hiện <b>biến dị tổ hợp</b> (vàng nhăn, xanh trơn – kiểu hình khác bố mẹ).</p>
        <p class="goi-y">Quy ước: A – hạt vàng, a – hạt xanh; B – hạt trơn, b – hạt nhăn (trội hoàn toàn).</p></div>
      <div class="the khung-mo-phong"><h2>2. Mô phỏng phép lai</h2>
        <div class="m2-bo-me">
          <div><b>Cây bố</b><div id="m2-h1"></div><div class="nhom-nut nho" data-o="a1"></div><div class="nhom-nut nho" data-o="b1"></div><div class="m2-gt" id="m2-gt1"></div></div>
          <div style="font-size:2rem;color:#90a4ae;font-weight:700">×</div>
          <div><b>Cây mẹ</b><div id="m2-h2"></div><div class="nhom-nut nho" data-o="a2"></div><div class="nhom-nut nho" data-o="b2"></div><div class="m2-gt" id="m2-gt2"></div></div></div>
        <div class="hang-nut"><span class="goi-y">Thí nghiệm mẫu:</span>
          <button class="nut phu nho" data-mau="AABB,aabb">P: AABB × aabb</button><button class="nut phu nho" data-mau="AaBb,AaBb">F1 × F1: AaBb × AaBb</button>
          <button class="nut phu nho" data-mau="AaBb,aabb">Lai phân tích F1</button><button class="nut phu nho" data-mau="AaBb,Aabb">AaBb × Aabb</button></div>
        <h3>Bảng Punnett <small class="goi-y" id="m2-so-o"></small></h3>
        <div class="goi-y">Bấm một kiểu hình để tô sáng các ô:</div><div class="nhom-nut nho" id="m2-loc"></div>
        <div class="cuon"><div class="m2-punnett" id="m2-bang"></div></div>
        <h3>Kết quả</h3><div>Tỉ lệ kiểu hình: <b id="m2-tl" style="color:var(--mau-chu-de)"></b></div><div id="m2-thanh"></div>
        <div class="nhan-xet" id="m2-tach"></div></div>
      <div class="the"><h2>3. Gieo hạt thử nghiệm</h2>
        <div class="dieu-khien"><label>Số hạt: <b id="m2-so-n">556</b></label><input type="range" id="m2-so" min="16" max="2000" step="4" value="556" aria-label="Số hạt"><button class="nut" id="m2-gieo">Gieo hạt</button></div>
        <canvas id="m2-ruong" height="200"></canvas><div class="ket-qua" id="m2-kq"></div>
        <p class="goi-y">Mendel gieo 556 hạt F2 (AaBb × AaBb). Em thử chọn 556 hạt xem kết quả có gần 315 : 108 : 101 : 32 không!</p></div>`;
    const $ = (s) => khung.querySelector(s);
    khung.querySelectorAll('[data-mau]').forEach((b) => (b.onclick = () => { const [x, y] = b.dataset.mau.split(','); datBoMe(x, y); }));
    $('#m2-so').oninput = () => ($('#m2-so-n').textContent = $('#m2-so').value);
    $('#m2-gieo').onclick = gieo;
    ve();
  }

  function datBoMe(x, y) {
    x = chuan(x); y = chuan(y);
    if (x) { tt.a1 = x.slice(0, 2); tt.b1 = x.slice(2); }
    if (y) { tt.a2 = y.slice(0, 2); tt.b2 = y.slice(2); }
    tt.loc = null; ve(); API && API.ghiHoatDongHoc('xem_phep_lai', p1() + ' x ' + p2());
  }

  function ve() {
    if (!K) return;
    const $ = (s) => K.querySelector(s);
    K.querySelectorAll('[data-o]').forEach((el) => {
      const o = el.dataset.o, ds = o[0] === 'a' ? GEN_A : GEN_B;
      el.innerHTML = ds.map((g) => `<button class="${tt[o] === g ? 'chon' : ''}">${g}</button>`).join('');
      el.querySelectorAll('button').forEach((b) => (b.onclick = () => { tt[o] = b.textContent; tt.loc = null; ve(); API.ghiHoatDongHoc('xem_phep_lai', p1() + ' x ' + p2()); }));
    });
    const r = lai(p1(), p2());
    $('#m2-h1').innerHTML = hat(p1(), 60) + `<div>${KH[kieuHinh(p1())]}</div>`;
    $('#m2-h2').innerHTML = hat(p2(), 60) + `<div>${KH[kieuHinh(p2())]}</div>`;
    const veGT = (ds) => ds.map((g) => `<span>${g} <small>1/${ds.length}</small></span>`).join('');
    $('#m2-gt1').innerHTML = veGT(r.g1); $('#m2-gt2').innerHTML = veGT(r.g2);
    $('#m2-so-o').textContent = `(${r.g1.length} × ${r.g2.length} = ${r.o.length} tổ hợp)`;
    $('#m2-loc').innerHTML = THU_TU_KH.filter((k) => r.kh[k]).map((k) => `<button data-k="${k}" class="${tt.loc === k ? 'chon' : ''}">${KH[k]} (${r.kh[k]})</button>`).join('');
    $('#m2-loc').querySelectorAll('button').forEach((b) => (b.onclick = () => { tt.loc = tt.loc === b.dataset.k ? null : b.dataset.k; ve(); }));
    const bang = $('#m2-bang');
    bang.style.gridTemplateColumns = `48px repeat(${r.g2.length}, minmax(64px, 1fr))`;
    let h = '<div class="td">♂ \\ ♀</div>' + r.g2.map((g) => `<div class="td">${g}</div>`).join('');
    r.g1.forEach((x, i) => { h += `<div class="td">${x}</div>`; r.g2.forEach((y, j) => { const g = r.o[i * r.g2.length + j], k = kieuHinh(g); h += `<div class="${tt.loc ? (tt.loc === k ? 'sang' : 'mo') : ''}">${hat(g, 26)}<span>${g}</span></div>`; }); });
    bang.innerHTML = h;
    $('#m2-tl').textContent = hienTiLe(p1(), p2());
    const mau = { TT: '#f4c430', TL: '#e0a800', LT: '#8bc34a', LL: '#558b2f' };
    $('#m2-thanh').innerHTML = THU_TU_KH.map((k) => T.thanh(KH[k], (r.kh[k] / r.o.length) * 100, mau[k])).join('');
    // Tách riêng từng cặp tính trạng: chứng minh 9:3:3:1 = (3:1)(3:1)
    const vang = r.kh.TT + r.kh.TL, tron = r.kh.TT + r.kh.LT, n = r.o.length;
    const tl = (a, b) => (b === 0 ? '100%' : a === 0 ? '0%' : T.rutGon([a, b]).join(' : '));
    $('#m2-tach').innerHTML = `<b>Tách riêng từng tính trạng:</b> màu hạt vàng : xanh = ${tl(vang, n - vang)}; hình dạng trơn : nhăn = ${tl(tron, n - tron)}.<br>
      Vì hai cặp phân li độc lập, tỉ lệ kiểu hình chung bằng <b>tích</b> tỉ lệ của từng cặp${tiLeKH(p1(), p2()) === '9:3:3:1' ? ': (3 : 1) × (3 : 1) = 9 : 3 : 3 : 1.' : '.'}`;
    tt.gieo = null; veRuong();
  }

  function gieo() {
    const n = +K.querySelector('#m2-so').value;
    const g1 = giaoTu(p1()), g2 = giaoTu(p2());
    tt.gieo = Array.from({ length: n }, () => { const x = T.chon(g1), y = T.chon(g2); return ghep(x[0], y[0]) + ghep(x[1], y[1]); });
    veRuong(true);
    const dem = { TT: 0, TL: 0, LT: 0, LL: 0 }; tt.gieo.forEach((g) => dem[kieuHinh(g)]++);
    K.querySelector('#m2-kq').innerHTML = THU_TU_KH.map((k) => `<span>${KH[k]}: ${dem[k]}</span>`).join('') + (dem.LL ? `<span>≈ ${THU_TU_KH.map((k) => (dem[k] / dem.LL).toFixed(1)).join(' : ')}</span>` : '');
    API.ghiHoatDongHoc('gieo_hat', p1() + ' x ' + p2() + ', ' + n + ' hạt');
  }

  function veRuong(hoatHinh) {
    const cv = K && K.querySelector('#m2-ruong'); if (!cv) return;
    const rong = cv.clientWidth || 800, cao = 200, ds = tt.gieo, n = ds ? ds.length : 0;
    const co = n ? Math.max(4, Math.floor(Math.sqrt((rong * cao) / n))) : 20, cot = Math.max(1, Math.floor(rong / co));
    cv.width = rong; cv.height = n ? Math.max(cao, Math.ceil(n / cot) * co) : cao;
    const c = cv.getContext('2d'); c.clearRect(0, 0, cv.width, cv.height);
    if (!n) { c.fillStyle = '#b0bec5'; c.font = '16px sans-serif'; c.textAlign = 'center'; c.fillText('Ruộng đang trống – hãy gieo hạt!', rong / 2, cao / 2); return; }
    let i = 0; const buoc = hoatHinh ? Math.max(4, Math.ceil(n / 40)) : n;
    (function v() {
      for (let d = 0; d < buoc && i < n; d++, i++) {
        const g = ds[i], x = (i % cot) * co + co / 2, y = Math.floor(i / cot) * co + co / 2;
        c.beginPath(); c.arc(x, y, co * 0.42, 0, Math.PI * 2); c.fillStyle = g.includes('A') ? '#f4c430' : '#7cb342'; c.fill();
        if (!g.includes('B') && co > 6) { c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - co * 0.2, y - co * 0.2); c.quadraticCurveTo(x, y, x - co * 0.15, y + co * 0.25); c.stroke(); }
      }
      if (i < n) requestAnimationFrame(v);
    })();
  }

  /* ---------- 4. Kiểm chứng ---------- */
  const giaoTuTrongChu = (s) => String(s).match(/(?<![A-Za-zÀ-ỹ])[A-Za-z]{2}(?![A-Za-zÀ-ỹ])/g) || [];
  const cacKG = (s) => (String(s).match(/[Aa]{2}[Bb]{2}/g) || []).map(chuan);
  const dayTiLe = (s) => { const t = T.boKhoangTrang(s); if (/100%/.test(t) && !/:/.test(t)) return '100%'; const m = t.match(/\d+(?::\d+)+/); return m ? m[0] : null; };
  const phanSoTrongChu = (s) => { const m = String(s).match(/(\d+)\s*\/\s*(\d+)/); return m ? phanSo(+m[1], +m[2]) : null; };

  function kiemChung(cau, d) {
    const kc = cau.kiemChung, gt = T.boKhoangTrang(kc.giaTri), sai = (lyDo) => ({ hopLe: false, lyDo });
    switch (kc.loai) {
      case 'giao_tu_2_cap': case 'so_loai_giao_tu': {
        const g = chuan(d.kieuGen); if (!g) return sai('Thiếu kieuGen');
        const ds = giaoTu(g);
        if (kc.loai === 'so_loai_giao_tu') { if (+gt !== ds.length) return sai('Số loại giao tử đúng là ' + ds.length); return T.kiemLuaChon(cau, T.khopSo(ds.length), ds.length); }
        const e = ds.slice().sort().join(',');
        if (gt.split(',').sort().join(',') !== e) return sai('Giao tử đúng là ' + e);
        return T.kiemLuaChon(cau, (s) => { const t = giaoTuTrongChu(s).filter((x) => /^[Aa][Bb]$/.test(x) || /^[Aa]{2}$|^[Bb]{2}$/.test(x)); return t.length > 0 && t.every((x) => /^[Aa][Bb]$/.test(x)) && [...new Set(t)].sort().join(',') === e; }, e);
      }
      case 'ti_le_kh_2_cap': case 'ti_le_mot_kieu_hinh': case 'so_to_hop': case 'kieu_gen_bo_me': {
        const a = chuan(d.p1), b = chuan(d.p2); if (!a || !b) return sai('Thiếu p1/p2');
        if (kc.loai === 'ti_le_kh_2_cap') { const e = tiLeKH(a, b); if (gt !== e) return sai('Tỉ lệ đúng là ' + e); return T.kiemLuaChon(cau, (s) => dayTiLe(s) === e, e); }
        if (kc.loai === 'so_to_hop') { const e = giaoTu(a).length * giaoTu(b).length; if (+gt !== e) return sai('Số tổ hợp đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e); }
        if (kc.loai === 'ti_le_mot_kieu_hinh') { const k = maKH(d.kieuHinh) || ({ 'troi-troi': 'TT', 'troi-lan': 'TL', 'lan-troi': 'LT', 'lan-lan': 'LL' })[d.kieuHinh]; if (!k) return sai('Thiếu kieuHinh'); const e = tiLeMotKH(a, b, k); if (phanSoTrongChu(gt) !== e) return sai('Tỉ lệ đúng là ' + e); return T.kiemLuaChon(cau, (s) => phanSoTrongChu(s) === e, e); }
        const muc = T.boKhoangTrang(d.tiLeKH || ''); if (tiLeKH(a, b) !== muc) return sai('Phép lai không cho tỉ lệ đề bài');
        if (gt !== T.boKhoangTrang(sapPhepLai(a, b))) return sai('giaTri phải là ' + sapPhepLai(a, b));
        return T.kiemLuaChon(cau, (s) => { const ds = cacKG(s); return ds.length === 2 && ds.every(Boolean) && tiLeKH(ds[0], ds[1]) === muc; }, muc);
      }
    }
    return sai('Loại kiểm chứng chưa hỗ trợ');
  }

  /* ---------- 5. Bộ sinh câu hỏi ---------- */
  const cau = (o) => T.taoCau(Object.assign({ chuDe: ID }, o));
  const MP = (a, b) => ({ moTa: `Xem phép lai ${a} × ${b}`, thamSo: { p1: a, p2: b } });
  const QU = 'Ở đậu Hà Lan, A (vàng) > a (xanh), B (trơn) > b (nhăn), hai cặp gen phân li độc lập.';
  const NGAU_KG = () => T.chon(GEN_A) + T.chon(GEN_B);
  const PHEP_LAI = [['AaBb', 'AaBb'], ['AaBb', 'aabb'], ['AaBb', 'Aabb'], ['AaBb', 'aaBb'], ['AABB', 'aabb'], ['AaBB', 'aabb'], ['AABb', 'aabb'], ['Aabb', 'aaBb'], ['AaBb', 'AABB'], ['AaBb', 'AaBB']];
  const hienDay = (s) => (s === '100%' ? '100% một kiểu hình' : s.split(':').join(' : '));

  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'giao_tu_2_cap': {
        if (mucDo === 1) {
          const g = T.chon(['AaBb', 'AABb', 'AaBB', 'Aabb', 'aaBb', 'AABB']), ds = giaoTu(g);
          const sai = [['Aa, Bb', 'GIAO_TU_SAI'], ['AB, ab', 'THIEU_TO_HOP'], ['AB, Ab, aB, ab', 'THIEU_TO_HOP'], ['AA, BB, aa, bb', 'GIAO_TU_SAI'], ['Ab, aB', 'THIEU_TO_HOP'], ['AB', 'THIEU_TO_HOP']];
          return cau({ kyNang, mucDo, noiDung: `Cơ thể có kiểu gen ${g} giảm phân bình thường tạo ra những loại giao tử nào?`, dung: ds.join(', '), sai: T.xaoTron(sai), goiY: 'Mỗi giao tử mang 1 alen của gen A và 1 alen của gen B.', giaiThich: `Tổ hợp alen của gen A (${[...new Set(g.slice(0, 2))].join(', ')}) với alen của gen B (${[...new Set(g.slice(2))].join(', ')}) → ${ds.join(', ')}.`, kiemChung: { loai: 'giao_tu_2_cap', duLieu: { kieuGen: g }, giaTri: ds.slice().sort().join(',') } });
        }
        if (mucDo === 2) {
          const g = NGAU_KG(), n = giaoTu(g).length;
          return cau({ kyNang, mucDo, noiDung: `Cơ thể có kiểu gen ${g} tạo ra bao nhiêu loại giao tử?`, dung: n + ' loại', sai: [1, 2, 4, 8].filter((x) => x !== n).map((x) => [x + ' loại', x > n ? 'THIEU_TO_HOP' : 'GIAO_TU_SAI']), goiY: 'Mỗi cặp dị hợp cho 2 loại alen, cặp đồng hợp cho 1.', giaiThich: `Số loại giao tử = tích số loại alen của từng cặp = ${n}.`, kiemChung: { loai: 'so_loai_giao_tu', duLieu: { kieuGen: g }, giaTri: String(n) } });
        }
        return cau({ kyNang, mucDo, noiDung: 'Cơ thể AaBb giảm phân bình thường, giao tử ab chiếm tỉ lệ bao nhiêu?', dung: '1/4', sai: [['1/2', 'THIEU_TO_HOP'], ['1/16', 'CONG_THAY_NHAN'], ['3/4', 'NHAM_9331']], goiY: 'Tỉ lệ giao tử a là 1/2, giao tử b là 1/2.', giaiThich: 'ab = 1/2 a × 1/2 b = 1/4.', moPhong: MP('AaBb', 'aabb') });
      }
      case 'punnett_4x4': {
        if (mucDo === 1) {
          const x = T.chon(['AB', 'Ab', 'aB', 'ab']), y = T.chon(['AB', 'Ab', 'aB', 'ab']), g = ghep(x[0], y[0]) + ghep(x[1], y[1]);
          const sai = ['AABB', 'AaBb', 'aabb', 'AAbb', 'aaBB', 'AaBB', 'AABb', 'Aabb', 'aaBb'].filter((k) => k !== g).map((k) => [k, 'GIAO_TU_SAI']);
          return cau({ kyNang, mucDo, noiDung: `Trong bảng Punnett, ô ghép giao tử ${x} của bố với giao tử ${y} của mẹ có kiểu gen gì?`, dung: g, sai: T.xaoTron(sai), goiY: 'Ghép alen cùng gen với nhau: A với A/a, B với B/b.', giaiThich: `${x} + ${y} → ${g}.`, moPhong: MP('AaBb', 'AaBb') });
        }
        if (mucDo === 2) {
          const [a, b] = T.chon(PHEP_LAI), n = giaoTu(a).length * giaoTu(b).length;
          return cau({ kyNang, mucDo, noiDung: `Phép lai ${a} × ${b} có bao nhiêu tổ hợp giao tử (số ô trong bảng Punnett)?`, dung: String(n), sai: [1, 2, 4, 8, 16].filter((x) => x !== n).map((x) => [String(x), x === 16 ? 'NHAM_9331' : 'THIEU_TO_HOP']), goiY: 'Số tổ hợp = số loại giao tử bố × số loại giao tử mẹ.', giaiThich: `${giaoTu(a).length} × ${giaoTu(b).length} = ${n} tổ hợp.`, moPhong: MP(a, b), kiemChung: { loai: 'so_to_hop', duLieu: { p1: a, p2: b }, giaTri: String(n) } });
        }
        const hoi = T.chon(['AABB', 'AaBb', 'aabb', 'AABb']), so = lai('AaBb', 'AaBb').o.filter((g) => g === hoi).length;
        return cau({ kyNang, mucDo, noiDung: `Trong 16 ô của bảng Punnett AaBb × AaBb, có bao nhiêu ô mang kiểu gen ${hoi}?`, dung: so + ' ô', sai: [1, 2, 4, 9].filter((x) => x !== so).map((x) => [x + ' ô', x === 9 ? 'NHAM_KG_KH' : 'THIEU_TO_HOP']), goiY: 'Tỉ lệ từng cặp: AA 1/4, Aa 2/4; BB 1/4, Bb 2/4.', giaiThich: `Có ${so} ô ${hoi} (= ${so}/16).`, moPhong: MP('AaBb', 'AaBb') });
      }
      case 'ti_le_kh_2_cap': {
        if (mucDo === 3) {
          const [a, b] = T.chon([['AaBb', 'AaBb'], ['AaBb', 'Aabb'], ['AaBb', 'aaBb']]), k = T.chon(THU_TU_KH.filter((x) => lai(a, b).kh[x]));
          const e = tiLeMotKH(a, b, k);
          const nhieu = ['9/16', '3/16', '1/16', '3/8', '1/8', '1/4', '1/2'].filter((x) => x !== e).map((x) => [x, x === '1/4' || x === '1/2' ? 'CONG_THAY_NHAN' : 'NHAM_9331']);
          return cau({ kyNang, mucDo, noiDung: `${QU} Phép lai ${a} × ${b}, tỉ lệ cây hạt ${KH[k]} ở đời con là bao nhiêu?`, dung: e, sai: T.xaoTron(nhieu), goiY: 'Tính riêng tỉ lệ từng tính trạng rồi nhân lại.', giaiThich: `Tỉ lệ hạt ${KH[k]} = ${e}.`, moPhong: MP(a, b), kiemChung: { loai: 'ti_le_mot_kieu_hinh', duLieu: { p1: a, p2: b, kieuHinh: k === 'TT' ? 'troi-troi' : k === 'TL' ? 'troi-lan' : k === 'LT' ? 'lan-troi' : 'lan-lan' }, giaTri: e } });
        }
        const [a, b] = mucDo === 1 ? T.chon([['AaBb', 'AaBb'], ['AABB', 'aabb'], ['AaBb', 'aabb']]) : T.chon([['AaBb', 'Aabb'], ['AaBb', 'aaBb'], ['Aabb', 'aaBb'], ['AaBB', 'aabb'], ['AABb', 'aabb']]);
        const e = tiLeKH(a, b);
        const nhieu = ['9:3:3:1', '1:1:1:1', '3:3:1:1', '3:1', '1:1', '100%', '1:2:1'].filter((x) => x !== e).map((x) => [hienDay(x), x === '9:3:3:1' ? 'NHAM_9331' : x === '1:2:1' ? 'NHAM_KG_KH' : 'CONG_THAY_NHAN']);
        return cau({ kyNang, mucDo, noiDung: `${QU} Phép lai ${a} × ${b} cho tỉ lệ kiểu hình ở đời con là (theo thứ tự vàng trơn, vàng nhăn, xanh trơn, xanh nhăn, bỏ kiểu hình không xuất hiện):`, dung: hienDay(e), sai: T.xaoTron(nhieu), goiY: 'Tách từng cặp tính trạng rồi nhân tỉ lệ.', giaiThich: `${a} × ${b} → ${hienTiLe(a, b)}.`, moPhong: MP(a, b), kiemChung: { loai: 'ti_le_kh_2_cap', duLieu: { p1: a, p2: b }, giaTri: e } });
      }
      case 'ti_le_tung_cap': {
        const [a, b] = T.chon(PHEP_LAI.slice(0, 8)), mau = T.chon([true, false]);
        const r = lai(a, b), n = r.o.length, troi = mau ? r.kh.TT + r.kh.TL : r.kh.TT + r.kh.LT;
        const tl = troi === n ? '100% ' + (mau ? 'vàng' : 'trơn') : troi === 0 ? '100% ' + (mau ? 'xanh' : 'nhăn') : T.rutGon([troi, n - troi]).join(' ' + (mau ? 'vàng' : 'trơn') + ' : ') + ' ' + (mau ? 'xanh' : 'nhăn');
        const dsTL = [`3 ${mau ? 'vàng' : 'trơn'} : 1 ${mau ? 'xanh' : 'nhăn'}`, `1 ${mau ? 'vàng' : 'trơn'} : 1 ${mau ? 'xanh' : 'nhăn'}`, `100% ${mau ? 'vàng' : 'trơn'}`, `9 ${mau ? 'vàng' : 'trơn'} : 7 ${mau ? 'xanh' : 'nhăn'}`, `1 ${mau ? 'vàng' : 'trơn'} : 2 ${mau ? 'xanh' : 'nhăn'}`];
        return cau({ kyNang, mucDo, noiDung: `${QU} Ở phép lai ${a} × ${b}, nếu chỉ xét riêng ${mau ? 'màu hạt' : 'hình dạng hạt'} thì tỉ lệ ở đời con là:`, dung: tl, sai: dsTL.filter((x) => x !== tl).map((x) => [x, x.startsWith('9') ? 'NHAM_9331' : 'CONG_THAY_NHAN']), goiY: `Chỉ nhìn cặp gen ${mau ? 'A/a: ' + a.slice(0, 2) + ' × ' + b.slice(0, 2) : 'B/b: ' + a.slice(2) + ' × ' + b.slice(2)}.`, giaiThich: `Xét riêng cặp ${mau ? a.slice(0, 2) + ' × ' + b.slice(0, 2) : a.slice(2) + ' × ' + b.slice(2)} → ${tl}.`, moPhong: MP(a, b) });
      }
      case 'bai_toan_nguoc_2_cap': {
        const [a, b] = T.chon(mucDo === 1 ? [['AaBb', 'AaBb'], ['AABB', 'aabb']] : [['AaBb', 'AaBb'], ['AaBb', 'aabb'], ['AaBb', 'Aabb']]);
        const muc = tiLeKH(a, b);
        const ung = [['AaBb', 'AaBb'], ['AaBb', 'aabb'], ['AaBb', 'Aabb'], ['AABB', 'aabb'], ['Aabb', 'aabb'], ['AABb', 'AaBB'], ['aaBb', 'aabb']].filter(([x, y]) => tiLeKH(x, y) !== muc).map(([x, y]) => [`${x} × ${y}`, 'NHAM_9331']);
        const de = mucDo === 3 && muc === '9:3:3:1' ? 'thu được 450 vàng trơn : 152 vàng nhăn : 148 xanh trơn : 50 xanh nhăn' : `có tỉ lệ kiểu hình ${hienTiLe(a, b)}`;
        return cau({ kyNang, mucDo, noiDung: `${QU} Đời con của một phép lai ${de}. Kiểu gen của P là:`, dung: `${a} × ${b}`, sai: T.xaoTron(ung), goiY: 'Tính tổng số tổ hợp từ tỉ lệ, rồi suy ra số loại giao tử của bố mẹ.', giaiThich: `${a} × ${b} cho ${hienTiLe(a, b)}.`, moPhong: MP(a, b), kiemChung: { loai: 'kieu_gen_bo_me', duLieu: { p1: a, p2: b, tiLeKH: muc }, giaTri: sapPhepLai(a, b) } });
      }
    }
    return null;
  }

  /* ---------- 6. Ngân hàng câu khái niệm ---------- */
  const NH = [
    ['phan_li_doc_lap', 1, 'Nội dung quy luật phân li độc lập của Mendel là:', 'Các cặp alen quy định các tính trạng khác nhau phân li độc lập trong quá trình tạo giao tử', [['Hai cặp alen luôn đi cùng nhau vào một giao tử', 'GIAO_TU_SAI'], ['F2 luôn có tỉ lệ kiểu hình 3 : 1', 'NHAM_9331'], ['Tính trạng trội luôn đi kèm tính trạng trội', 'BIEN_DI_TO_HOP_SAI']], 'Nghĩ về giao tử của AaBb.', 'Các cặp alen phân li độc lập nên AaBb tạo 4 loại giao tử với tỉ lệ bằng nhau.'],
    ['phan_li_doc_lap', 1, 'Trong thí nghiệm lai hai cặp tính trạng, F1 (AaBb) có kiểu hình gì?', 'Vàng, trơn', [['Xanh, nhăn', 'NHAM_KG_KH'], ['Vàng, nhăn', 'NHAM_KG_KH'], ['Một nửa vàng trơn, một nửa xanh nhăn', 'NHAM_9331']], 'F1 dị hợp cả hai cặp.', 'AaBb có A và B nên biểu hiện hai tính trạng trội: vàng, trơn.'],
    ['phan_li_doc_lap', 2, 'Vì sao F2 trong thí nghiệm của Mendel có 16 tổ hợp?', 'Vì mỗi bên F1 tạo 4 loại giao tử với tỉ lệ bằng nhau, kết hợp ngẫu nhiên 4 × 4', [['Vì F2 có 16 kiểu hình', 'NHAM_KG_KH'], ['Vì 9 + 3 + 3 + 1 = 16 kiểu gen', 'NHAM_9331'], ['Vì mỗi cây F1 có 16 alen', 'GIAO_TU_SAI']], 'Số tổ hợp = số giao tử bố × số giao tử mẹ.', '4 loại giao tử đực × 4 loại giao tử cái = 16 tổ hợp.'],
    ['phan_li_doc_lap', 2, 'Tỉ lệ 9 : 3 : 3 : 1 ở F2 chứng tỏ điều gì?', 'Hai cặp tính trạng di truyền độc lập, tỉ lệ chung bằng tích (3 : 1)(3 : 1)', [['Hai tính trạng luôn di truyền cùng nhau', 'GIAO_TU_SAI'], ['Tính trạng trội gấp 9 lần tính trạng lặn', 'NHAM_9331'], ['F1 có 9 kiểu gen', 'NHAM_KG_KH']], 'Tách riêng từng tính trạng ở F2.', 'Mỗi tính trạng đều 3 : 1; tích (3 : 1)(3 : 1) = 9 : 3 : 3 : 1 → phân li độc lập.'],
    ['phan_li_doc_lap', 3, 'Điều kiện để hai cặp gen phân li độc lập là gì?', 'Hai cặp gen nằm trên hai cặp nhiễm sắc thể tương đồng khác nhau', [['Hai gen nằm trên cùng một nhiễm sắc thể', 'GIAO_TU_SAI'], ['Hai gen quy định cùng một tính trạng', 'NHAM_KG_KH'], ['Cả hai gen đều là gen trội', 'BIEN_DI_TO_HOP_SAI']], 'Liên hệ với sự phân li của NST khi giảm phân.', 'Các cặp NST khác nhau phân li độc lập khi giảm phân, kéo theo gen trên chúng phân li độc lập.'],
    ['phan_li_doc_lap', 3, 'Kiểm tra F1 vàng trơn (AaBb) có đúng phân li độc lập không, cách làm phù hợp nhất là:', 'Lai phân tích F1 với cây xanh nhăn (aabb), mong đợi 1 : 1 : 1 : 1', [['Lai F1 với cây vàng trơn AABB', 'THIEU_TO_HOP'], ['Cho F1 tự thụ, mong đợi 3 : 1', 'NHAM_9331'], ['Lai F1 với cây xanh nhăn, mong đợi 9 : 3 : 3 : 1', 'NHAM_9331']], 'aabb chỉ cho 1 loại giao tử ab.', 'AaBb × aabb → 4 loại kiểu hình bằng nhau nếu F1 tạo 4 loại giao tử bằng nhau.'],
    ['bien_di_to_hop', 1, 'Biến dị tổ hợp là gì?', 'Sự tổ hợp lại các tính trạng của bố mẹ tạo ra kiểu hình mới ở đời con', [['Sự biến đổi trong cấu trúc gene', 'BIEN_DI_TO_HOP_SAI'], ['Sự thay đổi số lượng nhiễm sắc thể', 'BIEN_DI_TO_HOP_SAI'], ['Sự giống hệt bố mẹ ở đời con', 'NHAM_KG_KH']], 'Nhớ kiểu hình vàng nhăn, xanh trơn ở F2.', 'Biến dị tổ hợp do sự tổ hợp lại các alen của bố mẹ, không phải đột biến.'],
    ['bien_di_to_hop', 1, 'Trong F2 của thí nghiệm Mendel (P: vàng trơn × xanh nhăn), kiểu hình nào là biến dị tổ hợp?', 'Vàng nhăn và xanh trơn', [['Vàng trơn và xanh nhăn', 'BIEN_DI_TO_HOP_SAI'], ['Chỉ vàng trơn', 'BIEN_DI_TO_HOP_SAI'], ['Cả 4 kiểu hình', 'BIEN_DI_TO_HOP_SAI']], 'Kiểu hình nào khác bố mẹ P?', 'Vàng nhăn và xanh trơn là tổ hợp mới, không có ở P.'],
    ['bien_di_to_hop', 2, 'Vì sao loài sinh sản hữu tính có nhiều biến dị tổ hợp hơn loài sinh sản vô tính?', 'Vì có sự phân li độc lập của các cặp gen khi tạo giao tử và tổ hợp ngẫu nhiên khi thụ tinh', [['Vì sinh sản hữu tính gây nhiều đột biến gene', 'BIEN_DI_TO_HOP_SAI'], ['Vì sinh sản vô tính tạo nhiều loại giao tử hơn', 'GIAO_TU_SAI'], ['Vì con luôn giống hệt mẹ', 'NHAM_KG_KH']], 'Nghĩ về giao tử và thụ tinh.', 'Phân li độc lập + thụ tinh ngẫu nhiên tạo rất nhiều tổ hợp gen mới.'],
    ['bien_di_to_hop', 2, 'Ở F2 (AaBb × AaBb), tỉ lệ kiểu hình là biến dị tổ hợp (vàng nhăn + xanh trơn) là bao nhiêu?', '6/16', [['3/16', 'CONG_THAY_NHAN'], ['10/16', 'NHAM_9331'], ['9/16', 'NHAM_9331']], 'Cộng tỉ lệ 2 kiểu hình mới.', '3/16 vàng nhăn + 3/16 xanh trơn = 6/16 (= 3/8).'],
    ['bien_di_to_hop', 3, 'Ý nghĩa của biến dị tổ hợp đối với chọn giống và tiến hoá là:', 'Tạo nguồn nguyên liệu phong phú, giúp sinh vật đa dạng và thích nghi', [['Làm sinh vật giống hệt nhau qua các đời', 'NHAM_KG_KH'], ['Luôn tạo ra tính trạng có hại', 'BIEN_DI_TO_HOP_SAI'], ['Làm mất đi các alen lặn', 'BIEN_DI_TO_HOP_SAI']], 'Đa dạng di truyền có lợi gì?', 'Biến dị tổ hợp tạo nhiều kiểu gen mới – nguyên liệu cho chọn giống và tiến hoá.'],
    ['bien_di_to_hop', 3, 'Một nhà chọn giống có cây lúa hạt dài, chịu hạn và cây hạt tròn, chịu sâu. Muốn có giống hạt dài, chịu sâu, nên làm gì?', 'Lai hai giống rồi chọn lọc tổ hợp mới mong muốn ở đời sau', [['Gây đột biến để tạo tính trạng mới hoàn toàn', 'BIEN_DI_TO_HOP_SAI'], ['Trồng riêng hai giống nhiều năm', 'NHAM_KG_KH'], ['Chỉ cần tự thụ phấn giống hạt dài', 'THIEU_TO_HOP']], 'Ứng dụng biến dị tổ hợp.', 'Lai giống tạo biến dị tổ hợp; chọn cây mang tổ hợp hạt dài – chịu sâu.']
  ].map(([kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich], i) => Object.assign(cau({ kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, moPhong: MP('AaBb', 'AaBb') }), { ma: 'm2-' + (i + 1) }));
  // Thêm câu có kiểm chứng
  NH.push(Object.assign(cau({ kyNang: 'ti_le_kh_2_cap', mucDo: 1, noiDung: 'F1 (AaBb) tự thụ phấn. Tỉ lệ kiểu hình ở F2 là:', dung: '9 : 3 : 3 : 1', sai: [['3 : 1', 'CONG_THAY_NHAN'], ['1 : 1 : 1 : 1', 'THIEU_TO_HOP'], ['1 : 2 : 1', 'NHAM_KG_KH']], goiY: '(3 : 1) × (3 : 1).', giaiThich: 'AaBb × AaBb → 9 vàng trơn : 3 vàng nhăn : 3 xanh trơn : 1 xanh nhăn.', moPhong: MP('AaBb', 'AaBb'), kiemChung: { loai: 'ti_le_kh_2_cap', duLieu: { p1: 'AaBb', p2: 'AaBb' }, giaTri: '9:3:3:1' } }), { ma: 'm2-k1' }));

  /* ---------- 7. Đăng ký ---------- */

  /* ---------- Thử thách trong mô phỏng ---------- */
  const THU_THACH = [
    { ma: 'm2-tt1', kyNang: 'bai_toan_nguoc_2_cap', mucDo: 3, de: 'Chọn kiểu gen bố mẹ để đời con có đủ 4 kiểu hình với tỉ lệ 1 : 1 : 1 : 1.', goiY: 'Thử lai phân tích cây dị hợp hai cặp gen.', giaiThich: 'AaBb × aabb (hoặc Aabb × aaBb) cho 4 kiểu hình bằng nhau.',
      batDau() { datBoMe('AABB', 'aabb'); },
      kiemTra() { const r = tiLeKH(p1(), p2()); return r === '1:1:1:1' ? { dat: true, phanHoi: 'Đúng 1 : 1 : 1 : 1.' } : { dat: false, phanHoi: `Phép lai ${p1()} × ${p2()} đang cho ${hienTiLe(p1(), p2())}.` }; },
      giaiMau() { datBoMe('AaBb', 'aabb'); } },
    { ma: 'm2-tt2', kyNang: 'punnett_4x4', mucDo: 2, de: 'Chọn một phép lai mà bảng Punnett có đúng 8 ô (8 tổ hợp giao tử).', goiY: '8 = 4 × 2: một bên tạo 4 loại giao tử, bên kia tạo 2 loại.', giaiThich: 'Ví dụ AaBb × Aabb: 4 × 2 = 8 tổ hợp.',
      batDau() { datBoMe('AaBb', 'AaBb'); },
      kiemTra() { const n = lai(p1(), p2()).o.length; return n === 8 ? { dat: true, phanHoi: 'Bảng có 8 ô.' } : { dat: false, phanHoi: `Bảng hiện có ${n} ô.` }; },
      giaiMau() { datBoMe('AaBb', 'Aabb'); } },
    { ma: 'm2-tt3', kyNang: 'ti_le_kh_2_cap', mucDo: 1, de: 'Với phép lai F1 × F1 (AaBb × AaBb), hãy tô sáng tất cả các ô cho hạt xanh, trơn và đếm xem có bao nhiêu ô.', goiY: 'Dùng các nút lọc kiểu hình phía trên bảng Punnett.', giaiThich: 'Có 3/16 ô xanh, trơn (aaBB, aaBb, aaBb) – đây là một kiểu hình biến dị tổ hợp.',
      batDau() { datBoMe('AaBb', 'AaBb'); },
      kiemTra() { if (p1() !== 'AaBb' || p2() !== 'AaBb') return { dat: false, phanHoi: 'Hãy chọn đúng phép lai AaBb × AaBb.' }; return tt.loc === 'LT' ? { dat: true, phanHoi: 'Có 3 ô xanh, trơn.' } : { dat: false, phanHoi: 'Em chưa tô sáng đúng kiểu hình xanh, trơn.' }; },
      giaiMau() { datBoMe('AaBb', 'AaBb'); tt.loc = 'LT'; } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'giao_tu_2_cap', ten: 'Giao tử (2 cặp gen)', moTa: 'Các loại giao tử, số loại giao tử của cơ thể 2 cặp gen' },
      { ma: 'punnett_4x4', ten: 'Bảng Punnett 4×4', moTa: 'Số tổ hợp, kiểu gen trong từng ô' },
      { ma: 'ti_le_kh_2_cap', ten: 'Tỉ lệ kiểu hình', moTa: 'Tỉ lệ 4 kiểu hình, tỉ lệ một kiểu hình' },
      { ma: 'ti_le_tung_cap', ten: 'Tách từng cặp', moTa: 'Xét riêng từng tính trạng trong phép lai 2 cặp' },
      { ma: 'phan_li_doc_lap', ten: 'Quy luật phân li độc lập', moTa: 'Nội dung, điều kiện, giải thích tỉ lệ 9 : 3 : 3 : 1' },
      { ma: 'bien_di_to_hop', ten: 'Biến dị tổ hợp', moTa: 'Khái niệm, nhận biết, ý nghĩa' },
      { ma: 'bai_toan_nguoc_2_cap', ten: 'Bài toán ngược', moTa: 'Từ tỉ lệ đời con suy ra kiểu gen P' }
    ],
    maLoi: [
      { ma: 'GIAO_TU_SAI', ten: 'Giao tử mang 2 alen cùng gen', giaiThich: 'Giao tử chỉ mang 1 alen của mỗi gen, ví dụ AB, Ab – không có giao tử "Aa".', moPhongGoiY: { moTa: 'Xem giao tử của AaBb', thamSo: { p1: 'AaBb', p2: 'AaBb' } } },
      { ma: 'THIEU_TO_HOP', ten: 'Thiếu tổ hợp giao tử', giaiThich: 'AaBb tạo đủ 4 loại giao tử AB, Ab, aB, ab; bảng Punnett có 4 × 4 = 16 ô.', moPhongGoiY: { moTa: 'Xem bảng 4 × 4', thamSo: { p1: 'AaBb', p2: 'AaBb' } } },
      { ma: 'NHAM_9331', ten: 'Áp 9 : 3 : 3 : 1 cho mọi phép lai', giaiThich: '9 : 3 : 3 : 1 chỉ đúng với AaBb × AaBb. Phép lai khác phải tính lại.', moPhongGoiY: { moTa: 'So sánh AaBb × aabb', thamSo: { p1: 'AaBb', p2: 'aabb' } } },
      { ma: 'CONG_THAY_NHAN', ten: 'Cộng tỉ lệ thay vì nhân', giaiThich: 'Hai cặp độc lập: tỉ lệ chung = tích tỉ lệ từng cặp, ví dụ 3/4 × 1/4 = 3/16.', moPhongGoiY: { moTa: 'Xem phép lai AaBb × Aabb', thamSo: { p1: 'AaBb', p2: 'Aabb' } } },
      { ma: 'NHAM_KG_KH', ten: 'Nhầm kiểu gen với kiểu hình', giaiThich: 'F2 có 9 kiểu gen nhưng chỉ 4 kiểu hình.', moPhongGoiY: { moTa: 'Lọc kiểu hình trong bảng F2', thamSo: { p1: 'AaBb', p2: 'AaBb' } } },
      { ma: 'BIEN_DI_TO_HOP_SAI', ten: 'Nhầm biến dị tổ hợp', giaiThich: 'Biến dị tổ hợp là tổ hợp lại tính trạng của bố mẹ, không phải đột biến.', moPhongGoiY: { moTa: 'Xem F2 AaBb × AaBb', thamSo: { p1: 'AaBb', p2: 'AaBb' } } }
    ],
    phamViKienThuc: 'Hai gen phân li độc lập, trội hoàn toàn: A hạt vàng > a hạt xanh; B hạt trơn > b hạt nhăn. Thí nghiệm Mendel: P AABB × aabb, F1 AaBb, F2 9 vàng trơn : 3 vàng nhăn : 3 xanh trơn : 1 xanh nhăn (315 : 108 : 101 : 32). Quy luật phân li độc lập, biến dị tổ hợp, lai phân tích AaBb × aabb. Chỉ dùng kiểu gen dạng AaBb (gen A viết trước). Tỉ lệ kiểu hình viết theo thứ tự vàng trơn, vàng nhăn, xanh trơn, xanh nhăn. moPhong.thamSo dạng {"p1":"AaBb","p2":"aabb"}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. giao_tu_2_cap: {"kieuGen":"AaBb"} → "AB,Ab,aB,ab" (sắp xếp). so_loai_giao_tu: {"kieuGen":"AaBb"} → "4". ti_le_kh_2_cap: {"p1":"AaBb","p2":"aabb"} → "1:1:1:1" (thứ tự vàng trơn, vàng nhăn, xanh trơn, xanh nhăn, bỏ thành phần 0, tối giản; một kiểu hình thì "100%"); lựa chọn đúng phải chứa dãy số này dạng "1 : 1 : 1 : 1". ti_le_mot_kieu_hinh: {"p1","p2","kieuHinh":"troi-lan"} (kiểu hình màu-hình dạng) → phân số tối giản "3/16". so_to_hop: {"p1","p2"} → "16". kieu_gen_bo_me: {"p1","p2","tiLeKH":"1:1:1:1"} → "AaBb x aabb".',
    loaiKiemChung: ['giao_tu_2_cap', 'so_loai_giao_tu', 'ti_le_kh_2_cap', 'ti_le_mot_kieu_hinh', 'so_to_hop', 'kieu_gen_bo_me'],
    veHoc, khiHien: () => veRuong(),
    moPhongTheo: (ts) => datBoMe(ts && ts.p1 ? ts.p1 : 'AaBb', ts && ts.p2 ? ts.p2 : 'AaBb'),
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_mendel_2', ten: 'Bậc thầy phân li độc lập' },
    kiemThu() {
      return [
        { ten: 'AaBb tạo 4 loại giao tử', dat: giaoTu('AaBb').length === 4 && giaoTu('AABb').length === 2 },
        { ten: 'AaBb × AaBb = 9:3:3:1', dat: tiLeKH('AaBb', 'AaBb') === '9:3:3:1' },
        { ten: 'AaBb × aabb = 1:1:1:1; AaBb × Aabb = 3:3:1:1', dat: tiLeKH('AaBb', 'aabb') === '1:1:1:1' && tiLeKH('AaBb', 'Aabb') === '3:3:1:1' },
        { ten: 'Tỉ lệ xanh nhăn ở F2 = 1/16', dat: tiLeMotKH('AaBb', 'AaBb', 'LL') === '1/16' },
        { ten: 'Kiểm chứng loại tỉ lệ sai', dat: !PTN.kiemTraCauHoi(Object.assign(JSON.parse(JSON.stringify(NH[NH.length - 1])), { kiemChung: { loai: 'ti_le_kh_2_cap', duLieu: '{"p1":"AaBb","p2":"AaBb"}', giaTri: '3:1' } }), PTN.cacChuDe[ID]).hopLe }
      ];
    }
  });
})();
