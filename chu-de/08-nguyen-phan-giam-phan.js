/* =========================================================
   CHỦ ĐỀ 8: NGUYÊN PHÂN VÀ GIẢM PHÂN
   Mô phỏng từng kì, đếm số NST, phân li ngẫu nhiên các cặp NST
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'nguyen-phan-giam-phan';

  /* ---------- 1. Kiến thức nền: số NST trong 1 tế bào theo kì ---------- */
  // Trả về {so, trangThai: 'kep'|'don'} cho 1 tế bào; n2 = 2n
  function soNST(qt, ki, n2) {
    const n = n2 / 2;
    const B = {
      nguyen_phan: { trung_gian: [n2, 'kep'], dau: [n2, 'kep'], giua: [n2, 'kep'], sau: [2 * n2, 'don'], cuoi: [n2, 'don'] },
      giam_phan_1: { trung_gian: [n2, 'kep'], dau: [n2, 'kep'], giua: [n2, 'kep'], sau: [n2, 'kep'], cuoi: [n, 'kep'] },
      giam_phan_2: { dau: [n, 'kep'], giua: [n, 'kep'], sau: [n2, 'don'], cuoi: [n, 'don'] }
    }[qt];
    const r = B && B[ki]; if (!r) return null;
    return { so: r[0], trangThai: r[1], chromatid: r[1] === 'kep' ? 2 * r[0] : 0 };
  }
  const TEN_KI = { trung_gian: 'kì trung gian', dau: 'kì đầu', giua: 'kì giữa', sau: 'kì sau', cuoi: 'kì cuối' };
  const TEN_QT = { nguyen_phan: 'nguyên phân', giam_phan_1: 'giảm phân I', giam_phan_2: 'giảm phân II' };
  const CAC_KI = {
    nguyen_phan: [['nguyen_phan', 'trung_gian'], ['nguyen_phan', 'dau'], ['nguyen_phan', 'giua'], ['nguyen_phan', 'sau'], ['nguyen_phan', 'cuoi']],
    giam_phan: [['giam_phan_1', 'trung_gian'], ['giam_phan_1', 'dau'], ['giam_phan_1', 'giua'], ['giam_phan_1', 'sau'], ['giam_phan_1', 'cuoi'], ['giam_phan_2', 'dau'], ['giam_phan_2', 'giua'], ['giam_phan_2', 'sau'], ['giam_phan_2', 'cuoi']]
  };
  const SO_TE_BAO = { nguyen_phan: [1, 1, 1, 1, 2], giam_phan: [1, 1, 1, 1, 2, 2, 2, 2, 4] };
  const MO_TA = {
    'nguyen_phan/trung_gian': 'NST ở dạng sợi mảnh, DNA tái bản nên mỗi NST nhân đôi thành NST kép.',
    'nguyen_phan/dau': 'NST kép bắt đầu co xoắn, màng nhân dần biến mất, thoi phân bào hình thành.',
    'nguyen_phan/giua': 'NST kép co xoắn cực đại, xếp thành 1 hàng ở mặt phẳng xích đạo của thoi phân bào.',
    'nguyen_phan/sau': 'Hai chromatid trong mỗi NST kép tách nhau ở tâm động thành 2 NST đơn, đi về 2 cực tế bào.',
    'nguyen_phan/cuoi': 'NST đơn dãn xoắn, màng nhân xuất hiện, tế bào chất phân chia → 2 tế bào con có bộ NST 2n giống tế bào mẹ.',
    'giam_phan_1/trung_gian': 'NST nhân đôi thành NST kép (chỉ nhân đôi 1 lần cho cả 2 lần phân bào).',
    'giam_phan_1/dau': 'Các NST kép trong cặp tương đồng tiếp hợp với nhau (có thể trao đổi chéo), co xoắn dần.',
    'giam_phan_1/giua': 'Các cặp NST kép tương đồng xếp thành 2 hàng ở mặt phẳng xích đạo.',
    'giam_phan_1/sau': 'Mỗi NST kép trong cặp tương đồng phân li về 1 cực – các cặp phân li độc lập, ngẫu nhiên.',
    'giam_phan_1/cuoi': 'Tạo 2 tế bào con, mỗi tế bào có bộ NST đơn bội ở trạng thái kép (n kép).',
    'giam_phan_2/dau': 'NST kép co xoắn lại (không nhân đôi nữa).',
    'giam_phan_2/giua': 'Trong mỗi tế bào, NST kép xếp thành 1 hàng ở mặt phẳng xích đạo.',
    'giam_phan_2/sau': 'Hai chromatid tách nhau thành NST đơn, đi về 2 cực.',
    'giam_phan_2/cuoi': 'Tạo 4 tế bào con, mỗi tế bào có bộ NST đơn bội n (đơn). Ở động vật: 4 tinh trùng hoặc 1 trứng + 3 thể cực.'
  };

  /* ---------- 2. Vẽ ---------- */
  const MAU_DAM = ['#e53935', '#1e88e5', '#43a047', '#8e24aa'], MAU_NHAT = ['#ef9a9a', '#90caf9', '#a5d6a7', '#ce93d8'];
  const dai = (p) => 34 - p * 5;
  function veNST(x, y, { kep, p, h, goc = 0, soi }) {
    const L = dai(p), m = h ? MAU_DAM[p] : MAU_NHAT[p];
    if (soi) return `<path d="M${x - L / 2} ${y} q${L / 4} -8 ${L / 2} 0 t${L / 2} 0" stroke="${m}" stroke-width="2" fill="none" transform="rotate(${goc} ${x} ${y})"/>`;
    const thanh = (dx) => `<rect x="${x + dx - 2.5}" y="${y - L / 2}" width="5" height="${L}" rx="2.5" fill="${m}" stroke="rgba(0,0,0,.25)" stroke-width=".6"/>`;
    return `<g transform="rotate(${goc} ${x} ${y})">${kep ? thanh(-3) + thanh(3) + `<circle cx="${x}" cy="${y}" r="2.6" fill="#263238"/>` : thanh(0) + `<circle cx="${x}" cy="${y}" r="2" fill="#263238"/>`}</g>`;
  }
  // Tạo danh sách NST: mỗi cặp p có 2 chiếc h = 0 (mẹ), 1 (bố)
  const dsNST = (n) => { const d = []; for (let p = 0; p < n; p++) for (let h = 0; h < 2; h++) d.push({ p, h }); return d; };
  const rai = (ds, cx, cy, R, opt) => ds.map((c, i) => veNST(cx + R * Math.sqrt((i + 0.6) / ds.length) * Math.cos(i * 2.4), cy + R * Math.sqrt((i + 0.6) / ds.length) * Math.sin(i * 2.4) * 0.8, Object.assign({}, c, opt, { goc: (i * 53) % 180 }))).join('');
  const teBao = (cx, cy, rx, ry, nhan) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff8e1" stroke="#ffb74d" stroke-width="3"/>${nhan ? `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.55}" ry="${ry * 0.6}" fill="#fff3e0" stroke="#ffa726" stroke-dasharray="5 3"/>` : ''}`;
  const thoi = (cx, cy, rx, ds) => ds.map(([x, y]) => `<line x1="${cx - rx + 8}" y1="${cy}" x2="${x}" y2="${y}" stroke="#b0bec5" stroke-width="1"/><line x1="${cx + rx - 8}" y1="${cy}" x2="${x}" y2="${y}" stroke="#b0bec5" stroke-width="1"/>`).join('');

  // Vẽ một kì. huong[p] = 0/1: chiếc nào của cặp p đi về cực trái ở giảm phân I
  function veKi(qt, ki, n2, huong) {
    const n = n2 / 2, ds = dsNST(n), cx = 410, cy = 170;
    let s = '';
    const trai = ds.filter((c) => c.h === huong[c.p]), phai = ds.filter((c) => c.h !== huong[c.p]);
    const hang = (cx2, ds2, opt, khoang) => { const k = khoang || Math.min(34, 220 / ds2.length); return ds2.map((c, i) => ({ x: cx2, y: cy - ((ds2.length - 1) * k) / 2 + i * k, c })).map((o) => Object.assign(o, { svg: veNST(o.x, o.y, Object.assign({}, o.c, opt, { goc: 90 })) })); };
    if (qt === 'nguyen_phan' || (qt === 'giam_phan_1' && ki === 'trung_gian')) {
      if (ki === 'trung_gian') s = teBao(cx, cy, 150, 125, true) + rai(ds, cx, cy, 65, { kep: true, soi: true });
      else if (ki === 'dau') s = teBao(cx, cy, 150, 125, false) + rai(ds, cx, cy, 75, { kep: true });
      else if (ki === 'giua') { const h = hang(cx, ds, { kep: true }); s = teBao(cx, cy, 150, 125, false) + thoi(cx, cy, 150, h.map((o) => [o.x, o.y])) + h.map((o) => o.svg).join(''); }
      else if (ki === 'sau') { const h1 = hang(cx - 85, ds, { kep: false }), h2 = hang(cx + 85, ds, { kep: false }); s = `<ellipse cx="${cx}" cy="${cy}" rx="175" ry="118" fill="#fff8e1" stroke="#ffb74d" stroke-width="3"/>` + thoi(cx, cy, 175, h1.concat(h2).map((o) => [o.x, o.y])) + h1.concat(h2).map((o) => o.svg).join(''); }
      else s = teBao(cx - 175, cy, 125, 110, true) + teBao(cx + 175, cy, 125, 110, true) + rai(ds, cx - 175, cy, 55, { kep: false }) + rai(ds, cx + 175, cy, 55, { kep: false });
      return s;
    }
    if (qt === 'giam_phan_1') {
      if (ki === 'dau') { s = teBao(cx, cy, 150, 125, false); for (let p = 0; p < n; p++) { const g = p * 2.4, x = cx + 60 * Math.cos(g), y = cy + 50 * Math.sin(g); s += veNST(x - 7, y, { kep: true, p, h: 0, goc: 20 }) + veNST(x + 7, y, { kep: true, p, h: 1, goc: 20 }); } return s; }
      if (ki === 'giua') {
        s = teBao(cx, cy, 150, 125, false); const k = Math.min(40, 220 / n); const pts = [];
        for (let p = 0; p < n; p++) { const y = cy - ((n - 1) * k) / 2 + p * k; s += veNST(cx - 13, y, { kep: true, p, h: huong[p], goc: 90 }) + veNST(cx + 13, y, { kep: true, p, h: 1 - huong[p], goc: 90 }); pts.push([cx - 13, y], [cx + 13, y]); }
        return teBao(cx, cy, 150, 125, false) + thoi(cx, cy, 150, pts) + s.replace(teBao(cx, cy, 150, 125, false), '');
      }
      if (ki === 'sau') { const h1 = hang(cx - 90, trai, { kep: true }), h2 = hang(cx + 90, phai, { kep: true }); return `<ellipse cx="${cx}" cy="${cy}" rx="175" ry="118" fill="#fff8e1" stroke="#ffb74d" stroke-width="3"/>` + thoi(cx, cy, 175, h1.concat(h2).map((o) => [o.x, o.y])) + h1.concat(h2).map((o) => o.svg).join(''); }
      return teBao(cx - 175, cy, 125, 110, true) + teBao(cx + 175, cy, 125, 110, true) + rai(trai, cx - 175, cy, 50, { kep: true }) + rai(phai, cx + 175, cy, 50, { kep: true });
    }
    // giảm phân II: 2 tế bào (trái, phải) cùng diễn biến
    const hai = [[cx - 200, trai], [cx + 200, phai]];
    if (ki === 'cuoi') { [[108, trai], [306, trai], [514, phai], [712, phai]].forEach(([x, d]) => (s += teBao(x, cy, 92, 95, true) + rai(d, x, cy, 40, { kep: false }))); return s; }
    hai.forEach(([x, d]) => {
      if (ki === 'dau') s += teBao(x, cy, 120, 110, false) + rai(d, x, cy, 55, { kep: true });
      else if (ki === 'giua') { const h = hang(x, d, { kep: true }); s += teBao(x, cy, 120, 110, false) + thoi(x, cy, 120, h.map((o) => [o.x, o.y])) + h.map((o) => o.svg).join(''); }
      else { const h1 = hang(x - 50, d, { kep: false }), h2 = hang(x + 50, d, { kep: false }); s += `<ellipse cx="${x}" cy="${cy}" rx="150" ry="110" fill="#fff8e1" stroke="#ffb74d" stroke-width="3"/>` + thoi(x, cy, 150, h1.concat(h2).map((o) => [o.x, o.y])) + h1.concat(h2).map((o) => o.svg).join(''); }
    });
    return s;
  }

  /* ---------- 3. Phần Học ---------- */
  const tt = { loai: 'nguyen_phan', vt: 0, n2: 4, huong: [0, 1, 0, 1], chay: null, sapXep: null };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `<style>.m8-bang td,.m8-bang th{text-align:center}.m8-bang tr.sang{background:#fff3e0;font-weight:700}.m8-sx{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.m8-sx button{background:#fff;border:2px solid #d7e3d5;border-radius:10px;padding:4px;cursor:pointer}.m8-sx button.da{border-color:#2e7d32;opacity:.6}.m8-sx svg{width:100%;height:auto}</style>
      <div class="the"><h2>1. Hai hình thức phân bào</h2>
        <div class="hai-cot-deu"><div><b>Nguyên phân</b> xảy ra ở tế bào sinh dưỡng (và tế bào sinh dục sơ khai): 1 tế bào 2n → <b>2 tế bào con 2n</b> giống hệt mẹ. Giúp cơ thể lớn lên, thay thế tế bào già, chết; duy trì bộ NST qua các thế hệ tế bào.</div>
          <div><b>Giảm phân</b> xảy ra ở tế bào sinh dục chín: gồm <b>2 lần phân bào</b> liên tiếp nhưng NST chỉ nhân đôi 1 lần → <b>4 tế bào con n</b>. Tạo giao tử; cùng thụ tinh duy trì bộ NST của loài và tạo biến dị tổ hợp.</div></div></div>
      <div class="the khung-mo-phong"><h2>2. Mô phỏng phân bào</h2>
        <div class="dieu-khien"><div class="nhom-nut" id="m8-loai"><button data-loai="nguyen_phan">Nguyên phân</button><button data-loai="giam_phan">Giảm phân</button></div>
          <label><b>2n =</b> <span class="nhom-nut nho" id="m8-2n">${[4, 6, 8].map((x) => `<button data-n="${x}">${x}</button>`).join('')}</span></label></div>
        <div class="hang-nut"><button class="nut phu" id="m8-truoc">◀ Kì trước</button><button class="nut" id="m8-sau">Kì tiếp ▶</button><button class="nut phu" id="m8-tu">⏵ Tự chạy</button><button class="nut phu" id="m8-ngau" title="Chỉ có ở giảm phân">🎲 Phân li lại</button></div>
        <h3 id="m8-ten-ki"></h3>
        <svg class="mo-phong" id="m8-svg" viewBox="0 0 820 340" role="img" aria-label="Mô phỏng các kì phân bào"></svg>
        <p class="nhan-xet" id="m8-mo-ta"></p>
        <p class="goi-y">Màu đậm: NST có nguồn gốc từ bố; màu nhạt: từ mẹ. Mỗi màu là một cặp NST tương đồng.</p>
        <h3>Số NST trong mỗi tế bào</h3><div class="cuon"><table class="bang m8-bang" id="m8-bang"></table></div></div>
      <div class="the"><h2>3. Thử thách: sắp xếp các kì nguyên phân</h2><p class="goi-y">Bấm các hình theo đúng thứ tự: kì đầu → kì giữa → kì sau → kì cuối.</p>
        <div class="m8-sx" id="m8-sx"></div><div class="hang-nut"><button class="nut phu nho" id="m8-sx-moi">Xáo lại</button><span id="m8-sx-kq"></span></div></div>
      <div class="the"><h2>4. So sánh nguyên phân và giảm phân</h2><div class="cuon"><table class="bang">
        <tr><th>Tiêu chí</th><th>Nguyên phân</th><th>Giảm phân</th></tr>
        <tr><td>Loại tế bào</td><td>Tế bào sinh dưỡng, tế bào sinh dục sơ khai</td><td>Tế bào sinh dục chín</td></tr>
        <tr><td>Số lần phân bào</td><td>1</td><td>2 (NST nhân đôi 1 lần)</td></tr>
        <tr><td>Kì giữa</td><td>NST kép xếp 1 hàng</td><td>Kì giữa I: các cặp NST kép tương đồng xếp 2 hàng</td></tr>
        <tr><td>Kết quả</td><td>2 tế bào con 2n giống mẹ</td><td>4 tế bào con n</td></tr>
        <tr><td>Ý nghĩa</td><td>Sinh trưởng, thay thế tế bào, duy trì bộ NST qua các thế hệ tế bào</td><td>Tạo giao tử; cùng thụ tinh duy trì bộ NST loài; tạo biến dị tổ hợp</td></tr></table></div></div>`;
    const $ = (s) => khung.querySelector(s);
    khung.querySelectorAll('[data-loai]').forEach((b) => (b.onclick = () => { tt.loai = b.dataset.loai; tt.vt = 0; ve(); API.ghiHoatDongHoc('xem_phan_bao', TEN_QT[b.dataset.loai === 'nguyen_phan' ? 'nguyen_phan' : 'giam_phan_1']); }));
    khung.querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => { tt.n2 = +b.dataset.n; ve(); }));
    $('#m8-truoc').onclick = () => { tt.vt = Math.max(0, tt.vt - 1); ve(); };
    $('#m8-sau').onclick = () => { tt.vt = Math.min(CAC_KI[tt.loai].length - 1, tt.vt + 1); ve(); if (tt.vt === CAC_KI[tt.loai].length - 1) API.ghiHoatDongHoc('xem_het_cac_ki', tt.loai); };
    $('#m8-tu').onclick = () => { if (tt.chay) { clearInterval(tt.chay); tt.chay = null; $('#m8-tu').textContent = '⏵ Tự chạy'; return; } tt.vt = 0; ve(); $('#m8-tu').textContent = '⏸ Dừng'; tt.chay = setInterval(() => { if (tt.vt >= CAC_KI[tt.loai].length - 1 || !K.isConnected) { clearInterval(tt.chay); tt.chay = null; $('#m8-tu').textContent = '⏵ Tự chạy'; return; } tt.vt++; ve(); }, 1600); };
    $('#m8-ngau').onclick = () => { tt.huong = tt.huong.map(() => (Math.random() < 0.5 ? 0 : 1)); ve(); T.thongBao('Các cặp NST đã phân li lại ngẫu nhiên – giao tử tạo ra có thể khác!'); };
    $('#m8-sx-moi').onclick = moiSapXep;
    ve(); moiSapXep();
  }
  function ve() {
    const $ = (s) => K.querySelector(s), [qt, ki] = CAC_KI[tt.loai][tt.vt];
    K.querySelectorAll('[data-loai]').forEach((b) => b.classList.toggle('chon', b.dataset.loai === tt.loai));
    K.querySelectorAll('[data-n]').forEach((b) => b.classList.toggle('chon', +b.dataset.n === tt.n2));
    $('#m8-ngau').hidden = tt.loai !== 'giam_phan';
    $('#m8-ten-ki').textContent = `${TEN_QT[qt][0].toUpperCase() + TEN_QT[qt].slice(1)} – ${TEN_KI[ki]} (${tt.vt + 1}/${CAC_KI[tt.loai].length})`;
    $('#m8-svg').innerHTML = veKi(qt, ki, tt.n2, tt.huong);
    $('#m8-mo-ta').textContent = MO_TA[qt + '/' + ki];
    $('#m8-bang').innerHTML = `<tr><th>Giai đoạn</th><th>Số tế bào</th><th>Số NST / tế bào</th><th>Trạng thái</th><th>Số chromatid / tế bào</th></tr>` + CAC_KI[tt.loai].map(([q, k], i) => { const r = soNST(q, k, tt.n2); return `<tr class="${i === tt.vt ? 'sang' : ''}"><td>${TEN_QT[q]} – ${TEN_KI[k]}</td><td>${SO_TE_BAO[tt.loai][i]}</td><td>${r.so}</td><td>${r.trangThai === 'kep' ? 'kép' : 'đơn'}</td><td>${r.chromatid}</td></tr>`; }).join('');
  }
  function moiSapXep() {
    tt.sapXep = { thuTu: T.xaoTron(['dau', 'giua', 'sau', 'cuoi']), da: [] };
    veSapXep();
  }
  function veSapXep() {
    const $ = (s) => K.querySelector(s), sx = tt.sapXep;
    $('#m8-sx').innerHTML = sx.thuTu.map((k) => `<button data-ki="${k}" class="${sx.da.includes(k) ? 'da' : ''}" aria-label="Hình một kì nguyên phân"><svg viewBox="0 0 820 340">${veKi('nguyen_phan', k, 4, [0, 1])}</svg>${sx.da.includes(k) ? `<b>${sx.da.indexOf(k) + 1}. ${TEN_KI[k]}</b>` : ''}</button>`).join('');
    K.querySelectorAll('[data-ki]').forEach((b) => (b.onclick = () => {
      const k = b.dataset.ki, can = ['dau', 'giua', 'sau', 'cuoi'][sx.da.length];
      if (sx.da.includes(k)) return;
      if (k === can) { sx.da.push(k); veSapXep(); if (sx.da.length === 4) { $('#m8-sx-kq').textContent = '✓ Chính xác! Em đã sắp xếp đúng.'; API.capNhatKyNang('cac_ki_nguyen_phan', true, 1); } }
      else { T.thongBao(`Chưa đúng – tiếp theo phải là ${TEN_KI[can]}.`, 'loi'); }
    }));
    if (sx.da.length < 4) $('#m8-sx-kq').textContent = `Đã xếp ${sx.da.length}/4.`;
  }

  /* ---------- 4. Kiểm chứng ---------- */
  const trangThaiTrongChu = (s) => { const c = String(s).toLowerCase(); const d = /đơn/.test(c), k = /kép/.test(c); return d && !k ? 'don' : k && !d ? 'kep' : null; };
  function kiemChung(cau, d) {
    const kc = cau.kiemChung, gt = String(kc.giaTri).trim().toLowerCase(), sai = (l) => ({ hopLe: false, lyDo: l });
    switch (kc.loai) {
      case 'so_nst_ki': case 'so_chromatid': {
        const n2 = +d.hai_n; if (!(n2 > 0) || n2 % 2) return sai('2n phải là số chẵn');
        const r = soNST(d.qua_trinh, d.ki, n2); if (!r) return sai('Quá trình/kì không hợp lệ');
        if (kc.loai === 'so_chromatid') { if (+gt !== r.chromatid) return sai('Số chromatid đúng là ' + r.chromatid); return T.kiemLuaChon(cau, T.khopSo(r.chromatid), r.chromatid); }
        const m = gt.match(/(\d+)\s*(don|kep|đơn|kép)/); if (!m || +m[1] !== r.so || (m[2].startsWith('k') ? 'kep' : 'don') !== r.trangThai) return sai(`Đáp án đúng là ${r.so} ${r.trangThai}`);
        return T.kiemLuaChon(cau, (s) => T.khopSo(r.so)(s) && trangThaiTrongChu(s) === r.trangThai, r.so + ' ' + r.trangThai);
      }
      case 'so_te_bao': { const k = +d.soLan, me = d.soTeBaoMe ? +d.soTeBaoMe : 1; if (!(k >= 1 && k <= 20) || !(me >= 1)) return sai('Thiếu dữ liệu'); const e = me * 2 ** k; if (+gt !== e) return sai('Đáp án đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e); }
      case 'so_giao_tu': { const so = +d.soTeBao; if (!(so >= 1) || !['duc', 'cai'].includes(d.gioi)) return sai('Thiếu dữ liệu'); const e = d.gioi === 'duc' ? so * 4 : so; if (+gt !== e) return sai('Đáp án đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e); }
    }
    return sai('Loại kiểm chứng chưa hỗ trợ');
  }

  /* ---------- 5. Bộ sinh câu hỏi ---------- */
  const cau = (o) => T.taoCau(Object.assign({ chuDe: ID }, o));
  const MP = (loai, vt) => ({ moTa: `Xem ${loai === 'nguyen_phan' ? 'nguyên phân' : 'giảm phân'}`, thamSo: { loai, vt } });
  const LOAI_SV = [[8, 'ruồi giấm'], [46, 'người'], [24, 'lúa'], [14, 'đậu Hà Lan'], [20, 'ngô']];
  const KI_NP = ['dau', 'giua', 'sau', 'cuoi'];
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'so_nst_theo_ki': {
        const [n2, ten] = T.chon(LOAI_SV);
        const [qt, ki] = mucDo === 1 ? ['nguyen_phan', T.chon(KI_NP)] : mucDo === 2 ? T.chon([['nguyen_phan', 'sau'], ['giam_phan_1', 'cuoi'], ['giam_phan_1', 'giua'], ['giam_phan_2', 'giua']]) : T.chon([['giam_phan_2', 'sau'], ['giam_phan_1', 'sau'], ['giam_phan_2', 'cuoi'], ['nguyen_phan', 'sau']]);
        const r = soNST(qt, ki, n2), tt2 = r.trangThai === 'kep' ? 'kép' : 'đơn', khac = r.trangThai === 'kep' ? 'đơn' : 'kép';
        const ds = [[`${r.so} NST ${khac}`, 'NHAM_KEP_DON'], [`${r.so * 2} NST ${tt2}`, 'NHAM_KI_SAU'], [`${r.so / 2} NST ${tt2}`, 'NHAM_KI_SAU'], [`${n2} NST ${khac}`, 'NHAM_KEP_DON'], [`${n2 / 2} NST ${khac}`, 'NHAM_KET_QUA']];
        const vt = CAC_KI[qt === 'nguyen_phan' ? 'nguyen_phan' : 'giam_phan'].findIndex(([q, k]) => q === qt && k === ki);
        return cau({ kyNang, mucDo, noiDung: `Ở ${ten} (2n = ${n2}), một tế bào đang ở ${TEN_KI[ki]} của ${TEN_QT[qt]}. Tế bào có bao nhiêu NST và ở trạng thái nào?`, dung: `${r.so} NST ${tt2}`, sai: T.xaoTron(ds.filter(([x]) => Number.isInteger(parseFloat(x)))), goiY: 'Nhớ lại khi nào NST kép tách thành NST đơn.', giaiThich: `${TEN_KI[ki][0].toUpperCase() + TEN_KI[ki].slice(1)} ${TEN_QT[qt]}: ${r.so} NST ${tt2}.`, moPhong: MP(qt === 'nguyen_phan' ? 'nguyen_phan' : 'giam_phan', vt), kiemChung: { loai: 'so_nst_ki', duLieu: { hai_n: n2, qua_trinh: qt, ki }, giaTri: `${r.so} ${r.trangThai}` } });
      }
      case 'cac_ki_nguyen_phan': {
        const ki = T.chon(KI_NP), mt = MO_TA['nguyen_phan/' + ki].split('→')[0].trim();
        return cau({ kyNang, mucDo, noiDung: `Trong nguyên phân, diễn biến sau xảy ra ở kì nào? "${mt}"`, dung: TEN_KI[ki][0].toUpperCase() + TEN_KI[ki].slice(1), sai: KI_NP.filter((k) => k !== ki).map((k) => [TEN_KI[k][0].toUpperCase() + TEN_KI[k].slice(1), k === 'sau' || ki === 'sau' ? 'NHAM_KI_SAU' : 'NHAM_KEP_DON']), goiY: 'Nhớ thứ tự: đầu → giữa → sau → cuối.', giaiThich: `Đó là ${TEN_KI[ki]} của nguyên phân.`, moPhong: MP('nguyen_phan', KI_NP.indexOf(ki) + 1) });
      }
      case 'cac_ki_giam_phan': {
        const ds = [['giam_phan_1', 'dau', 'Kì đầu I'], ['giam_phan_1', 'giua', 'Kì giữa I'], ['giam_phan_1', 'sau', 'Kì sau I'], ['giam_phan_2', 'giua', 'Kì giữa II'], ['giam_phan_2', 'sau', 'Kì sau II'], ['giam_phan_2', 'cuoi', 'Kì cuối II']];
        const chon = T.chon(ds), mt = MO_TA[chon[0] + '/' + chon[1]].split(' Ở động vật')[0];
        return cau({ kyNang, mucDo, noiDung: `Trong giảm phân, diễn biến sau xảy ra ở kì nào? "${mt}"`, dung: chon[2], sai: T.xaoTron(ds.filter((x) => x !== chon)).map((x) => [x[2], x[1] === chon[1] ? 'NHAM_KI_SAU' : 'NHAM_KEP_DON']), goiY: 'Giảm phân I: các cặp tương đồng; giảm phân II: giống nguyên phân.', giaiThich: `Đó là ${chon[2].toLowerCase()}.`, moPhong: MP('giam_phan', CAC_KI.giam_phan.findIndex(([q, k]) => q === chon[0] && k === chon[1])) });
      }
      case 'so_te_bao_con': {
        if (mucDo === 1) { const k = T.ngauNhien(1, 5), e = 2 ** k; return cau({ kyNang, mucDo, noiDung: `Một tế bào nguyên phân liên tiếp ${k} lần tạo ra bao nhiêu tế bào con?`, dung: String(e), sai: [2 * k, k, e * 2, e - 1].filter((x) => x !== e).map((x) => [String(x), 'CONG_THAY_LUY_THUA']), goiY: 'Mỗi lần nguyên phân, số tế bào tăng gấp đôi.', giaiThich: `2^${k} = ${e} tế bào con.`, moPhong: MP('nguyen_phan', 4), kiemChung: { loai: 'so_te_bao', duLieu: { soLan: k }, giaTri: String(e) } }); }
        if (mucDo === 2) { const me = T.ngauNhien(2, 6), k = T.ngauNhien(2, 4), e = me * 2 ** k; return cau({ kyNang, mucDo, noiDung: `Có ${me} tế bào cùng nguyên phân ${k} lần. Tổng số tế bào con tạo ra là:`, dung: String(e), sai: [me * 2 * k, 2 ** k, me + 2 ** k, 2 ** (me + k)].filter((x) => x !== e).map((x) => [String(x), 'CONG_THAY_LUY_THUA']), goiY: 'Mỗi tế bào tạo 2^k tế bào con.', giaiThich: `${me} × 2^${k} = ${e}.`, moPhong: MP('nguyen_phan', 4), kiemChung: { loai: 'so_te_bao', duLieu: { soTeBaoMe: me, soLan: k }, giaTri: String(e) } }); }
        const so = T.ngauNhien(3, 12), gioi = T.chon(['duc', 'cai']), e = gioi === 'duc' ? so * 4 : so;
        return cau({ kyNang, mucDo, noiDung: `${so} tế bào ${gioi === 'duc' ? 'sinh tinh' : 'sinh trứng'} giảm phân bình thường tạo ra bao nhiêu ${gioi === 'duc' ? 'tinh trùng' : 'trứng'}?`, dung: String(e), sai: [so * 4, so * 2, so, so * 3].filter((x) => x !== e).map((x) => [String(x), 'NHAM_SINH_TRUNG_SINH_TINH']), goiY: '1 tế bào sinh tinh → 4 tinh trùng; 1 tế bào sinh trứng → 1 trứng + 3 thể cực.', giaiThich: gioi === 'duc' ? `${so} × 4 = ${e} tinh trùng.` : `Mỗi tế bào sinh trứng chỉ cho 1 trứng → ${e} trứng.`, moPhong: MP('giam_phan', 8), kiemChung: { loai: 'so_giao_tu', duLieu: { soTeBao: so, gioi }, giaTri: String(e) } });
      }
    }
    return null;
  }

  /* ---------- 6. Ngân hàng câu khái niệm ---------- */
  const Bq = (kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, mp) => ({ kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, moPhong: mp });
  const NH = [
    Bq('ket_qua_phan_bao', 1, 'Kết quả của nguyên phân từ 1 tế bào mẹ (2n) là:', '2 tế bào con có bộ NST 2n giống tế bào mẹ', [['4 tế bào con có bộ NST n', 'NHAM_KET_QUA'], ['2 tế bào con có bộ NST n', 'NHAM_KET_QUA'], ['1 tế bào con có bộ NST 4n', 'NHAM_KI_SAU']], 'Nguyên phân giữ nguyên bộ NST.', 'Nguyên phân: 1 tế bào 2n → 2 tế bào 2n.', MP('nguyen_phan', 4)),
    Bq('ket_qua_phan_bao', 1, 'Kết quả của giảm phân từ 1 tế bào sinh dục chín (2n) là:', '4 tế bào con có bộ NST n', [['2 tế bào con có bộ NST 2n', 'NHAM_KET_QUA'], ['4 tế bào con có bộ NST 2n', 'NHAM_KET_QUA'], ['2 tế bào con có bộ NST n đơn', 'NHAM_KET_QUA']], 'Giảm phân = 2 lần phân bào.', 'Giảm phân: 1 tế bào 2n → 4 tế bào n.', MP('giam_phan', 8)),
    Bq('ket_qua_phan_bao', 2, 'Vì sao giảm phân tạo ra tế bào con có bộ NST giảm đi một nửa?', 'Vì NST nhân đôi 1 lần nhưng tế bào phân chia 2 lần', [['Vì NST không nhân đôi', 'NHAM_KET_QUA'], ['Vì một nửa NST bị phân huỷ', 'NHAM_KET_QUA'], ['Vì NST nhân đôi 2 lần', 'NHAM_KEP_DON']], 'So số lần nhân đôi và số lần phân chia.', '1 lần nhân đôi + 2 lần phân chia → mỗi tế bào con chỉ còn n.', MP('giam_phan', 4)),
    Bq('ket_qua_phan_bao', 3, 'Kết thúc giảm phân I, mỗi tế bào con có bộ NST:', 'n NST kép', [['n NST đơn', 'NHAM_KEP_DON'], ['2n NST kép', 'NHAM_KET_QUA'], ['2n NST đơn', 'NHAM_KET_QUA']], 'Giảm phân I tách các cặp tương đồng, chưa tách chromatid.', 'Sau giảm phân I: n NST nhưng vẫn ở trạng thái kép.', MP('giam_phan', 4)),
    Bq('so_sanh', 1, 'Nguyên phân xảy ra ở loại tế bào nào?', 'Tế bào sinh dưỡng và tế bào sinh dục sơ khai', [['Chỉ tế bào sinh dục chín', 'NHAM_Y_NGHIA'], ['Chỉ giao tử', 'NHAM_KET_QUA'], ['Chỉ hồng cầu', 'NHAM_Y_NGHIA']], 'Phân bào giúp cơ thể lớn lên.', 'Nguyên phân ở tế bào sinh dưỡng và tế bào sinh dục sơ khai.', MP('nguyen_phan', 0)),
    Bq('so_sanh', 2, 'Điểm khác nhau ở kì giữa giữa nguyên phân và giảm phân I là:', 'Nguyên phân: NST kép xếp 1 hàng; giảm phân I: các cặp NST kép tương đồng xếp 2 hàng', [['Nguyên phân xếp 2 hàng, giảm phân I xếp 1 hàng', 'NHAM_KI_SAU'], ['Cả hai đều xếp 1 hàng NST đơn', 'NHAM_KEP_DON'], ['Không có điểm khác', 'NHAM_KI_SAU']], 'Giảm phân I làm việc với cặp tương đồng.', 'Kì giữa I: cặp tương đồng xếp 2 hàng; kì giữa nguyên phân: 1 hàng.', MP('giam_phan', 2)),
    Bq('so_sanh', 2, 'Điểm giống nhau giữa nguyên phân và giảm phân là:', 'Đều có sự nhân đôi NST ở kì trung gian và các kì đầu, giữa, sau, cuối', [['Đều tạo 4 tế bào con', 'NHAM_KET_QUA'], ['Đều xảy ra ở tế bào sinh dục chín', 'NHAM_Y_NGHIA'], ['Đều giảm bộ NST đi một nửa', 'NHAM_KET_QUA']], 'Diễn biến các kì.', 'Cả hai đều có NST nhân đôi và trải qua các kì tương tự.', MP('nguyen_phan', 0)),
    Bq('so_sanh', 3, 'Kì sau của nguyên phân khác kì sau I của giảm phân ở điểm nào?', 'Nguyên phân: chromatid tách thành NST đơn về 2 cực; kì sau I: NST kép của cặp tương đồng phân li về 2 cực', [['Cả hai đều tách chromatid', 'NHAM_KI_SAU'], ['Kì sau I tách chromatid, nguyên phân tách cặp tương đồng', 'NHAM_KI_SAU'], ['Không có NST di chuyển ở kì sau I', 'NHAM_KI_SAU']], 'Cái gì tách khỏi cái gì?', 'Nguyên phân tách 2 chromatid; giảm phân I tách 2 NST kép của cặp tương đồng.', MP('giam_phan', 3)),
    Bq('y_nghia', 1, 'Ý nghĩa của nguyên phân đối với cơ thể là:', 'Giúp cơ thể lớn lên và thay thế các tế bào già, chết', [['Tạo giao tử', 'NHAM_Y_NGHIA'], ['Làm giảm bộ NST', 'NHAM_KET_QUA'], ['Tạo biến dị tổ hợp', 'NHAM_Y_NGHIA']], 'Vết thương lành, cơ thể lớn lên.', 'Nguyên phân tăng số tế bào giúp sinh trưởng và tái tạo.', MP('nguyen_phan', 4)),
    Bq('y_nghia', 2, 'Nhờ đâu bộ NST đặc trưng của loài được duy trì ổn định qua các thế hệ cơ thể (sinh sản hữu tính)?', 'Nhờ sự phối hợp của nguyên phân, giảm phân và thụ tinh', [['Chỉ nhờ nguyên phân', 'NHAM_Y_NGHIA'], ['Chỉ nhờ giảm phân', 'NHAM_Y_NGHIA'], ['Nhờ đột biến', 'NHAM_Y_NGHIA']], 'Giảm phân tạo n, thụ tinh khôi phục 2n.', 'Giảm phân tạo giao tử n, thụ tinh tạo hợp tử 2n, nguyên phân phát triển cơ thể.', MP('giam_phan', 8)),
    Bq('y_nghia', 3, 'Vì sao con cùng bố mẹ (không sinh đôi cùng trứng) thường khác nhau?', 'Vì giảm phân có phân li độc lập của các cặp NST tạo nhiều loại giao tử, kết hợp ngẫu nhiên khi thụ tinh', [['Vì nguyên phân tạo tế bào khác mẹ', 'NHAM_Y_NGHIA'], ['Vì mỗi con có số NST khác nhau', 'NHAM_KET_QUA'], ['Vì giảm phân tạo giao tử 2n', 'NHAM_KET_QUA']], 'Thử nút "Phân li lại" ở giảm phân.', 'Phân li độc lập, ngẫu nhiên các cặp NST + thụ tinh ngẫu nhiên → biến dị tổ hợp.', MP('giam_phan', 3)),
    Bq('cac_ki_nguyen_phan', 3, 'Ở tế bào 2n = 8 đang nguyên phân, quan sát thấy 16 NST đơn đang đi về 2 cực. Tế bào đang ở kì nào?', 'Kì sau', [['Kì giữa', 'NHAM_KEP_DON'], ['Kì đầu', 'NHAM_KEP_DON'], ['Kì cuối', 'NHAM_KI_SAU']], '4n NST đơn chỉ có ở một kì.', 'Kì sau nguyên phân: chromatid tách thành NST đơn, tổng 4n = 16.', MP('nguyen_phan', 3)),
    Bq('cac_ki_giam_phan', 3, 'Một tế bào ruồi giấm (2n = 8) có 4 NST kép xếp thành 1 hàng ở mặt phẳng xích đạo. Tế bào đang ở:', 'Kì giữa của giảm phân II', [['Kì giữa của nguyên phân', 'NHAM_KI_SAU'], ['Kì giữa của giảm phân I', 'NHAM_KI_SAU'], ['Kì sau của giảm phân II', 'NHAM_KEP_DON']], '4 = n. Ở đâu chỉ còn n NST kép?', 'Chỉ có n = 4 NST kép xếp 1 hàng → kì giữa II.', MP('giam_phan', 6)),
    Bq('so_te_bao_con', 1, 'Một tế bào sinh trứng giảm phân tạo ra:', '1 trứng và 3 thể cực', [['4 trứng', 'NHAM_SINH_TRUNG_SINH_TINH'], ['2 trứng và 2 thể cực', 'NHAM_SINH_TRUNG_SINH_TINH'], ['4 tinh trùng', 'NHAM_SINH_TRUNG_SINH_TINH']], 'Chỉ 1 tế bào lớn trở thành trứng.', '1 tế bào sinh trứng → 1 trứng + 3 thể cực.', MP('giam_phan', 8))
  ].map((c, i) => Object.assign(cau(c), { ma: 'm8-' + (i + 1) }));

  /* ---------- 7. Đăng ký ---------- */

  /* ---------- Thử thách trong mô phỏng ---------- */
  const kiHienTai = () => CAC_KI[tt.loai][tt.vt];
  const THU_THACH = [
    { ma: 'm8-tt1', kyNang: 'so_nst_theo_ki', mucDo: 2, de: 'Trong NGUYÊN PHÂN, dừng mô phỏng đúng ở kì mà tế bào có 4n NST đơn.', goiY: 'Khi nào 2 chromatid tách nhau thành NST đơn?', giaiThich: 'Kì sau nguyên phân: mỗi NST kép tách thành 2 NST đơn → tế bào có 4n NST đơn.',
      batDau() { tt.loai = 'nguyen_phan'; tt.vt = 0; ve(); },
      kiemTra() { const [q, k] = kiHienTai(); return q === 'nguyen_phan' && k === 'sau' ? { dat: true, phanHoi: 'Kì sau nguyên phân: 4n NST đơn.' } : { dat: false, phanHoi: `Đang ở ${TEN_KI[k]} của ${TEN_QT[q]}.` }; },
      giaiMau() { tt.loai = 'nguyen_phan'; tt.vt = 3; ve(); } },
    { ma: 'm8-tt2', kyNang: 'cac_ki_giam_phan', mucDo: 3, de: 'Trong GIẢM PHÂN, dừng ở kì mà mỗi tế bào có n NST kép xếp thành 1 hàng ở mặt phẳng xích đạo.', goiY: 'Chỉ còn n NST mà vẫn kép – đó là sau giảm phân I.', giaiThich: 'Kì giữa giảm phân II: mỗi tế bào có n NST kép xếp 1 hàng.',
      batDau() { tt.loai = 'giam_phan'; tt.vt = 0; ve(); },
      kiemTra() { const [q, k] = kiHienTai(); return q === 'giam_phan_2' && k === 'giua' ? { dat: true, phanHoi: 'Kì giữa giảm phân II.' } : { dat: false, phanHoi: `Đang ở ${TEN_KI[k]} của ${TEN_QT[q]}.` }; },
      giaiMau() { tt.loai = 'giam_phan'; tt.vt = 6; ve(); } },
    { ma: 'm8-tt3', kyNang: 'so_nst_theo_ki', mucDo: 2, de: 'Chọn tế bào 2n = 8 và dừng ở kì sau giảm phân I. Quan sát: các NST đi về 2 cực ở trạng thái đơn hay kép?', goiY: 'Chọn 2n = 8, chuyển sang Giảm phân, bấm "Kì tiếp".', giaiThich: 'Kì sau I: các NST KÉP trong cặp tương đồng phân li về 2 cực (chưa tách chromatid).',
      batDau() { tt.loai = 'giam_phan'; tt.n2 = 4; tt.vt = 0; ve(); },
      kiemTra() { const [q, k] = kiHienTai(); if (tt.n2 !== 8) return { dat: false, phanHoi: 'Hãy chọn 2n = 8.' }; return q === 'giam_phan_1' && k === 'sau' ? { dat: true, phanHoi: '8 NST kép đang phân li về 2 cực.' } : { dat: false, phanHoi: `Đang ở ${TEN_KI[k]} của ${TEN_QT[q]}.` }; },
      giaiMau() { tt.loai = 'giam_phan'; tt.n2 = 8; tt.vt = 3; ve(); } },
    { ma: 'm8-tt4', kyNang: 'cac_ki_nguyen_phan', mucDo: 1, de: 'Sắp xếp đúng thứ tự 4 hình các kì nguyên phân trong phần thử thách.', goiY: 'Kì đầu → kì giữa → kì sau → kì cuối.', giaiThich: 'Đầu (NST co xoắn) → giữa (xếp 1 hàng) → sau (tách về 2 cực) → cuối (2 tế bào con).',
      batDau() { moiSapXep(); },
      kiemTra() { return tt.sapXep.da.length === 4 ? { dat: true, phanHoi: 'Đúng thứ tự.' } : { dat: false, phanHoi: `Mới xếp ${tt.sapXep.da.length}/4.` }; },
      giaiMau() { tt.sapXep.da = ['dau', 'giua', 'sau', 'cuoi']; veSapXep(); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'cac_ki_nguyen_phan', ten: 'Các kì nguyên phân', moTa: 'Diễn biến kì đầu, giữa, sau, cuối' },
      { ma: 'cac_ki_giam_phan', ten: 'Các kì giảm phân', moTa: 'Giảm phân I và II' },
      { ma: 'so_nst_theo_ki', ten: 'Số NST theo kì', moTa: 'Số NST, trạng thái đơn/kép ở từng kì' },
      { ma: 'ket_qua_phan_bao', ten: 'Kết quả phân bào', moTa: '2 tế bào 2n hay 4 tế bào n' },
      { ma: 'so_sanh', ten: 'So sánh', moTa: 'Giống, khác giữa nguyên phân và giảm phân' },
      { ma: 'y_nghia', ten: 'Ý nghĩa', moTa: 'Ý nghĩa của nguyên phân, giảm phân, thụ tinh' },
      { ma: 'so_te_bao_con', ten: 'Số tế bào, giao tử', moTa: '2^k tế bào; số tinh trùng, trứng' }
    ],
    maLoi: [
      { ma: 'NHAM_KEP_DON', ten: 'Nhầm NST kép với NST đơn', giaiThich: 'NST kép tách thành NST đơn ở kì sau nguyên phân và kì sau giảm phân II (không phải kì sau I).', moPhongGoiY: { moTa: 'Xem kì sau nguyên phân', thamSo: { loai: 'nguyen_phan', vt: 3 } } },
      { ma: 'NHAM_KI_SAU', ten: 'Nhầm diễn biến các kì', giaiThich: 'Kì sau nguyên phân: tách chromatid (4n đơn); kì sau I: tách cặp tương đồng (2n kép).', moPhongGoiY: { moTa: 'Xem kì sau giảm phân I', thamSo: { loai: 'giam_phan', vt: 3 } } },
      { ma: 'NHAM_KET_QUA', ten: 'Nhầm kết quả phân bào', giaiThich: 'Nguyên phân → 2 tế bào 2n; giảm phân → 4 tế bào n.', moPhongGoiY: { moTa: 'Xem kết thúc giảm phân', thamSo: { loai: 'giam_phan', vt: 8 } } },
      { ma: 'NHAM_Y_NGHIA', ten: 'Nhầm ý nghĩa / nơi xảy ra', giaiThich: 'Nguyên phân: sinh trưởng, ở tế bào sinh dưỡng; giảm phân: tạo giao tử, ở tế bào sinh dục chín.', moPhongGoiY: { moTa: 'Xem nguyên phân', thamSo: { loai: 'nguyen_phan', vt: 0 } } },
      { ma: 'CONG_THAY_LUY_THUA', ten: 'Nhân thay vì luỹ thừa', giaiThich: 'Nguyên phân k lần → 2^k tế bào con, không phải 2 × k.', moPhongGoiY: { moTa: 'Xem kết thúc nguyên phân', thamSo: { loai: 'nguyen_phan', vt: 4 } } },
      { ma: 'NHAM_SINH_TRUNG_SINH_TINH', ten: 'Nhầm tế bào sinh trứng với sinh tinh', giaiThich: '1 tế bào sinh tinh → 4 tinh trùng; 1 tế bào sinh trứng → 1 trứng + 3 thể cực.', moPhongGoiY: { moTa: 'Xem kì cuối giảm phân II', thamSo: { loai: 'giam_phan', vt: 8 } } }
    ],
    phamViKienThuc: 'Nguyên phân ở tế bào sinh dưỡng và tế bào sinh dục sơ khai: 1 tế bào 2n → 2 tế bào 2n; giảm phân ở tế bào sinh dục chín: 2 lần phân bào, NST nhân đôi 1 lần → 4 tế bào n; các kì đầu, giữa, sau, cuối (giảm phân I và II). Số NST/tế bào: nguyên phân trung gian/đầu/giữa 2n kép, sau 4n đơn, cuối 2n đơn; giảm phân I trung gian/đầu/giữa/sau 2n kép, cuối I n kép; giảm phân II đầu/giữa n kép, sau 2n đơn, cuối n đơn. Số chromatid = 2 × số NST kép, NST đơn tính 0 chromatid. 1 tế bào nguyên phân k lần → 2^k tế bào; 1 tế bào sinh tinh → 4 tinh trùng; 1 tế bào sinh trứng → 1 trứng + 3 thể cực. moPhong.thamSo dạng {"loai":"nguyen_phan","vt":3} (loai: nguyen_phan có vt 0–4 = trung gian, đầu, giữa, sau, cuối; giam_phan có vt 0–8 = trung gian, đầu I, giữa I, sau I, cuối I, đầu II, giữa II, sau II, cuối II).',
    quyUocKiemChung: 'duLieu là chuỗi JSON. so_nst_ki: {"hai_n":8,"qua_trinh":"nguyen_phan","ki":"sau"} → "16 don" (dạng "<số> don|kep"; qua_trinh: nguyen_phan | giam_phan_1 | giam_phan_2; ki: trung_gian | dau | giua | sau | cuoi); lựa chọn đúng phải ghi số và chữ "đơn" hoặc "kép". so_chromatid: cùng duLieu → số chromatid. so_te_bao: {"soLan":3} → "8"; {"soTeBaoMe":5,"soLan":2} → "20". so_giao_tu: {"soTeBao":10,"gioi":"duc"} → "40"; "gioi":"cai" → "10".',
    loaiKiemChung: ['so_nst_ki', 'so_chromatid', 'so_te_bao', 'so_giao_tu'],
    veHoc,
    moPhongTheo(ts) {
      if (ts && CAC_KI[ts.loai]) { tt.loai = ts.loai; tt.vt = Math.max(0, Math.min(CAC_KI[ts.loai].length - 1, +ts.vt || 0)); }
      if (K) ve();
    },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_phan_bao', ten: 'Bậc thầy phân bào' },
    kiemThu() {
      return [
        { ten: 'Nguyên phân 2n = 8, kì sau: 16 NST đơn', dat: soNST('nguyen_phan', 'sau', 8).so === 16 && soNST('nguyen_phan', 'sau', 8).trangThai === 'don' },
        { ten: 'Giảm phân I kì cuối: n kép; II kì sau: 2n đơn', dat: soNST('giam_phan_1', 'cuoi', 8).so === 4 && soNST('giam_phan_1', 'cuoi', 8).trangThai === 'kep' && soNST('giam_phan_2', 'sau', 8).so === 8 },
        { ten: 'Số chromatid kì giữa nguyên phân 2n = 46 là 92', dat: soNST('nguyen_phan', 'giua', 46).chromatid === 92 },
        { ten: 'Vẽ được mọi kì với 2n = 4, 6, 8', dat: [4, 6, 8].every((n2) => CAC_KI.giam_phan.concat(CAC_KI.nguyen_phan).every(([q, k]) => veKi(q, k, n2, [0, 1, 0, 1]).length > 100)) }
      ];
    }
  });
})();
