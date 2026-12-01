/* =========================================================
   CHỦ ĐỀ 7: NHIỄM SẮC THỂ VÀ CƠ CHẾ XÁC ĐỊNH GIỚI TÍNH
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'nhiem-sac-the';

  /* ---------- 1. Kiến thức nền ---------- */
  const LOAI = {
    'người': { hai_n: 46, gioiTinh: 'XY' }, 'tinh tinh': { hai_n: 48, gioiTinh: 'XY' }, 'ruồi giấm': { hai_n: 8, gioiTinh: 'XY' },
    'đậu Hà Lan': { hai_n: 14 }, 'lúa': { hai_n: 24 }, 'ngô': { hai_n: 20 }, 'gà': { hai_n: 78, gioiTinh: 'ZW' }
  };
  const giaoTuGT = (kg) => [...new Set(String(kg).toUpperCase().replace(/[^XYZWO]/g, '').split(''))].sort();
  const SO_NST_GIOI_TINH = { 'tinh trùng': 1, 'trứng': 1, 'giao tử': 1, 'tế bào sinh dưỡng': 2, 'hợp tử': 2 };

  /* ---------- 2. Phần Học ---------- */
  const tt = { loai: 'ruồi giấm', xep: false, duc: true, ghep: [], chonGhep: null, thongKe: { trai: 0, gai: 0 } };
  let K = null, API = null;
  const MAU_CAP = ['#e53935', '#1e88e5', '#43a047', '#8e24aa', '#fb8c00', '#00897b', '#6d4c41', '#d81b60', '#3949ab', '#c0ca33', '#5e35b1', '#00acc1'];
  // Vẽ một NST kép (2 chromatid dính ở tâm động)
  const nstKep = (x, y, dai, mau, goc, nhan) => `<g transform="translate(${x} ${y}) rotate(${goc || 0})"><rect x="-6" y="${-dai / 2}" width="5" height="${dai}" rx="2.5" fill="${mau}"/><rect x="1" y="${-dai / 2}" width="5" height="${dai}" rx="2.5" fill="${mau}"/><circle cx="0" cy="${-dai * 0.1}" r="3.5" fill="#263238"/>${nhan ? `<text x="0" y="${dai / 2 + 13}" text-anchor="middle" font-size="10" font-weight="700" fill="#37474f">${nhan}</text>` : ''}</g>`;

  function boNST() {
    // Trả về danh sách NST: {cap, chiec, dai, mau, nhan}
    const L = LOAI[tt.loai], n = L.hai_n / 2, ds = [];
    for (let c = 0; c < n; c++) {
      const laGT = L.gioiTinh && c === n - 1;
      const dai = Math.max(12, 46 - (c * 34) / n);
      for (let k = 0; k < 2; k++) {
        let nhan = '', d = dai;
        if (laGT) {
          if (L.gioiTinh === 'XY') { nhan = k === 0 ? 'X' : tt.duc ? 'Y' : 'X'; if (nhan === 'Y') d = dai * 0.55; }
          else { nhan = k === 0 ? 'Z' : tt.duc ? 'Z' : 'W'; if (nhan === 'W') d = dai * 0.6; }
        }
        ds.push({ cap: c, dai: d, mau: laGT ? '#455a64' : MAU_CAP[c % MAU_CAP.length], nhan, laGT });
      }
    }
    return ds;
  }

  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `<style>.m7-ghep svg{cursor:pointer}.m7-tn button{margin:2px}</style>
      <div class="the"><h2>1. Nhiễm sắc thể (NST)</h2>
        <p>NST là cấu trúc mang gene, nằm trong nhân tế bào, gồm <b>DNA và protein</b>. NST quan sát rõ nhất ở kì giữa của phân bào, khi đó mỗi NST ở trạng thái <b>kép</b> gồm <b>2 chromatid</b> dính nhau ở <b>tâm động</b>.</p>
        <p>Trong tế bào sinh dưỡng, NST tồn tại thành từng <b>cặp tương đồng</b> (giống nhau về hình dạng, kích thước; 1 chiếc từ bố, 1 chiếc từ mẹ) → bộ <b>lưỡng bội 2n</b>. Giao tử chỉ chứa 1 chiếc của mỗi cặp → bộ <b>đơn bội n</b>. Mỗi loài có bộ NST đặc trưng về số lượng, hình dạng.</p>
        <div class="hai-cot"><svg viewBox="0 0 160 170" width="160" role="img" aria-label="Cấu trúc NST kép">${nstKep(80, 80, 110, '#ad1457')}<line x1="88" y1="69" x2="125" y2="60" stroke="#78909c"/><text x="127" y="63" font-size="11">tâm động</text><line x1="72" y1="40" x2="30" y2="30" stroke="#78909c"/><text x="2" y="25" font-size="11">chromatid</text></svg>
          <div class="m7-tn">${[['Tâm động', 'Nơi 2 chromatid dính nhau, là chỗ NST đính vào thoi phân bào khi phân chia.'], ['Chromatid', 'Mỗi nửa của NST kép; 2 chromatid giống hệt nhau, được tạo ra khi DNA tái bản.'], ['Cặp tương đồng', '2 NST giống nhau về hình dạng, kích thước, 1 có nguồn gốc từ bố, 1 từ mẹ.'], ['NST thường', 'Các cặp NST giống nhau ở cá thể đực và cái, mang gene quy định tính trạng thường.'], ['NST giới tính', 'Cặp NST khác nhau giữa giới đực và cái (ở người: XX là nữ, XY là nam), mang gene quy định giới tính.']].map(([a, b]) => `<button class="nut phu nho" data-g="${b}">${a}</button>`).join('')}<div class="giai-thich" id="m7-gt">Bấm vào từng thuật ngữ.</div></div></div></div>
      <div class="the khung-mo-phong"><h2>2. Kính hiển vi ảo</h2>
        <div class="dieu-khien"><b>Loài:</b><div class="nhom-nut nho" id="m7-loai">${Object.keys(LOAI).map((l) => `<button data-l="${l}">${l}</button>`).join('')}</div></div>
        <div class="dieu-khien"><button class="nut nho" id="m7-xep">Xếp thành bộ NST</button><span id="m7-gioi"><b>Giới tính:</b> <span class="nhom-nut nho"><button data-duc="1">Đực</button><button data-duc="0">Cái</button></span></span></div>
        <svg class="mo-phong" id="m7-svg" viewBox="0 0 820 360" role="img" aria-label="Bộ NST dưới kính hiển vi"></svg>
        <p class="nhan-xet" id="m7-mo-ta"></p></div>
      <div class="the"><h2>3. Trò chơi ghép cặp tương đồng (ruồi giấm, 2n = 8)</h2>
        <p class="goi-y">Bấm lần lượt 2 NST giống nhau về hình dạng và kích thước để ghép thành cặp.</p>
        <svg class="mo-phong m7-ghep" id="m7-ghep" viewBox="0 0 820 170" role="img" aria-label="Trò chơi ghép cặp NST"></svg>
        <div class="hang-nut"><button class="nut phu nho" id="m7-ghep-moi">Chơi lại</button><span id="m7-ghep-kq"></span></div></div>
      <div class="the"><h2>4. Cơ chế xác định giới tính ở người</h2>
        <div class="hai-cot"><svg viewBox="0 0 320 210" width="320" role="img" aria-label="Sơ đồ xác định giới tính">
          <text x="80" y="20" text-anchor="middle" font-weight="700">Mẹ: XX</text><text x="240" y="20" text-anchor="middle" font-weight="700">Bố: XY</text>
          <line x1="80" y1="28" x2="80" y2="60" stroke="#90a4ae"/><line x1="240" y1="28" x2="200" y2="60" stroke="#90a4ae"/><line x1="240" y1="28" x2="280" y2="60" stroke="#90a4ae"/>
          <circle cx="80" cy="78" r="18" fill="#f8bbd0"/><text x="80" y="83" text-anchor="middle" font-weight="700">X</text>
          <circle cx="200" cy="78" r="14" fill="#bbdefb"/><text x="200" y="83" text-anchor="middle" font-weight="700">X</text><circle cx="280" cy="78" r="14" fill="#bbdefb"/><text x="280" y="83" text-anchor="middle" font-weight="700">Y</text>
          <text x="160" y="112" text-anchor="middle" font-size="12" fill="#607d8b">thụ tinh</text>
          <rect x="60" y="130" width="90" height="50" rx="10" fill="#fce4ec"/><text x="105" y="152" text-anchor="middle" font-weight="700">XX</text><text x="105" y="170" text-anchor="middle" font-size="12">Con gái (1/2)</text>
          <rect x="180" y="130" width="90" height="50" rx="10" fill="#e3f2fd"/><text x="225" y="152" text-anchor="middle" font-weight="700">XY</text><text x="225" y="170" text-anchor="middle" font-size="12">Con trai (1/2)</text></svg>
          <div><p>Mẹ chỉ cho <b>1 loại trứng (X)</b>. Bố cho <b>2 loại tinh trùng X và Y</b> với tỉ lệ ngang nhau. Tinh trùng X gặp trứng → con gái (XX); tinh trùng Y gặp trứng → con trai (XY). Vì vậy tỉ lệ trai : gái xấp xỉ <b>1 : 1</b>, và <b>giới tính của con do loại tinh trùng của bố quyết định</b>.</p>
            <div class="hang-nut"><button class="nut" id="m7-sinh">Sinh 100 em bé</button><button class="nut phu nho" id="m7-sinh-lai">Đặt lại</button></div>
            <div id="m7-tk"></div></div></div></div>`;
    const $ = (s) => khung.querySelector(s);
    khung.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => ($('#m7-gt').innerHTML = `<b>${b.textContent}:</b> ${b.dataset.g}`)));
    khung.querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => { tt.loai = b.dataset.l; tt.xep = false; veKinh(); API.ghiHoatDongHoc('xem_bo_nst', tt.loai); }));
    khung.querySelectorAll('[data-duc]').forEach((b) => (b.onclick = () => { tt.duc = b.dataset.duc === '1'; veKinh(); }));
    $('#m7-xep').onclick = () => { tt.xep = !tt.xep; veKinh(); };
    $('#m7-ghep-moi').onclick = moiGhep;
    $('#m7-sinh').onclick = () => { for (let i = 0; i < 100; i++) tt.thongKe[Math.random() < 0.5 ? 'trai' : 'gai']++; veTK(); API.ghiHoatDongHoc('sinh_em_be', tt.thongKe.trai + ' trai, ' + tt.thongKe.gai + ' gái'); };
    $('#m7-sinh-lai').onclick = () => { tt.thongKe = { trai: 0, gai: 0 }; veTK(); };
    veKinh(); moiGhep(); veTK();
  }

  function veKinh() {
    const $ = (s) => K.querySelector(s), L = LOAI[tt.loai], ds = boNST();
    K.querySelectorAll('[data-l]').forEach((b) => b.classList.toggle('chon', b.dataset.l === tt.loai));
    K.querySelectorAll('[data-duc]').forEach((b) => b.classList.toggle('chon', (b.dataset.duc === '1') === tt.duc));
    $('#m7-gioi').style.display = L.gioiTinh ? '' : 'none';
    $('#m7-xep').textContent = tt.xep ? 'Trả về trong tế bào' : 'Xếp thành bộ NST';
    let s = '';
    const tiLe = L.hai_n > 30 ? 0.55 : 1;
    if (!tt.xep) {
      s += `<circle cx="410" cy="180" r="165" fill="#fff8e1" stroke="#ffcc80" stroke-width="3"/><circle cx="410" cy="180" r="150" fill="#fff3e0" stroke="#ffb74d" stroke-dasharray="6 4"/>`;
      // vị trí giả ngẫu nhiên ổn định theo chỉ số
      ds.forEach((c, i) => { const g = i * 2.399, r = 22 + 120 * Math.sqrt((i + 0.5) / ds.length); s += nstKep(410 + r * Math.cos(g), 180 + r * Math.sin(g), c.dai * tiLe, c.mau, (i * 47) % 180); });
      s += `<text x="20" y="30" font-size="14" font-weight="700" fill="#37474f">Tế bào sinh dưỡng của ${tt.loai}</text>`;
    } else {
      const n = L.hai_n / 2, cot = Math.min(n, 12), rong = 780 / cot, hang = Math.ceil(n / cot), cao = 340 / hang;
      for (let c = 0; c < n; c++) {
        const x = 20 + (c % cot) * rong + rong / 2, y = 10 + Math.floor(c / cot) * cao + cao / 2 - 6;
        const a = ds[c * 2], b = ds[c * 2 + 1], d = Math.min(cao - 30, 70) / 46;
        s += nstKep(x - 9, y, a.dai * d, a.mau, 0, a.nhan) + nstKep(x + 9, y, b.dai * d, b.mau, 0, b.nhan) + `<text x="${x}" y="${y + cao / 2 + 2}" text-anchor="middle" font-size="10" fill="#78909c">${a.laGT ? 'GT' : c + 1}</text>`;
      }
    }
    $('#m7-svg').innerHTML = s;
    $('#m7-mo-ta').innerHTML = `<b>${tt.loai}:</b> 2n = ${L.hai_n} → n = ${L.hai_n / 2}, gồm ${L.hai_n / 2} cặp NST tương đồng${L.gioiTinh ? `, trong đó 1 cặp NST giới tính (${L.gioiTinh === 'XY' ? 'XX ở cái, XY ở đực' : 'ZZ ở trống, ZW ở mái'})` : ''}. Số NST không phản ánh mức độ tiến hoá của loài (ví dụ gà 2n = 78 > người 2n = 46).`;
  }

  function moiGhep() {
    const dai = [50, 50, 46, 46, 42, 42, 14, 14], mau = ['#e53935', '#e53935', '#1e88e5', '#1e88e5', '#43a047', '#43a047', '#455a64', '#455a64'];
    tt.ghep = T.xaoTron(dai.map((d, i) => ({ id: i, cap: Math.floor(i / 2), dai: d, mau: mau[i], xong: false })));
    tt.chonGhep = null; veGhep();
  }
  function veGhep() {
    const $ = (s) => K.querySelector(s);
    let s = '';
    tt.ghep.forEach((c, i) => { const x = 60 + i * 95, y = 75; s += `<g data-gi="${i}" opacity="${c.xong ? 0.35 : 1}">${tt.chonGhep === i ? `<rect x="${x - 25}" y="${y - 50}" width="50" height="100" rx="8" fill="#fff59d"/>` : ''}<rect x="${x - 25}" y="${y - 50}" width="50" height="100" fill="transparent"/>${nstKep(x, y, c.dai * 1.4, c.mau)}</g>`; });
    $('#m7-ghep').innerHTML = s;
    K.querySelectorAll('[data-gi]').forEach((g) => (g.onclick = () => {
      const i = +g.dataset.gi, c = tt.ghep[i]; if (c.xong) return;
      if (tt.chonGhep == null || tt.chonGhep === i) { tt.chonGhep = tt.chonGhep === i ? null : i; return veGhep(); }
      const d = tt.ghep[tt.chonGhep];
      if (d.cap === c.cap) { d.xong = c.xong = true; T.thongBao('Đúng! Đây là một cặp NST tương đồng.'); }
      else T.thongBao('Hai NST này khác hình dạng/kích thước – chưa phải cặp tương đồng.', 'loi');
      tt.chonGhep = null; veGhep();
    }));
    const xong = tt.ghep.filter((c) => c.xong).length / 2;
    $('#m7-ghep-kq').textContent = xong === 4 ? '✓ Hoàn thành! Ruồi giấm có 4 cặp NST (2n = 8).' : `Đã ghép ${xong}/4 cặp.`;
    if (xong === 4) API.ghiHoatDongHoc('ghep_cap_nst', 'hoàn thành');
  }
  function veTK() {
    const { trai, gai } = tt.thongKe, n = trai + gai;
    K.querySelector('#m7-tk').innerHTML = n ? T.thanh('Con trai (XY): ' + trai, (trai / n) * 100, '#1e88e5') + T.thanh('Con gái (XX): ' + gai, (gai / n) * 100, '#ec407a') + `<p class="goi-y">Tổng ${n} em bé – tỉ lệ trai : gái ≈ ${(trai / Math.max(gai, 1)).toFixed(2)} : 1. Càng nhiều em bé, tỉ lệ càng gần 1 : 1.</p>` : '<p class="goi-y">Bấm "Sinh 100 em bé" để mô phỏng.</p>';
  }

  /* ---------- 3. Kiểm chứng ---------- */
  const tenLoai = (s) => Object.keys(LOAI).find((k) => k.toLowerCase() === String(s || '').toLowerCase().trim());
  function kiemChung(cau, d) {
    const kc = cau.kiemChung, gt = T.boKhoangTrang(kc.giaTri), sai = (l) => ({ hopLe: false, lyDo: l });
    switch (kc.loai) {
      case 'n_tu_2n': {
        let e;
        if (d.hai_n != null) { const h = +d.hai_n; if (!(h > 0) || h % 2) return sai('2n phải là số chẵn'); e = h / 2; }
        else { const n = +d.n; if (!(n > 0)) return sai('Thiếu n'); e = n * 2; }
        if (+gt !== e) return sai('Đáp án đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e);
      }
      case 'so_nst_loai': { const l = tenLoai(d.loai); if (!l) return sai('Loài không có trong bảng'); const e = LOAI[l].hai_n; if (+gt !== e) return sai(`2n của ${l} là ${e}`); return T.kiemLuaChon(cau, T.khopSo(e), e); }
      case 'giao_tu_gioi_tinh': {
        const e = giaoTuGT(d.kieuGen).join(','); if (!e) return sai('Thiếu kieuGen');
        if (gt.toUpperCase().split(',').sort().join(',') !== e) return sai('Giao tử đúng là ' + e);
        return T.kiemLuaChon(cau, (s) => { const ds = String(s).match(/(?<![A-Za-zÀ-ỹ])[XYZW]{1,2}(?![A-Za-zÀ-ỹ])/g) || []; return ds.length > 0 && ds.every((x) => x.length === 1) && [...new Set(ds)].sort().join(',') === e; }, e);
      }
      case 'ti_le_gioi_tinh': {
        if (String(d.bo).toUpperCase() !== 'XY' || String(d.me).toUpperCase() !== 'XX') return sai('Chỉ hỗ trợ bố XY × mẹ XX');
        if (gt.toLowerCase() !== '1trai:1gai') return sai('Tỉ lệ đúng là 1trai:1gai');
        return T.kiemLuaChon(cau, (s) => /1\s*(con)?\s*trai\s*:\s*1\s*(con)?\s*gái/i.test(s) || /1\s*:\s*1/.test(s) && /trai/i.test(s), '1 trai : 1 gái');
      }
      case 'so_nst_gioi_tinh_trong_te_bao': { const e = SO_NST_GIOI_TINH[String(d.loaiTeBao || '').toLowerCase()]; if (!e) return sai('Loại tế bào không hỗ trợ'); if (+gt !== e) return sai('Đáp án đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e); }
    }
    return sai('Loại kiểm chứng chưa hỗ trợ');
  }

  /* ---------- 4. Bộ sinh câu hỏi ---------- */
  const cau = (o) => T.taoCau(Object.assign({ chuDe: ID }, o));
  const MP = (loai) => ({ moTa: 'Xem bộ NST của ' + loai, thamSo: { loai } });
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'bo_nst': {
        const l = T.chon(Object.keys(LOAI)), h = LOAI[l].hai_n;
        if (mucDo === 3) { const n = T.chon([4, 7, 12, 20]); return cau({ kyNang, mucDo, noiDung: `Giao tử bình thường của một loài có ${n} NST. Tế bào sinh dưỡng của loài này có bao nhiêu NST?`, dung: String(2 * n), sai: [[String(n), 'NHAM_2N_N'], [String(4 * n), 'NHAM_2N_N'], [String(n + 2), 'NHAM_CHROMATID_NST']], goiY: 'Giao tử mang bộ đơn bội n.', giaiThich: `n = ${n} → 2n = ${2 * n}.`, kiemChung: { loai: 'n_tu_2n', duLieu: { n }, giaTri: String(2 * n) } }); }
        return cau({ kyNang, mucDo, noiDung: mucDo === 1 ? `Tế bào sinh dưỡng của ${l} có 2n = ${h}. Giao tử bình thường của ${l} có bao nhiêu NST?` : `Ở ${l} (2n = ${h}), tế bào sinh dưỡng có bao nhiêu cặp NST tương đồng?`, dung: String(h / 2), sai: [[String(h), 'NHAM_2N_N'], [String(h * 2), 'NHAM_2N_N'], [String(h / 2 + 1), 'NHAM_NST_THUONG_GIOI_TINH']], goiY: mucDo === 1 ? 'Giao tử mang bộ đơn bội n.' : 'Mỗi cặp gồm 2 chiếc.', giaiThich: `2n = ${h} → n = ${h / 2}.`, moPhong: MP(l), kiemChung: { loai: 'n_tu_2n', duLieu: { hai_n: h }, giaTri: String(h / 2) } });
      }
      case 'so_nst_loai': {
        const l = T.chon(Object.keys(LOAI)), h = LOAI[l].hai_n;
        const khac = T.xaoTron(Object.keys(LOAI).filter((x) => LOAI[x].hai_n !== h)).slice(0, 3).map((x) => [String(LOAI[x].hai_n), 'NGHI_SO_NST_THE_HIEN_TIEN_HOA']);
        if (mucDo === 3) return cau({ kyNang, mucDo, noiDung: 'Gà có 2n = 78, người có 2n = 46. Nhận định nào đúng?', dung: 'Số lượng NST không phản ánh mức độ tiến hoá của loài', sai: [['Gà tiến hoá hơn người vì nhiều NST hơn', 'NGHI_SO_NST_THE_HIEN_TIEN_HOA'], ['Gà có nhiều gene hơn người gấp đôi', 'NGHI_SO_NST_THE_HIEN_TIEN_HOA'], ['Loài nào ít NST thì tiến hoá hơn', 'NGHI_SO_NST_THE_HIEN_TIEN_HOA']], goiY: 'So sánh số NST và mức độ phức tạp.', giaiThich: 'Bộ NST đặc trưng cho loài nhưng không phản ánh mức độ tiến hoá.', moPhong: MP('gà') });
        return cau({ kyNang, mucDo, noiDung: `Bộ NST lưỡng bội (2n) của ${l} là bao nhiêu?`, dung: String(h), sai: khac, goiY: 'Xem kính hiển vi ảo.', giaiThich: `${l} có 2n = ${h}.`, moPhong: MP(l), kiemChung: { loai: 'so_nst_loai', duLieu: { loai: l }, giaTri: String(h) } });
      }
      case 'co_che_xac_dinh_gioi_tinh': {
        const [kg, ten] = T.chon([['XY', 'người bố (nam)'], ['XX', 'người mẹ (nữ)']]), e = giaoTuGT(kg);
        return cau({ kyNang, mucDo, noiDung: `Ở người, ${ten} có cặp NST giới tính ${kg}. Người này tạo ra những loại giao tử nào (xét NST giới tính)?`, dung: e.length === 2 ? 'X và Y' : 'Chỉ X', sai: [['X và Y', 'NGHI_ME_QUYET_DINH_GIOI_TINH'], ['Chỉ X', 'NGHI_ME_QUYET_DINH_GIOI_TINH'], ['Chỉ Y', 'NGHI_ME_QUYET_DINH_GIOI_TINH'], [kg, 'NHAM_2N_N']], goiY: 'Giao tử chỉ mang 1 chiếc của cặp.', giaiThich: kg === 'XY' ? 'Nam XY tạo 2 loại tinh trùng X và Y.' : 'Nữ XX chỉ tạo 1 loại trứng X.', kiemChung: { loai: 'giao_tu_gioi_tinh', duLieu: { kieuGen: kg }, giaTri: e.join(',') } });
      }
      case 'ti_le_trai_gai': {
        if (mucDo === 3) { const n = T.chon([1000, 2000, 500]); return cau({ kyNang, mucDo, noiDung: `Một bệnh viện ghi nhận ${n} trẻ sơ sinh. Theo lí thuyết, số bé trai khoảng bao nhiêu?`, dung: String(n / 2), sai: [[String(n), 'NGHI_ME_QUYET_DINH_GIOI_TINH'], [String(n / 4), 'NHAM_2N_N'], [String((n * 3) / 4), 'NHAM_NST_THUONG_GIOI_TINH']], goiY: 'Tỉ lệ trai : gái ≈ 1 : 1.', giaiThich: `Xấp xỉ ${n / 2} bé trai.`, moPhong: { moTa: 'Mô phỏng sinh 100 em bé', thamSo: { phan: 'gioi_tinh' } } }); }
        return cau({ kyNang, mucDo, noiDung: 'Theo cơ chế xác định giới tính ở người (bố XY × mẹ XX), tỉ lệ con trai : con gái theo lí thuyết là:', dung: '1 trai : 1 gái', sai: [['3 trai : 1 gái', 'NHAM_NST_THUONG_GIOI_TINH'], ['1 trai : 3 gái', 'NHAM_NST_THUONG_GIOI_TINH'], ['Tuỳ thuộc vào mẹ', 'NGHI_ME_QUYET_DINH_GIOI_TINH']], goiY: 'Bố tạo 2 loại tinh trùng với tỉ lệ ngang nhau.', giaiThich: 'Tinh trùng X : Y = 1 : 1 → trai : gái ≈ 1 : 1.', moPhong: { moTa: 'Mô phỏng sinh em bé', thamSo: { phan: 'gioi_tinh' } }, kiemChung: { loai: 'ti_le_gioi_tinh', duLieu: { bo: 'XY', me: 'XX' }, giaTri: '1trai:1gai' } });
      }
    }
    return null;
  }

  /* ---------- 5. Ngân hàng câu khái niệm ---------- */
  const Bq = (kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, mp) => ({ kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, moPhong: mp || MP('ruồi giấm') });
  const NH = [
    Bq('cau_truc_nst', 1, 'NST được cấu tạo chủ yếu từ:', 'DNA và protein', [['Chỉ có protein', 'NHAM_CHROMATID_NST'], ['RNA và lipid', 'NHAM_CHROMATID_NST'], ['Glucose và DNA', 'NHAM_CHROMATID_NST']], 'NST mang gene.', 'NST gồm phân tử DNA quấn quanh protein.'),
    Bq('cau_truc_nst', 1, 'Ở kì giữa, mỗi NST kép gồm:', '2 chromatid dính nhau ở tâm động', [['2 NST tương đồng', 'NHAM_CHROMATID_NST'], ['4 chromatid', 'NHAM_CHROMATID_NST'], ['1 chromatid', 'NHAM_CHROMATID_NST']], 'Xem hình NST kép.', 'NST kép = 2 chromatid giống hệt nhau dính ở tâm động.'),
    Bq('cau_truc_nst', 2, 'Vì sao NST được quan sát rõ nhất ở kì giữa?', 'Vì NST co xoắn cực đại và có hình dạng đặc trưng', [['Vì NST tháo xoắn hoàn toàn', 'NHAM_CHROMATID_NST'], ['Vì NST tách thành 2 NST đơn', 'NHAM_CHROMATID_NST'], ['Vì NST nằm ngoài nhân', 'NHAM_CHROMATID_NST']], 'Mức độ co xoắn.', 'Kì giữa NST co xoắn cực đại nên dễ quan sát hình dạng.'),
    Bq('cau_truc_nst', 3, 'Hai chromatid trong một NST kép có đặc điểm gì?', 'Giống hệt nhau vì được tạo ra khi DNA tái bản', [['Một từ bố, một từ mẹ', 'NHAM_CHROMATID_NST'], ['Khác nhau hoàn toàn', 'NHAM_CHROMATID_NST'], ['Là 2 NST thuộc 2 cặp khác nhau', 'NHAM_CHROMATID_NST']], 'Khác với cặp tương đồng.', 'Chromatid chị em là bản sao của nhau; còn cặp tương đồng mới có nguồn gốc bố/mẹ.'),
    Bq('bo_nst', 1, 'Bộ NST trong tế bào sinh dưỡng của đa số loài là:', 'Lưỡng bội (2n)', [['Đơn bội (n)', 'NHAM_2N_N'], ['Tam bội (3n)', 'NHAM_2N_N'], ['Không có NST', 'NHAM_2N_N']], 'Tồn tại thành từng cặp.', 'Tế bào sinh dưỡng mang bộ lưỡng bội 2n.'),
    Bq('bo_nst', 2, 'Cặp NST tương đồng là:', 'Hai NST giống nhau về hình dạng, kích thước, một có nguồn gốc từ bố, một từ mẹ', [['Hai chromatid của một NST kép', 'NHAM_CHROMATID_NST'], ['Hai NST X và Y', 'NHAM_NST_THUONG_GIOI_TINH'], ['Hai NST bất kì trong tế bào', 'NHAM_2N_N']], 'Nguồn gốc bố và mẹ.', 'Cặp tương đồng: giống hình dạng, kích thước, khác nguồn gốc.'),
    Bq('nst_gioi_tinh', 1, 'Ở người, cặp NST giới tính của nam là:', 'XY', [['XX', 'NGHI_ME_QUYET_DINH_GIOI_TINH'], ['YY', 'NHAM_NST_THUONG_GIOI_TINH'], ['XO', 'NHAM_NST_THUONG_GIOI_TINH']], 'Nam có NST Y.', 'Nam XY, nữ XX.', MP('người')),
    Bq('nst_gioi_tinh', 1, 'Tế bào sinh dưỡng của người có bao nhiêu cặp NST thường?', '22 cặp', [['23 cặp', 'NHAM_NST_THUONG_GIOI_TINH'], ['46 cặp', 'NHAM_2N_N'], ['44 cặp', 'NHAM_2N_N']], '23 cặp, trừ 1 cặp giới tính.', 'Người có 23 cặp NST: 22 cặp NST thường + 1 cặp NST giới tính.', MP('người')),
    Bq('nst_gioi_tinh', 2, 'Điểm khác nhau giữa NST thường và NST giới tính là:', 'NST thường giống nhau ở 2 giới; cặp NST giới tính khác nhau giữa đực và cái', [['NST giới tính có nhiều cặp hơn NST thường', 'NHAM_NST_THUONG_GIOI_TINH'], ['NST thường chỉ có ở nữ', 'NHAM_NST_THUONG_GIOI_TINH'], ['NST giới tính không mang gene', 'NHAM_NST_THUONG_GIOI_TINH']], 'XX và XY.', 'NST thường tồn tại thành cặp tương đồng ở cả 2 giới; NST giới tính khác nhau giữa 2 giới (XX/XY).', MP('người')),
    Bq('nst_gioi_tinh', 3, 'Một tinh trùng bình thường của người chứa bao nhiêu NST giới tính?', '1', [['2', 'NHAM_2N_N'], ['0', 'NHAM_NST_THUONG_GIOI_TINH'], ['23', 'NHAM_NST_THUONG_GIOI_TINH']], 'Giao tử mang n.', 'Tinh trùng có 23 NST: 22 NST thường + 1 NST giới tính (X hoặc Y).', MP('người')),
    Bq('co_che_xac_dinh_gioi_tinh', 2, 'Giới tính của con người được quyết định bởi:', 'Loại tinh trùng (X hay Y) của bố thụ tinh với trứng', [['Loại trứng của mẹ', 'NGHI_ME_QUYET_DINH_GIOI_TINH'], ['Chế độ ăn của mẹ khi mang thai', 'NGHI_ME_QUYET_DINH_GIOI_TINH'], ['Số NST thường của bố', 'NHAM_NST_THUONG_GIOI_TINH']], 'Mẹ chỉ cho 1 loại trứng X.', 'Trứng luôn X; tinh trùng X → con gái, Y → con trai.', MP('người')),
    Bq('co_che_xac_dinh_gioi_tinh', 3, 'Quan niệm "sinh con gái là do người mẹ" là:', 'Sai, vì giới tính do loại tinh trùng của bố quyết định', [['Đúng, vì mẹ quyết định giới tính', 'NGHI_ME_QUYET_DINH_GIOI_TINH'], ['Đúng, vì trứng có 2 loại', 'NGHI_ME_QUYET_DINH_GIOI_TINH'], ['Sai, vì giới tính do NST thường quyết định', 'NHAM_NST_THUONG_GIOI_TINH']], 'Ai tạo 2 loại giao tử?', 'Mẹ chỉ cho trứng X; tinh trùng của bố (X hoặc Y) quyết định giới tính.', MP('người')),
    Bq('ti_le_trai_gai', 2, 'Vì sao tỉ lệ trai : gái xấp xỉ 1 : 1?', 'Vì bố tạo 2 loại tinh trùng X và Y với tỉ lệ ngang nhau, khả năng thụ tinh như nhau', [['Vì mẹ tạo 2 loại trứng ngang nhau', 'NGHI_ME_QUYET_DINH_GIOI_TINH'], ['Vì có 22 cặp NST thường', 'NHAM_NST_THUONG_GIOI_TINH'], ['Vì con trai và con gái có cùng số NST giới tính', 'NHAM_2N_N']], 'Xem sơ đồ xác định giới tính.', 'Tinh trùng X : Y = 1 : 1 nên con trai : gái ≈ 1 : 1.', { moTa: 'Sơ đồ xác định giới tính', thamSo: { phan: 'gioi_tinh' } })
  ].map((c, i) => Object.assign(cau(c), { ma: 'm7-' + (i + 1) }));

  /* ---------- 6. Đăng ký ---------- */

  /* ---------- Thử thách trong mô phỏng ---------- */
  const THU_THACH = [
    { ma: 'm7-tt1', kyNang: 'bo_nst', mucDo: 1, de: 'Ghép đủ 4 cặp NST tương đồng của ruồi giấm trong trò chơi ghép cặp.', goiY: 'Hai NST tương đồng giống nhau về hình dạng, kích thước.', giaiThich: 'Ruồi giấm 2n = 8 gồm 4 cặp NST tương đồng.',
      batDau() { moiGhep(); },
      kiemTra() { const n = tt.ghep.filter((c) => c.xong).length / 2; return n === 4 ? { dat: true, phanHoi: 'Đủ 4 cặp.' } : { dat: false, phanHoi: `Mới ghép ${n}/4 cặp.` }; },
      giaiMau() { tt.ghep.forEach((c) => (c.xong = true)); veGhep(); } },
    { ma: 'm7-tt2', kyNang: 'so_nst_loai', mucDo: 1, de: 'Tìm loài có bộ NST 2n = 24 và xếp bộ NST của loài đó thành từng cặp.', goiY: 'Thử lần lượt các loài trong kính hiển vi ảo.', giaiThich: 'Lúa có 2n = 24, gồm 12 cặp NST.',
      batDau() { tt.loai = 'ruồi giấm'; tt.xep = false; veKinh(); },
      kiemTra() { if (LOAI[tt.loai].hai_n !== 24) return { dat: false, phanHoi: `${tt.loai} có 2n = ${LOAI[tt.loai].hai_n}.` }; return tt.xep ? { dat: true, phanHoi: 'Lúa: 12 cặp NST.' } : { dat: false, phanHoi: 'Đúng loài rồi, hãy xếp thành bộ NST.' }; },
      giaiMau() { tt.loai = 'lúa'; tt.xep = true; veKinh(); } },
    { ma: 'm7-tt3', kyNang: 'nst_gioi_tinh', mucDo: 2, de: 'Hiển thị bộ NST đã xếp cặp của một người NAM và tìm cặp NST giới tính.', goiY: 'Chọn loài "người", giới tính "Đực", rồi bấm xếp bộ NST.', giaiThich: 'Nam có 22 cặp NST thường và cặp NST giới tính XY.',
      batDau() { tt.loai = 'ruồi giấm'; tt.duc = false; tt.xep = false; veKinh(); },
      kiemTra() { return tt.loai === 'người' && tt.duc && tt.xep ? { dat: true, phanHoi: 'Cặp cuối cùng là XY.' } : { dat: false, phanHoi: 'Cần: loài người, giới đực, đã xếp bộ NST.' }; },
      giaiMau() { tt.loai = 'người'; tt.duc = true; tt.xep = true; veKinh(); } },
    { ma: 'm7-tt4', kyNang: 'ti_le_trai_gai', mucDo: 1, de: 'Mô phỏng sinh ít nhất 500 em bé và quan sát tỉ lệ trai : gái.', goiY: 'Bấm "Sinh 100 em bé" nhiều lần.', giaiThich: 'Càng nhiều em bé, tỉ lệ trai : gái càng gần 1 : 1.',
      batDau() { tt.thongKe = { trai: 0, gai: 0 }; veTK(); },
      kiemTra() { const n = tt.thongKe.trai + tt.thongKe.gai; return n >= 500 ? { dat: true, phanHoi: `${tt.thongKe.trai} trai : ${tt.thongKe.gai} gái.` } : { dat: false, phanHoi: `Mới có ${n} em bé.` }; },
      giaiMau() { tt.thongKe = { trai: 250, gai: 250 }; veTK(); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'cau_truc_nst', ten: 'Cấu trúc NST', moTa: 'DNA + protein, NST kép, chromatid, tâm động' },
      { ma: 'bo_nst', ten: 'Bộ NST 2n và n', moTa: 'Lưỡng bội, đơn bội, cặp tương đồng' },
      { ma: 'so_nst_loai', ten: 'Bộ NST các loài', moTa: 'Số NST đặc trưng của một số loài' },
      { ma: 'nst_gioi_tinh', ten: 'NST giới tính', moTa: 'Phân biệt NST thường và NST giới tính' },
      { ma: 'co_che_xac_dinh_gioi_tinh', ten: 'Xác định giới tính', moTa: 'Cơ chế XX – XY ở người' },
      { ma: 'ti_le_trai_gai', ten: 'Tỉ lệ trai : gái', moTa: 'Giải thích tỉ lệ 1 : 1' }
    ],
    maLoi: [
      { ma: 'NHAM_2N_N', ten: 'Nhầm 2n với n', giaiThich: 'Tế bào sinh dưỡng có 2n; giao tử có n = 2n/2.', moPhongGoiY: { moTa: 'Xem bộ NST ruồi giấm', thamSo: { loai: 'ruồi giấm' } } },
      { ma: 'NGHI_ME_QUYET_DINH_GIOI_TINH', ten: 'Nghĩ mẹ quyết định giới tính', giaiThich: 'Mẹ chỉ cho trứng X; tinh trùng X hay Y của bố quyết định giới tính con.', moPhongGoiY: { moTa: 'Xem cơ chế xác định giới tính', thamSo: { phan: 'gioi_tinh' } } },
      { ma: 'NHAM_NST_THUONG_GIOI_TINH', ten: 'Nhầm NST thường với NST giới tính', giaiThich: 'Người có 22 cặp NST thường và 1 cặp NST giới tính (XX hoặc XY).', moPhongGoiY: { moTa: 'Xem bộ NST người', thamSo: { loai: 'người', xep: true } } },
      { ma: 'NGHI_SO_NST_THE_HIEN_TIEN_HOA', ten: 'Nghĩ nhiều NST là tiến hoá hơn', giaiThich: 'Số NST đặc trưng cho loài, không phản ánh mức độ tiến hoá (gà 78 > người 46).', moPhongGoiY: { moTa: 'So sánh bộ NST gà và người', thamSo: { loai: 'gà' } } },
      { ma: 'NHAM_CHROMATID_NST', ten: 'Nhầm chromatid với NST', giaiThich: 'NST kép gồm 2 chromatid giống hệt nhau; cặp tương đồng là 2 NST khác nguồn gốc.', moPhongGoiY: { moTa: 'Xem cấu trúc NST kép', thamSo: { loai: 'ruồi giấm', xep: true } } }
    ],
    phamViKienThuc: 'NST gồm DNA và protein, nằm trong nhân; rõ nhất ở kì giữa, NST kép gồm 2 chromatid dính ở tâm động; bộ lưỡng bội 2n (tế bào sinh dưỡng), đơn bội n (giao tử); cặp NST tương đồng; NST thường và NST giới tính; bộ NST đặc trưng cho loài: người 46, tinh tinh 48, ruồi giấm 8, đậu Hà Lan 14, lúa 24, ngô 20, gà 78. Xác định giới tính ở người: nữ XX, nam XY; mẹ cho trứng X, bố cho tinh trùng X và Y tỉ lệ 1 : 1 → trai : gái ≈ 1 : 1. Gà: trống ZZ, mái ZW (chỉ nhận biết). moPhong.thamSo dạng {"loai":"người","xep":true} hoặc {"phan":"gioi_tinh"}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. n_tu_2n: {"hai_n":46} → "23"; hoặc {"n":4} → "8". so_nst_loai: {"loai":"ruồi giấm"} → "8" (chỉ các loài trong phạm vi). giao_tu_gioi_tinh: {"kieuGen":"XY"} → "X,Y". ti_le_gioi_tinh: {"bo":"XY","me":"XX"} → "1trai:1gai" (lựa chọn đúng viết "1 trai : 1 gái"). so_nst_gioi_tinh_trong_te_bao: {"loaiTeBao":"tinh trùng"} → "1" (tinh trùng, trứng, giao tử: 1; tế bào sinh dưỡng, hợp tử: 2).',
    loaiKiemChung: ['n_tu_2n', 'so_nst_loai', 'giao_tu_gioi_tinh', 'ti_le_gioi_tinh', 'so_nst_gioi_tinh_trong_te_bao'],
    veHoc,
    moPhongTheo(ts) {
      if (ts && ts.loai && LOAI[tenLoai(ts.loai)]) { tt.loai = tenLoai(ts.loai); tt.xep = !!ts.xep; veKinh(); }
      if (ts && ts.phan === 'gioi_tinh' && K) setTimeout(() => { const el = K.querySelector('#m7-sinh'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); T.nhay(el.closest('.the')); }, 300);
    },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_nst', ten: 'Nhà quan sát NST' },
    kiemThu() {
      return [
        { ten: 'Bộ NST: người 46, ruồi giấm 8, lúa 24', dat: LOAI['người'].hai_n === 46 && LOAI['ruồi giấm'].hai_n === 8 && LOAI['lúa'].hai_n === 24 },
        { ten: 'Giao tử của XY là X, Y', dat: giaoTuGT('XY').join(',') === 'X,Y' && giaoTuGT('XX').join(',') === 'X' },
        { ten: 'Vẽ đủ 2n NST cho mọi loài', dat: Object.keys(LOAI).every((l) => { const c = tt.loai; tt.loai = l; const n = boNST().length; tt.loai = c; return n === LOAI[l].hai_n; }) }
      ];
    }
  });
})();
