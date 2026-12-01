/* =========================================================
   CHỦ ĐỀ 4: TÁI BẢN DNA VÀ PHIÊN MÃ TẠO RNA
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'tai-ban-phien-ma';

  /* ---------- 1. Kiến thức nền ---------- */
  const BS_ADN = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const BS_ARN = { A: 'U', T: 'A', G: 'C', C: 'G' }; // mạch khuôn DNA -> mRNA
  const NGUOC = { U: 'A', A: 'T', G: 'C', C: 'G' };   // mRNA -> mạch khuôn
  const MAU = { A: '#e53935', T: '#fbc02d', G: '#43a047', C: '#1e88e5', U: '#fb8c00' };
  const sach = (s) => String(s || '').toUpperCase().replace(/[^ATGCU]/g, '');
  const boSung = (s) => s.split('').map((x) => BS_ADN[x]).join('');
  const phienMa = (khuon) => khuon.split('').map((x) => BS_ARN[x]).join('');
  const raKhuon = (m) => m.split('').map((x) => NGUOC[x]).join('');
  const ngauNhien = (n) => Array.from({ length: n }, () => T.chon(['A', 'T', 'G', 'C'])).join('');

  /* ---------- 2. Phần Học ---------- */
  const tt = { goc: 'ATGCCGTAAT', buoc: 0, hen: null, k: 3, khuon: 'duoi', mRNA: '', chay: null };
  let K = null, API = null;

  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `<style>.m4-chu{font-family:Consolas,monospace;font-weight:700}.m4-o{display:inline-flex;width:30px;height:30px;align-items:center;justify-content:center;border-radius:6px;color:#fff;font-weight:800;margin:1px}
      .m4-thu input{width:34px;text-align:center;text-transform:uppercase;padding:6px 2px;margin:1px}.m4-thu input.dung{border-color:#2e7d32;background:#e8f5e9}.m4-thu input.sai{border-color:#d32f2f;background:#ffebee}</style>
      <div class="the"><h2>1. Tái bản DNA (nhân đôi)</h2>
        <p>Tái bản DNA diễn ra trong nhân tế bào. Hai mạch DNA tách nhau ra, mỗi mạch làm <b>khuôn</b> để lắp các nucleotide tự do theo <b>nguyên tắc bổ sung</b> (A – T, G – C). Kết quả: từ 1 DNA mẹ tạo ra <b>2 DNA con giống hệt nhau và giống DNA mẹ</b>, mỗi DNA con có <b>1 mạch cũ</b> và <b>1 mạch mới</b> → <b>nguyên tắc bán bảo toàn</b>.</p></div>
      <div class="the khung-mo-phong" id="m4-tb"><h2>2. Mô phỏng tái bản</h2>
        <div class="hang-nut"><button class="nut" id="m4-tiep">Tách mạch ▶</button><button class="nut phu" id="m4-lai">Làm lại</button><button class="nut phu" id="m4-moi">DNA khác</button></div>
        <p id="m4-mo-ta" class="nhan-xet"></p>
        <svg class="mo-phong" id="m4-svg" viewBox="0 0 820 300" role="img" aria-label="Mô phỏng tái bản DNA"></svg>
        <p class="goi-y"><span style="color:#1565c0;font-weight:700">■ Mạch cũ (của DNA mẹ)</span> &nbsp; <span style="color:#ef6c00;font-weight:700">■ Mạch mới tổng hợp</span></p>
        <h3>Tái bản nhiều lần</h3>
        <div class="dieu-khien"><label>Số lần tái bản: <b id="m4-k-n">3</b></label><input type="range" id="m4-k" min="1" max="5" value="3" aria-label="Số lần tái bản"></div>
        <svg class="mo-phong" id="m4-cay" viewBox="0 0 820 230" role="img" aria-label="Sơ đồ số DNA con"></svg><p id="m4-cay-so" class="ket-qua"></p></div>
      <div class="the"><h2>3. Phiên mã tạo RNA</h2>
        <p>Phiên mã là quá trình tổng hợp <b>RNA</b> từ <b>mạch khuôn</b> của gene theo nguyên tắc bổ sung: <b>A (khuôn) – U</b>, <b>T – A</b>, <b>G – C</b>, <b>C – G</b>. mRNA có trình tự giống mạch còn lại (mạch bổ sung) nhưng thay <b>T bằng U</b>. Có 3 loại RNA: <b>mRNA</b> (truyền thông tin), <b>tRNA</b> (vận chuyển amino acid), <b>rRNA</b> (cấu tạo ribosome).</p>
        <div class="khung-mo-phong"><div class="dieu-khien"><b>Chọn mạch khuôn:</b><div class="nhom-nut nho" id="m4-chon-khuon"><button data-k="tren">Mạch trên</button><button data-k="duoi">Mạch dưới</button></div>
          <button class="nut" id="m4-pm">▶ Phiên mã</button></div>
        <svg class="mo-phong" id="m4-pm-svg" viewBox="0 0 820 230" role="img" aria-label="Mô phỏng phiên mã"></svg></div>
        <h3>Em thử phiên mã</h3><p>Mạch khuôn: <span class="m4-chu" id="m4-thu-khuon"></span>. Gõ mRNA tương ứng:</p>
        <div class="m4-thu" id="m4-thu"></div><div class="hang-nut"><button class="nut nho" id="m4-thu-kt">Kiểm tra</button><button class="nut phu nho" id="m4-thu-moi">Đề khác</button></div><p id="m4-thu-kq" role="status"></p></div>`;
    const $ = (s) => khung.querySelector(s);
    $('#m4-tiep').onclick = buocTiep;
    $('#m4-lai').onclick = () => { tt.buoc = 0; clearInterval(tt.hen); veTaiBan(); };
    $('#m4-moi').onclick = () => { tt.goc = ngauNhien(10); tt.buoc = 0; clearInterval(tt.hen); veTaiBan(); vePM(); };
    $('#m4-k').oninput = () => { tt.k = +$('#m4-k').value; veCay(); API.ghiHoatDongHoc('tai_ban_nhieu_lan', tt.k + ' lần'); };
    khung.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => { tt.khuon = b.dataset.k; tt.mRNA = ''; vePM(); }));
    $('#m4-pm').onclick = chayPM;
    $('#m4-thu-moi').onclick = taoBaiThu; $('#m4-thu-kt').onclick = kiemBaiThu;
    veTaiBan(); veCay(); vePM(); taoBaiThu();
  }

  /* --- Tái bản: các bước 0 = DNA mẹ, 1 = tách mạch, 2 = lắp nucleotide (hoạt hình), 3 = 2 DNA con --- */
  const MO_TA = ['DNA mẹ gồm 2 mạch liên kết bổ sung.', 'Hai mạch đơn tách nhau ra, mỗi mạch làm khuôn.', 'Các nucleotide tự do lắp vào theo nguyên tắc bổ sung A – T, G – C.', 'Tạo ra 2 DNA con giống hệt DNA mẹ. Mỗi DNA con có 1 mạch cũ (xanh) và 1 mạch mới (cam) → bán bảo toàn.'];
  function buocTiep() {
    if (tt.buoc >= 3) { tt.buoc = 0; veTaiBan(); return; }
    tt.buoc++;
    if (tt.buoc === 2) {
      tt.daLap = 0; clearInterval(tt.hen);
      tt.hen = setInterval(() => { tt.daLap++; veTaiBan(); if (tt.daLap >= tt.goc.length) { clearInterval(tt.hen); tt.buoc = 3; veTaiBan(); API.ghiHoatDongHoc('xem_tai_ban', tt.goc); } }, 220);
    }
    veTaiBan();
  }
  function veTaiBan() {
    const $ = (s) => K.querySelector(s), n = tt.goc.length, b = boSung(tt.goc), w = 34, x0 = 410 - (n * w) / 2;
    $('#m4-tiep').textContent = ['Tách mạch ▶', 'Lắp nucleotide ▶', 'Đang lắp…', 'Xem lại từ đầu ↺'][tt.buoc];
    $('#m4-tiep').disabled = tt.buoc === 2;
    $('#m4-mo-ta').textContent = `Bước ${tt.buoc + 1}/4: ` + MO_TA[tt.buoc];
    const o = (x, y, nu, mau, nhan) => `<rect x="${x}" y="${y}" width="${w - 4}" height="26" rx="5" fill="${MAU[nu]}" stroke="${mau}" stroke-width="3"/><text x="${x + (w - 4) / 2}" y="${y + 18}" text-anchor="middle" font-weight="800" fill="${nu === 'T' ? '#333' : '#fff'}">${nu}</text>${nhan || ''}`;
    let s = '';
    if (tt.buoc <= 1) {
      const gian = tt.buoc === 0 ? 0 : 50;
      for (let i = 0; i < n; i++) {
        s += o(x0 + i * w, 100 - gian, tt.goc[i], '#1565c0') + o(x0 + i * w, 140 + gian, b[i], '#1565c0');
        if (tt.buoc === 0) s += `<line x1="${x0 + i * w + 15}" y1="126" x2="${x0 + i * w + 15}" y2="140" stroke="#90a4ae" stroke-width="3"/>`;
      }
    } else {
      const da = tt.buoc === 3 ? n : tt.daLap || 0;
      // DNA con 1: mạch trên cũ + mạch mới bổ sung; DNA con 2: mạch dưới cũ + mạch mới bổ sung
      for (let i = 0; i < n; i++) {
        s += o(x0 + i * w, 30, tt.goc[i], '#1565c0');
        if (i < da) s += o(x0 + i * w, 66, b[i], '#ef6c00');
        s += o(x0 + i * w, 234, b[i], '#1565c0');
        if (i < da) s += o(x0 + i * w, 198, tt.goc[i], '#ef6c00');
      }
      s += `<text x="10" y="70" font-size="13" font-weight="700" fill="#37474f">DNA con 1</text><text x="10" y="240" font-size="13" font-weight="700" fill="#37474f">DNA con 2</text>`;
      if (tt.buoc === 2 && da < n) s += `<circle cx="${x0 + da * w + 15}" cy="150" r="14" fill="#ffca28"/><text x="${x0 + da * w + 15}" y="155" text-anchor="middle" font-size="11">enzyme</text>`;
    }
    $('#m4-svg').innerHTML = s;
  }
  function veCay() {
    const $ = (s) => K.querySelector(s), k = tt.k;
    $('#m4-k-n').textContent = k;
    let s = '';
    for (let lan = 0; lan <= k; lan++) {
      const so = 2 ** lan, y = 20 + lan * (190 / Math.max(k, 1)), rong = 780 / so;
      for (let j = 0; j < so; j++) {
        const x = 20 + rong * (j + 0.5), cu = lan === 0 || j === 0 || j === so - 1; // 2 mạch cũ nằm ở 2 DNA ngoài cùng
        s += `<g><line x1="${x - 9}" y1="${y}" x2="${x + 9}" y2="${y}" stroke="${lan === 0 ? '#1565c0' : cu ? '#1565c0' : '#ef6c00'}" stroke-width="4"/><line x1="${x - 9}" y1="${y + 6}" x2="${x + 9}" y2="${y + 6}" stroke="${lan === 0 ? '#1565c0' : '#ef6c00'}" stroke-width="4"/></g>`;
        if (lan < k) { const yN = 20 + (lan + 1) * (190 / Math.max(k, 1)); [2 * j, 2 * j + 1].forEach((c) => (s += `<line x1="${x}" y1="${y + 9}" x2="${20 + (780 / (so * 2)) * (c + 0.5)}" y2="${yN - 3}" stroke="#cfd8dc"/>`)); }
      }
    }
    $('#m4-cay').innerHTML = s;
    $('#m4-cay-so').innerHTML = `<span>Số DNA con: 2<sup>${k}</sup> = <b>${2 ** k}</b></span><span>Mạch cũ: <b>2</b></span><span>Mạch mới: 2 × ${2 ** k} − 2 = <b>${2 * 2 ** k - 2}</b></span><span>DNA chứa mạch cũ: <b>2</b></span>`;
  }

  /* --- Phiên mã --- */
  function machKhuon() { return tt.khuon === 'duoi' ? boSung(tt.goc) : tt.goc; }
  function vePM() {
    const $ = (s) => K.querySelector(s), n = tt.goc.length, w = 34, x0 = 410 - (n * w) / 2;
    K.querySelectorAll('[data-k]').forEach((b) => b.classList.toggle('chon', b.dataset.k === tt.khuon));
    const tren = tt.goc, duoi = boSung(tt.goc), khuon = machKhuon(), m = tt.mRNA;
    const o = (x, y, nu, vien) => `<rect x="${x}" y="${y}" width="${w - 4}" height="26" rx="5" fill="${MAU[nu]}" stroke="${vien}" stroke-width="3"/><text x="${x + (w - 4) / 2}" y="${y + 18}" text-anchor="middle" font-weight="800" fill="${nu === 'T' ? '#333' : '#fff'}">${nu}</text>`;
    let s = `<text x="10" y="40" font-size="12" fill="#37474f">${tt.khuon === 'tren' ? 'Khuôn ➜' : 'Mạch bổ sung'}</text><text x="10" y="${tt.khuon === 'duoi' ? 130 : 130}" font-size="12" fill="#37474f">${tt.khuon === 'duoi' ? 'Khuôn ➜' : 'Mạch bổ sung'}</text>`;
    const yMRNA = tt.khuon === 'duoi' ? 185 : 75, yTren = tt.khuon === 'tren' ? 30 : 20, yDuoi = tt.khuon === 'duoi' ? 125 : 155;
    for (let i = 0; i < n; i++) {
      s += o(x0 + i * w, yTren, tren[i], tt.khuon === 'tren' ? '#6a1b9a' : '#cfd8dc') + o(x0 + i * w, yDuoi, duoi[i], tt.khuon === 'duoi' ? '#6a1b9a' : '#cfd8dc');
      if (i < m.length) s += o(x0 + i * w, yMRNA, m[i], '#ef6c00');
    }
    if (m.length) s += `<text x="10" y="${yMRNA + 18}" font-size="12" font-weight="700" fill="#ef6c00">mRNA</text>`;
    if (m.length === n) s += `<text x="410" y="225" text-anchor="middle" font-size="13" fill="#37474f">mRNA: ${m} – giống mạch bổ sung (${tt.khuon === 'duoi' ? tren : duoi}) nhưng T được thay bằng U.</text>`;
    $('#m4-pm-svg').innerHTML = s;
    void khuon;
  }
  function chayPM() {
    clearInterval(tt.chay); tt.mRNA = '';
    const khuon = machKhuon(), mm = phienMa(khuon);
    tt.chay = setInterval(() => { tt.mRNA = mm.slice(0, tt.mRNA.length + 1); vePM(); if (tt.mRNA.length >= mm.length) { clearInterval(tt.chay); API.ghiHoatDongHoc('xem_phien_ma', 'khuôn ' + khuon); } }, 200);
  }
  let baiThu = '';
  function taoBaiThu() {
    baiThu = ngauNhien(8);
    K.querySelector('#m4-thu-khuon').textContent = baiThu.split('').join(' ');
    K.querySelector('#m4-thu').innerHTML = baiThu.split('').map((_, i) => `<input maxlength="1" aria-label="Vị trí ${i + 1}" data-i="${i}">`).join('');
    K.querySelector('#m4-thu-kq').textContent = '';
    K.querySelectorAll('#m4-thu input').forEach((o) => (o.oninput = () => { o.value = o.value.toUpperCase(); const nx = o.nextElementSibling; if (o.value && nx) nx.focus(); }));
  }
  function kiemBaiThu() {
    const dung = phienMa(baiThu); let ok = 0;
    K.querySelectorAll('#m4-thu input').forEach((o, i) => { const d = o.value.toUpperCase() === dung[i]; o.className = d ? 'dung' : 'sai'; if (d) ok++; });
    const el = K.querySelector('#m4-thu-kq');
    el.className = ok === baiThu.length ? 'tot' : 'loi';
    el.textContent = ok === baiThu.length ? '✓ Chính xác! mRNA = ' + dung : `✗ Đúng ${ok}/${baiThu.length}. Nhớ: khuôn A → U, T → A, G → C, C → G.`;
    if (ok === baiThu.length) API.ghiHoatDongHoc('thu_phien_ma_dung', baiThu);
  }

  /* ---------- 3. Kiểm chứng ---------- */
  const chuoiTrong = (s, chu) => (String(s).toUpperCase().match(new RegExp('[' + chu + ']{3,}', 'g')) || []).join('');
  function kiemChung(cau, d) {
    const kc = cau.kiemChung, gt = sach(kc.giaTri), sai = (l) => ({ hopLe: false, lyDo: l });
    switch (kc.loai) {
      case 'phien_ma': { const k = sach(d.machKhuon); if (k.length < 3 || /U/.test(k)) return sai('Thiếu mạch khuôn'); const e = phienMa(k); if (gt !== e) return sai('mRNA đúng là ' + e); return T.kiemLuaChon(cau, (s) => chuoiTrong(s, 'ATGCU') === e, e); }
      case 'tu_mRNA_ra_khuon': { const m = sach(d.mRNA); if (m.length < 3 || /T/.test(m)) return sai('Thiếu mRNA'); const e = raKhuon(m); if (gt !== e) return sai('Mạch khuôn đúng là ' + e); return T.kiemLuaChon(cau, (s) => chuoiTrong(s, 'ATGCU') === e, e); }
      case 'so_adn_con': case 'so_adn_ban_dau_nhieu': {
        const k = +d.soLan, so = kc.loai === 'so_adn_ban_dau_nhieu' ? +d.soADN : 1;
        if (!(k >= 1 && k <= 20) || !(so >= 1)) return sai('Thiếu dữ liệu');
        const e = d.hoi === 'mach_moi' ? so * (2 * 2 ** k - 2) : so * 2 ** k;
        if (+T.boKhoangTrang(kc.giaTri) !== e) return sai('Đáp án đúng là ' + e);
        return T.kiemLuaChon(cau, T.khopSo(e), e);
      }
    }
    return sai('Loại kiểm chứng chưa hỗ trợ');
  }

  /* ---------- 4. Bộ sinh câu hỏi ---------- */
  const cau = (o) => T.taoCau(Object.assign({ chuDe: ID }, o));
  const MP = { moTa: 'Xem mô phỏng tái bản', thamSo: { phan: 'tai_ban' } }, MPP = { moTa: 'Xem mô phỏng phiên mã', thamSo: { phan: 'phien_ma' } };
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'phien_ma_trinh_tu': {
        if (mucDo === 3) {
          const m = ngauNhien(9).replace(/T/g, 'U'), e = raKhuon(m);
          return cau({ kyNang, mucDo, noiDung: `Một phân tử mRNA có trình tự ${m}. Trình tự mạch khuôn của gene đã phiên mã ra mRNA này là:`, dung: e, sai: [[m.replace(/U/g, 'T'), 'NHAM_MACH_KHUON'], [e.replace(/T/g, 'U'), 'QUEN_THAY_U'], [boSung(e), 'NHAM_MACH_KHUON'], [m, 'BO_SUNG_SAI']], goiY: 'Mạch khuôn bổ sung với mRNA; mạch khuôn là DNA nên có T.', giaiThich: `U → A, A → T, G → C, C → G: ${e}.`, moPhong: MPP, kiemChung: { loai: 'tu_mRNA_ra_khuon', duLieu: { mRNA: m }, giaTri: e } });
        }
        const k = ngauNhien(mucDo === 1 ? 6 : 9), e = phienMa(k);
        return cau({ kyNang, mucDo, noiDung: `Mạch khuôn của một gene có trình tự ${k}. Trình tự mRNA được phiên mã là:`, dung: e, sai: [[boSung(k), 'QUEN_THAY_U'], [k, 'NHAM_MACH_KHUON'], [k.replace(/T/g, 'U'), 'NHAM_MACH_KHUON'], [e.split('').reverse().join(''), 'BO_SUNG_SAI']], goiY: 'Khuôn A → U, T → A, G → C, C → G.', giaiThich: `Ghép bổ sung, dùng U thay T: ${e}.`, moPhong: MPP, kiemChung: { loai: 'phien_ma', duLieu: { machKhuon: k }, giaTri: e } });
      }
      case 'mach_ma_va_mRNA': {
        const tren = ngauNhien(mucDo === 1 ? 6 : 9), duoi = boSung(tren), e = tren.replace(/T/g, 'U');
        return cau({ kyNang, mucDo, noiDung: `Một gene có mạch 1: ${tren} và mạch 2: ${duoi}. Nếu mạch 2 là mạch khuôn thì mRNA có trình tự:`, dung: e, sai: [[tren, 'QUEN_THAY_U'], [duoi.replace(/T/g, 'U'), 'NHAM_MACH_KHUON'], [duoi, 'NHAM_MACH_KHUON']], goiY: 'mRNA giống mạch không làm khuôn, chỉ đổi T thành U.', giaiThich: `mRNA = mạch 1 với T thay bằng U: ${e}.`, moPhong: MPP, kiemChung: { loai: 'phien_ma', duLieu: { machKhuon: duoi }, giaTri: e } });
      }
      case 'so_adn_con': {
        if (mucDo === 1) { const k = T.ngauNhien(1, 4), e = 2 ** k; return cau({ kyNang, mucDo, noiDung: `Một phân tử DNA tái bản ${k} lần liên tiếp tạo ra bao nhiêu phân tử DNA con?`, dung: String(e), sai: [[String(2 * k), 'NHAN_THAY_LUY_THUA'], [String(k), 'NHAN_THAY_LUY_THUA'], [String(e * 2), 'NHAN_THAY_LUY_THUA'], [String(e - 1), 'NHAM_BAN_BAO_TOAN']].filter(([x]) => +x !== e), goiY: 'Mỗi lần tái bản, số DNA tăng gấp đôi.', giaiThich: `Số DNA con = 2^${k} = ${e}.`, moPhong: MP, kiemChung: { loai: 'so_adn_con', duLieu: { soLan: k }, giaTri: String(e) } }); }
        if (mucDo === 2) { const k = T.ngauNhien(2, 5), e = 2 * 2 ** k - 2; return cau({ kyNang, mucDo, noiDung: `Một phân tử DNA tái bản ${k} lần. Tổng số mạch đơn mới được tổng hợp trong các DNA con là:`, dung: String(e), sai: [[String(2 * 2 ** k), 'NHAM_BAN_BAO_TOAN'], [String(2 ** k), 'NHAM_BAN_BAO_TOAN'], [String(2 ** k - 2), 'NHAN_THAY_LUY_THUA'], [String(4 * k), 'NHAN_THAY_LUY_THUA']].filter(([x]) => +x !== e), goiY: 'Tổng số mạch = 2 × số DNA con; trong đó 2 mạch là của DNA mẹ.', giaiThich: `2 × 2^${k} − 2 = ${e} mạch mới.`, moPhong: MP, kiemChung: { loai: 'so_adn_con', duLieu: { soLan: k, hoi: 'mach_moi' }, giaTri: String(e) } }); }
        const so = T.ngauNhien(2, 5), k = T.ngauNhien(2, 4), e = so * 2 ** k;
        return cau({ kyNang, mucDo, noiDung: `Có ${so} phân tử DNA cùng tái bản ${k} lần. Số phân tử DNA con tạo ra là:`, dung: String(e), sai: [[String(2 ** k), 'NHAN_THAY_LUY_THUA'], [String(so * 2 * k), 'NHAN_THAY_LUY_THUA'], [String(2 ** (so + k)), 'NHAN_THAY_LUY_THUA'], [String(so + 2 ** k), 'NHAN_THAY_LUY_THUA']].filter(([x]) => +x !== e), goiY: 'Mỗi DNA tạo 2^k DNA con.', giaiThich: `${so} × 2^${k} = ${e}.`, moPhong: MP, kiemChung: { loai: 'so_adn_ban_dau_nhieu', duLieu: { soADN: so, soLan: k }, giaTri: String(e) } });
      }
    }
    return null;
  }

  /* ---------- 5. Ngân hàng câu khái niệm ---------- */
  const B = (kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, mp) => ({ kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, moPhong: mp });
  const NH = [
    B('nguyen_tac_tai_ban', 1, 'Tái bản DNA diễn ra chủ yếu ở đâu trong tế bào nhân thực?', 'Trong nhân tế bào', [['Ở ribosome', 'NHAM_LOAI_ARN'], ['Ở màng tế bào', 'NHAM_BAN_BAO_TOAN'], ['Trong không bào', 'NHAM_BAN_BAO_TOAN']], 'DNA nằm chủ yếu ở đâu?', 'DNA nằm trong nhân nên tái bản diễn ra trong nhân.', MP),
    B('nguyen_tac_tai_ban', 1, 'Trong tái bản DNA, nucleotide tự do loại A của môi trường liên kết với nucleotide nào trên mạch khuôn?', 'T', [['A', 'BO_SUNG_SAI'], ['G', 'BO_SUNG_SAI'], ['U', 'QUEN_THAY_U']], 'Nguyên tắc bổ sung trong DNA.', 'A liên kết với T, G liên kết với C.', MP),
    B('nguyen_tac_tai_ban', 2, 'Tái bản DNA diễn ra theo những nguyên tắc nào?', 'Nguyên tắc bổ sung và nguyên tắc bán bảo toàn', [['Chỉ nguyên tắc bổ sung', 'NHAM_BAN_BAO_TOAN'], ['Nguyên tắc bổ sung, U thay T', 'QUEN_THAY_U'], ['Nguyên tắc bảo toàn hoàn toàn', 'NHAM_BAN_BAO_TOAN']], 'Có 2 nguyên tắc.', 'Tái bản theo nguyên tắc bổ sung (A – T, G – C) và bán bảo toàn (giữ lại 1 mạch cũ).', MP),
    B('nguyen_tac_tai_ban', 3, 'Nhờ đâu hai DNA con tạo ra sau tái bản giống hệt DNA mẹ?', 'Nhờ mỗi mạch cũ làm khuôn và nucleotide được lắp theo nguyên tắc bổ sung', [['Nhờ DNA mẹ được giữ nguyên trong 1 DNA con', 'NHAM_BAN_BAO_TOAN'], ['Nhờ RNA làm khuôn', 'NHAM_MACH_KHUON'], ['Nhờ protein sao chép trình tự', 'NHAM_LOAI_ARN']], 'Khuôn + bổ sung.', 'Mạch khuôn và nguyên tắc bổ sung đảm bảo trình tự mạch mới đúng như mạch cũ đã tách ra.', MP),
    B('ban_bao_toan', 1, 'Nguyên tắc bán bảo toàn trong tái bản DNA nghĩa là:', 'Mỗi DNA con có 1 mạch của DNA mẹ và 1 mạch mới tổng hợp', [['Một DNA con hoàn toàn cũ, một DNA con hoàn toàn mới', 'NHAM_BAN_BAO_TOAN'], ['Hai DNA con đều hoàn toàn mới', 'NHAM_BAN_BAO_TOAN'], ['DNA con chỉ có một mạch', 'NHAM_BAN_BAO_TOAN']], '"Bán" là một nửa.', 'Mỗi DNA con giữ lại một nửa (1 mạch) của DNA mẹ.', MP),
    B('ban_bao_toan', 2, 'Một DNA có cả hai mạch được đánh dấu phóng xạ, tái bản 1 lần trong môi trường không phóng xạ. Kết quả là:', 'Cả 2 DNA con đều có 1 mạch phóng xạ', [['1 DNA con phóng xạ cả 2 mạch, 1 DNA con không phóng xạ', 'NHAM_BAN_BAO_TOAN'], ['Không DNA con nào phóng xạ', 'NHAM_BAN_BAO_TOAN'], ['Cả 2 DNA con phóng xạ cả 2 mạch', 'NHAM_BAN_BAO_TOAN']], 'Mỗi DNA con giữ 1 mạch cũ.', 'Theo bán bảo toàn, mỗi DNA con nhận 1 mạch cũ (phóng xạ).', MP),
    B('ban_bao_toan', 3, 'Một DNA chứa N¹⁵ ở cả 2 mạch tái bản 3 lần trong môi trường chỉ có N¹⁴. Số DNA con còn chứa N¹⁵ là:', '2', [['8', 'NHAM_BAN_BAO_TOAN'], ['1', 'NHAM_BAN_BAO_TOAN'], ['6', 'NHAN_THAY_LUY_THUA']], 'Chỉ có 2 mạch cũ, mỗi mạch nằm ở 1 DNA con.', 'Hai mạch N¹⁵ ban đầu nằm ở 2 DNA con khác nhau, dù tái bản bao nhiêu lần.', MP),
    B('ban_bao_toan', 3, 'Sau nhiều lần tái bản, vì sao số DNA con chứa mạch cũ của DNA mẹ luôn là 2?', 'Vì DNA mẹ chỉ có 2 mạch, mỗi mạch luôn được giữ nguyên trong 1 DNA con', [['Vì mạch cũ bị phân huỷ sau lần đầu', 'NHAM_BAN_BAO_TOAN'], ['Vì chỉ 2 DNA con được tái bản tiếp', 'NHAN_THAY_LUY_THUA'], ['Vì mạch cũ chuyển thành RNA', 'NHAM_LOAI_ARN']], 'Đếm mạch cũ.', 'Mạch cũ không bị phá, chỉ làm khuôn; 2 mạch → 2 DNA con.', MP),
    B('phien_ma_trinh_tu', 1, 'Phiên mã là quá trình:', 'Tổng hợp RNA từ mạch khuôn của gene', [['Tổng hợp DNA từ DNA', 'NHAM_BAN_BAO_TOAN'], ['Tổng hợp protein từ mRNA', 'NHAM_LOAI_ARN'], ['Nhân đôi nhiễm sắc thể', 'NHAM_BAN_BAO_TOAN']], 'Phiên mã tạo ra RNA.', 'Phiên mã: DNA (mạch khuôn) → RNA.', MPP),
    B('mach_ma_va_mRNA', 1, 'Trong phiên mã, nucleotide A trên mạch khuôn liên kết với nucleotide nào của môi trường?', 'U', [['T', 'QUEN_THAY_U'], ['A', 'BO_SUNG_SAI'], ['G', 'BO_SUNG_SAI']], 'RNA không có T.', 'A (khuôn) – U (RNA).', MPP),
    B('mach_ma_va_mRNA', 2, 'So với mạch bổ sung của gene (mạch không làm khuôn), mRNA:', 'Có trình tự giống, chỉ khác T được thay bằng U', [['Có trình tự bổ sung hoàn toàn', 'NHAM_MACH_KHUON'], ['Giống hệt, kể cả có T', 'QUEN_THAY_U'], ['Không liên quan', 'NHAM_MACH_KHUON']], 'mRNA và mạch bổ sung cùng bổ sung với mạch khuôn.', 'Cả hai đều bổ sung với mạch khuôn nên giống nhau, chỉ T ↔ U.', MPP),
    B('cac_loai_arn', 1, 'Loại RNA nào mang thông tin quy định cấu trúc protein từ nhân ra tế bào chất?', 'mRNA', [['tRNA', 'NHAM_LOAI_ARN'], ['rRNA', 'NHAM_LOAI_ARN'], ['DNA', 'NHAM_MACH_KHUON']], '"m" là messenger – người đưa tin.', 'mRNA (RNA thông tin) truyền đạt thông tin di truyền.', MPP),
    B('cac_loai_arn', 1, 'tRNA có chức năng:', 'Vận chuyển amino acid tới ribosome', [['Cấu tạo nên ribosome', 'NHAM_LOAI_ARN'], ['Truyền thông tin từ gene', 'NHAM_LOAI_ARN'], ['Làm khuôn tái bản DNA', 'NHAM_MACH_KHUON']], '"t" là transfer – vận chuyển.', 'tRNA vận chuyển amino acid tới ribosome để dịch mã.', MPP),
    B('cac_loai_arn', 2, 'rRNA là thành phần cấu tạo nên:', 'Ribosome', [['Nhân tế bào', 'NHAM_LOAI_ARN'], ['Nhiễm sắc thể', 'NHAM_LOAI_ARN'], ['Màng tế bào', 'NHAM_LOAI_ARN']], '"r" là ribosomal.', 'rRNA cùng protein cấu tạo nên ribosome – nơi tổng hợp protein.', MPP),
    B('cac_loai_arn', 3, 'Nếu một tế bào không tạo được tRNA, quá trình nào bị ảnh hưởng trực tiếp?', 'Tổng hợp protein (dịch mã) vì không có phân tử vận chuyển amino acid', [['Tái bản DNA', 'NHAM_LOAI_ARN'], ['Phiên mã tạo mRNA', 'NHAM_LOAI_ARN'], ['Không quá trình nào', 'NHAM_LOAI_ARN']], 'tRNA làm việc ở đâu?', 'tRNA mang amino acid đến ribosome; thiếu tRNA thì dịch mã ngừng.', MPP),
    B('cac_loai_arn', 3, 'Điểm khác nhau cơ bản giữa tái bản DNA và phiên mã là:', 'Tái bản tạo DNA dùng cả 2 mạch làm khuôn; phiên mã tạo RNA chỉ dùng 1 mạch khuôn của gene', [['Tái bản dùng U, phiên mã dùng T', 'QUEN_THAY_U'], ['Phiên mã tạo ra 2 phân tử giống hệt', 'NHAM_BAN_BAO_TOAN'], ['Cả hai đều tạo ra protein', 'NHAM_LOAI_ARN']], 'So sánh khuôn và sản phẩm.', 'Tái bản: 2 mạch khuôn → DNA; phiên mã: 1 mạch khuôn → RNA (có U).', MPP)
  ].map((c, i) => Object.assign(cau(c), { ma: 'm4-' + (i + 1) }));

  /* ---------- 6. Đăng ký ---------- */

  /* ---------- Thử thách trong mô phỏng ---------- */
  const THU_THACH = [
    { ma: 'm4-tt1', kyNang: 'so_adn_con', mucDo: 1, de: 'Chỉnh số lần tái bản để từ 1 DNA tạo ra đúng 16 phân tử DNA con.', goiY: 'Số DNA con = 2^k.', giaiThich: '2^4 = 16 → tái bản 4 lần.',
      batDau() { tt.k = 1; const o = K.querySelector('#m4-k'); if (o) o.value = 1; veCay(); },
      kiemTra() { return 2 ** tt.k === 16 ? { dat: true, phanHoi: 'Tái bản 4 lần → 16 DNA con.' } : { dat: false, phanHoi: `Tái bản ${tt.k} lần chỉ tạo ${2 ** tt.k} DNA con.` }; },
      giaiMau() { tt.k = 4; veCay(); } },
    { ma: 'm4-tt2', kyNang: 'ban_bao_toan', mucDo: 2, de: 'Chạy mô phỏng tái bản đến khi tạo xong 2 DNA con, rồi quan sát mạch cũ – mạch mới.', goiY: 'Bấm "Tách mạch" rồi "Lắp nucleotide".', giaiThich: 'Mỗi DNA con gồm 1 mạch cũ (xanh) và 1 mạch mới (cam) – bán bảo toàn.',
      batDau() { clearInterval(tt.hen); tt.buoc = 0; veTaiBan(); },
      kiemTra() { return tt.buoc === 3 ? { dat: true, phanHoi: 'Đã tạo xong 2 DNA con.' } : { dat: false, phanHoi: 'Quá trình tái bản chưa hoàn tất.' }; },
      giaiMau() { clearInterval(tt.hen); tt.buoc = 3; veTaiBan(); } },
    { ma: 'm4-tt3', kyNang: 'phien_ma_trinh_tu', mucDo: 1, de: 'Chọn MẠCH DƯỚI làm mạch khuôn và phiên mã hết gene.', goiY: 'Chọn "Mạch dưới" rồi bấm "Phiên mã".', giaiThich: 'mRNA bổ sung với mạch khuôn, giống mạch trên nhưng T thay bằng U.',
      batDau() { clearInterval(tt.chay); tt.khuon = 'tren'; tt.mRNA = ''; vePM(); },
      kiemTra() { if (tt.khuon !== 'duoi') return { dat: false, phanHoi: 'Mạch khuôn chưa phải mạch dưới.' }; return tt.mRNA.length === tt.goc.length ? { dat: true, phanHoi: 'mRNA = ' + tt.mRNA } : { dat: false, phanHoi: 'Chưa phiên mã xong.' }; },
      giaiMau() { clearInterval(tt.chay); tt.khuon = 'duoi'; tt.mRNA = phienMa(boSung(tt.goc)); vePM(); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'nguyen_tac_tai_ban', ten: 'Nguyên tắc tái bản', moTa: 'Diễn biến, nguyên tắc bổ sung khi tái bản' },
      { ma: 'ban_bao_toan', ten: 'Bán bảo toàn', moTa: 'Mỗi DNA con có 1 mạch cũ, 1 mạch mới' },
      { ma: 'so_adn_con', ten: 'Số DNA con', moTa: 'Tái bản k lần → 2^k DNA con; số mạch mới' },
      { ma: 'phien_ma_trinh_tu', ten: 'Viết trình tự mRNA', moTa: 'Từ mạch khuôn viết mRNA và ngược lại' },
      { ma: 'mach_ma_va_mRNA', ten: 'mRNA và mạch bổ sung', moTa: 'mRNA giống mạch bổ sung, T thay bằng U' },
      { ma: 'cac_loai_arn', ten: 'Các loại RNA', moTa: 'mRNA, tRNA, rRNA và chức năng' }
    ],
    maLoi: [
      { ma: 'QUEN_THAY_U', ten: 'Quên thay T bằng U', giaiThich: 'RNA không có T: khi phiên mã, A của mạch khuôn ghép với U.', moPhongGoiY: { moTa: 'Xem phiên mã', thamSo: { phan: 'phien_ma' } } },
      { ma: 'NHAM_MACH_KHUON', ten: 'Nhầm mạch khuôn', giaiThich: 'mRNA bổ sung với mạch khuôn, giống mạch còn lại (đổi T thành U).', moPhongGoiY: { moTa: 'Đổi mạch khuôn và quan sát', thamSo: { phan: 'phien_ma' } } },
      { ma: 'NHAN_THAY_LUY_THUA', ten: 'Nhân thay vì luỹ thừa', giaiThich: 'Tái bản k lần → 2^k DNA con (2 × 2 × … × 2), không phải 2 × k.', moPhongGoiY: { moTa: 'Xem sơ đồ tái bản nhiều lần', thamSo: { phan: 'tai_ban', k: 4 } } },
      { ma: 'NHAM_BAN_BAO_TOAN', ten: 'Hiểu sai bán bảo toàn', giaiThich: 'Mỗi DNA con có 1 mạch cũ và 1 mạch mới, không có DNA con nào hoàn toàn cũ.', moPhongGoiY: { moTa: 'Xem 2 DNA con', thamSo: { phan: 'tai_ban' } } },
      { ma: 'NHAM_LOAI_ARN', ten: 'Nhầm chức năng các loại RNA', giaiThich: 'mRNA mang thông tin, tRNA vận chuyển amino acid, rRNA cấu tạo ribosome.', moPhongGoiY: { moTa: 'Xem phần phiên mã', thamSo: { phan: 'phien_ma' } } },
      { ma: 'BO_SUNG_SAI', ten: 'Ghép bổ sung sai', giaiThich: 'DNA: A – T, G – C. Phiên mã: A – U, T – A, G – C, C – G.', moPhongGoiY: { moTa: 'Xem tái bản', thamSo: { phan: 'tai_ban' } } }
    ],
    phamViKienThuc: 'Tái bản (nhân đôi) DNA trong nhân theo nguyên tắc bổ sung (A – T, G – C) và bán bảo toàn; 1 DNA tái bản k lần → 2^k DNA con, số mạch mới = 2·2^k − 2, chỉ 2 DNA con chứa mạch cũ. Phiên mã: tổng hợp RNA từ mạch khuôn của gene theo nguyên tắc bổ sung A – U, T – A, G – C, C – G; mRNA giống mạch bổ sung nhưng U thay T. 3 loại RNA: mRNA, tRNA, rRNA. Không đi sâu vào enzyme. moPhong.thamSo: {"phan":"tai_ban"} hoặc {"phan":"phien_ma"} (có thể thêm "k": số lần tái bản 1–5).',
    quyUocKiemChung: 'duLieu là chuỗi JSON. phien_ma: {"machKhuon":"TACGGA"} → "AUGCCU". tu_mRNA_ra_khuon: {"mRNA":"AUGCCU"} → "TACGGA". so_adn_con: {"soLan":3} → "8"; {"soLan":3,"hoi":"mach_moi"} → "14". so_adn_ban_dau_nhieu: {"soADN":2,"soLan":3} → "16".',
    loaiKiemChung: ['phien_ma', 'tu_mRNA_ra_khuon', 'so_adn_con', 'so_adn_ban_dau_nhieu'],
    veHoc,
    moPhongTheo(ts) {
      if (ts && ts.k && K) { tt.k = Math.max(1, Math.min(5, +ts.k)); K.querySelector('#m4-k').value = tt.k; veCay(); }
      if (ts && ts.phan === 'phien_ma' && K) setTimeout(() => { const el = K.querySelector('#m4-pm-svg'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); T.nhay(el.parentElement); chayPM(); }, 300);
    },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_tai_ban', ten: 'Máy photocopy DNA' },
    kiemThu() {
      return [
        { ten: 'Phiên mã TACGGA → AUGCCU', dat: phienMa('TACGGA') === 'AUGCCU' && raKhuon('AUGCCU') === 'TACGGA' },
        { ten: 'Kiểm chứng: số mạch mới sau 3 lần = 14', dat: PTN.kiemTraCauHoi(taoCauHoi('so_adn_con', 2), PTN.cacChuDe[ID]).hopLe },
        { ten: 'Kiểm chứng: mRNA có T bị loại', dat: !PTN.kiemTraCauHoi(cau({ kyNang: 'phien_ma_trinh_tu', mucDo: 1, noiDung: 'Khuôn TAC phiên mã thành:', dung: 'ATG', sai: [['AUG', 'QUEN_THAY_U'], ['TAC', 'NHAM_MACH_KHUON'], ['UAC', 'BO_SUNG_SAI']], goiY: 'x', giaiThich: 'x', kiemChung: { loai: 'phien_ma', duLieu: { machKhuon: 'TAC' }, giaTri: 'ATG' } }), PTN.cacChuDe[ID]).hopLe }
      ];
    }
  });
})();
