/* =========================================================
   CHỦ ĐỀ 3: NUCLEIC ACID, DNA VÀ GENE
   Xưởng lắp DNA theo nguyên tắc bổ sung, xoắn kép, đếm nucleotide
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'cau-truc-adn';

  /* ---------- 1. Kiến thức nền ---------- */
  const BO_SUNG = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const MAU = { A: '#e53935', T: '#fbc02d', G: '#43a047', C: '#1e88e5', U: '#fb8c00' };
  const machBoSung = (s) => s.split('').map((x) => BO_SUNG[x]).join('');
  const sachTrinhTu = (s) => String(s || '').toUpperCase().replace(/[^ATGCU]/g, '');
  const dem = (s) => { const d = { A: 0, T: 0, G: 0, C: 0 }; s.split('').forEach((x) => d[x]++); return d; };
  const lamTron = (x) => Math.round(x * 100) / 100;
  const chieuDai = (N) => lamTron((N / 2) * 0.34); // nm
  const ngauNhienMach = (n) => Array.from({ length: n }, () => T.chon(['A', 'T', 'G', 'C'])).join('');

  /* ---------- 2. Phần Học ---------- */
  const tt = { tren: 'ATGCGTACCA', duoi: [], chon: 0, xoan: false, goc: 0, quay: null };
  let K = null, API = null;

  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `<style>
      .m3-xuong{display:flex;flex-direction:column;gap:6px;overflow-x:auto;padding:8px 0}.m3-hang{display:flex;gap:4px}
      .m3-nu{width:40px;height:40px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:800;color:#fff;font-size:1.1rem;flex:none;border:2px solid transparent}
      .m3-trong{background:#eceff1;color:#90a4ae;cursor:pointer;border:2px dashed #b0bec5}.m3-trong.chon{border-color:#1565c0;background:#e3f2fd}
      .m3-lk{width:40px;height:14px;flex:none;display:flex;justify-content:center}.m3-lk span{width:3px;background:#90a4ae;height:100%}
      .m3-rung{animation:m3r .35s}@keyframes m3r{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
      .m3-bang-so{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.m3-bang-so div{background:#f5f5f5;border-radius:10px;padding:8px;text-align:center}.m3-bang-so b{display:block;font-size:1.3rem}
      .m3-ss button{display:block;width:100%;text-align:left;margin:4px 0}.m3-ss td{vertical-align:top}</style>
      <div class="the"><h2>1. DNA – phân tử mang thông tin di truyền</h2>
        <p>DNA được cấu tạo từ 4 loại nucleotide: <b style="color:${MAU.A}">A</b> (adenine), <b style="color:#c49000">T</b> (thymine), <b style="color:${MAU.G}">G</b> (guanine), <b style="color:${MAU.C}">C</b> (cytosine). Hai mạch xoắn kép liên kết theo <b>nguyên tắc bổ sung</b>: <b>A – T</b>, <b>G – C</b>.</p>
        <p>Mỗi chu kì xoắn gồm <b>10 cặp nucleotide</b>, dài <b>3,4 nm</b> (mỗi cặp 0,34 nm). <b>Gene</b> là một đoạn DNA mang thông tin quy định một sản phẩm (RNA hoặc protein).</p></div>
      <div class="the khung-mo-phong"><h2>2. Xưởng lắp DNA</h2>
        <p class="goi-y">Bấm một ô trống ở mạch dưới, rồi chọn nucleotide phù hợp (hoặc gõ phím A, T, G, C).</p>
        <div class="m3-xuong" id="m3-xuong"></div>
        <div class="hang-nut" id="m3-nut-nu">${'ATGC'.split('').map((x) => `<button class="nut nho" style="background:${MAU[x]};border-color:${MAU[x]};min-width:48px" data-nu="${x}">${x}</button>`).join('')}</div>
        <p id="m3-tb" class="goi-y" role="status"></p>
        <div class="dieu-khien"><button class="nut phu nho" id="m3-tu-ghep">Tự ghép hết</button><button class="nut phu nho" id="m3-moi">Mạch mới</button>
          <label>Hoặc nhập mạch trên: <input id="m3-nhap" maxlength="40" placeholder="VD: ATGCCATG" style="width:200px"></label><button class="nut nho" id="m3-dung">Dùng mạch này</button></div>
        <h3>Xoắn kép</h3>
        <div class="dieu-khien"><button class="nut nho" id="m3-xoan">Xoắn lại</button><button class="nut phu nho" id="m3-quay">▶ Xoay</button><label>Góc nhìn <input type="range" id="m3-goc" min="0" max="360" value="0"></label></div>
        <svg class="mo-phong" id="m3-svg" viewBox="0 0 800 240" role="img" aria-label="Mô hình chuỗi xoắn kép DNA"></svg>
        <h3>Bảng đếm tự động</h3><div class="m3-bang-so" id="m3-so"></div><p class="goi-y" id="m3-cong-thuc"></p></div>
      <div class="the"><h2>3. So sánh DNA và RNA</h2><p class="goi-y">Bấm vào từng tiêu chí:</p>
        <div class="m3-ss hai-cot-deu"><div>${[['Số mạch', 'DNA: 2 mạch xoắn kép.', 'RNA: thường 1 mạch.'], ['Loại base', 'DNA: A, T, G, C.', 'RNA: A, U, G, C (U thay cho T).'], ['Loại đường', 'DNA: deoxyribose.', 'RNA: ribose.'], ['Chức năng', 'DNA: lưu giữ và truyền đạt thông tin di truyền.', 'RNA: truyền đạt thông tin (mRNA), vận chuyển amino acid (tRNA), cấu tạo ribosome (rRNA).'], ['Kích thước', 'DNA: rất dài, gồm hàng triệu nucleotide.', 'RNA: ngắn hơn nhiều.']].map((x, i) => `<button class="nut phu nho" data-ss="${i}">${x[0]}</button>`).join('')}</div>
        <div id="m3-ss" class="giai-thich">Chọn một tiêu chí.</div></div></div>`;
    const SS = [['DNA: 2 mạch xoắn kép.', 'RNA: thường 1 mạch.'], ['DNA: A, T, G, C.', 'RNA: A, U, G, C (U thay cho T).'], ['DNA: đường deoxyribose.', 'RNA: đường ribose.'], ['DNA: lưu giữ và truyền đạt thông tin di truyền.', 'RNA: truyền đạt thông tin (mRNA), vận chuyển amino acid (tRNA), cấu tạo ribosome (rRNA).'], ['DNA: rất dài, gồm hàng triệu nucleotide.', 'RNA: ngắn hơn nhiều.']];
    khung.querySelectorAll('[data-ss]').forEach((b) => (b.onclick = () => { khung.querySelector('#m3-ss').innerHTML = `<b>${b.textContent}</b><br>${SS[b.dataset.ss].join('<br>')}`; }));
    const $ = (s) => khung.querySelector(s);
    khung.querySelectorAll('[data-nu]').forEach((b) => (b.onclick = () => dien(b.dataset.nu)));
    $('#m3-tu-ghep').onclick = () => { tt.duoi = machBoSung(tt.tren).split(''); ve(); thongBao('Đã ghép xong theo nguyên tắc bổ sung.'); };
    $('#m3-moi').onclick = () => datMach(ngauNhienMach(T.ngauNhien(8, 14)));
    $('#m3-dung').onclick = () => { const s = sachTrinhTu($('#m3-nhap').value).replace(/U/g, ''); if (s.length < 2) return thongBao('Hãy nhập ít nhất 2 nucleotide A, T, G, C.'); datMach(s); API.ghiHoatDongHoc('nhap_mach', s); };
    $('#m3-xoan').onclick = () => { tt.xoan = !tt.xoan; $('#m3-xoan').textContent = tt.xoan ? 'Duỗi thẳng' : 'Xoắn lại'; veXoan(); };
    $('#m3-goc').oninput = () => { tt.goc = +$('#m3-goc').value; veXoan(); };
    $('#m3-quay').onclick = () => {
      if (tt.quay) { cancelAnimationFrame(tt.quay); tt.quay = null; $('#m3-quay').textContent = '▶ Xoay'; return; }
      tt.xoan = true; $('#m3-xoan').textContent = 'Duỗi thẳng'; $('#m3-quay').textContent = '⏸ Dừng';
      const b = () => { tt.goc = (tt.goc + 2) % 360; $('#m3-goc').value = tt.goc; veXoan(); if (K.isConnected) tt.quay = requestAnimationFrame(b); else tt.quay = null; };
      b();
    };
    khung.tabIndex = -1;
    khung.addEventListener('keydown', (e) => { const k = e.key.toUpperCase(); if ('ATGC'.includes(k) && k.length === 1 && e.target.tagName !== 'INPUT') dien(k); });
    datMach(tt.tren);
  }

  function thongBao(s, loi) { const el = K.querySelector('#m3-tb'); el.textContent = s; el.className = loi ? 'loi' : 'goi-y'; }

  function datMach(s) { tt.tren = s; tt.duoi = new Array(s.length).fill(null); tt.chon = 0; ve(); }

  function dien(nu) {
    const i = tt.chon; if (i == null || i >= tt.tren.length) return;
    const dung = BO_SUNG[tt.tren[i]];
    if (nu !== dung) {
      thongBao(`${tt.tren[i]} chỉ liên kết với ${dung} – không ghép được với ${nu}.`, true);
      const o = K.querySelector(`[data-o="${i}"]`); if (o) { o.classList.remove('m3-rung'); void o.offsetWidth; o.classList.add('m3-rung'); }
      return;
    }
    tt.duoi[i] = nu; thongBao(`Đúng! ${tt.tren[i]} – ${nu}.`);
    const tiep = tt.duoi.findIndex((x) => !x); tt.chon = tiep < 0 ? null : tiep;
    if (tiep < 0) { thongBao('Hoàn thành! Em đã lắp xong một đoạn DNA mạch kép.'); API.ghiHoatDongHoc('lap_xong_adn', tt.tren); }
    ve();
  }

  function ve() {
    const $ = (s) => K.querySelector(s);
    const o = (x) => `<div class="m3-nu" style="background:${MAU[x]};${x === 'T' ? 'color:#333' : ''}">${x}</div>`;
    $('#m3-xuong').innerHTML = `<div class="m3-hang"><b style="width:70px;flex:none">Mạch 1</b>${tt.tren.split('').map(o).join('')}</div>
      <div class="m3-hang"><span style="width:70px;flex:none"></span>${tt.tren.split('').map((x, i) => `<div class="m3-lk">${tt.duoi[i] ? `<span></span><span style="margin-left:4px"></span>${'GC'.includes(x) ? '<span style="margin-left:4px"></span>' : ''}` : ''}</div>`).join('')}</div>
      <div class="m3-hang"><b style="width:70px;flex:none">Mạch 2</b>${tt.tren.split('').map((x, i) => (tt.duoi[i] ? o(tt.duoi[i]) : `<div class="m3-nu m3-trong ${tt.chon === i ? 'chon' : ''}" data-o="${i}" role="button" tabindex="0" aria-label="Vị trí ${i + 1}, cần nucleotide bổ sung với ${x}">?</div>`)).join('')}</div>`;
    K.querySelectorAll('[data-o]').forEach((el) => (el.onclick = () => { tt.chon = +el.dataset.o; ve(); }));
    // Bảng đếm (tính trên đoạn DNA mạch kép = mạch 1 + mạch bổ sung)
    const kep = tt.tren + machBoSung(tt.tren), d = dem(kep), N = kep.length;
    $('#m3-so').innerHTML = [['Tổng N', N], ['A', d.A], ['T', d.T], ['G', d.G], ['C', d.C], ['%A = %T', lamTron((d.A / N) * 100) + '%'], ['%G = %C', lamTron((d.G / N) * 100) + '%'], ['Chiều dài', String(chieuDai(N)).replace('.', ',') + ' nm'], ['Số chu kì xoắn', String(lamTron(N / 20)).replace('.', ',')]].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('');
    $('#m3-cong-thuc').innerHTML = `A = T = ${d.A}; G = C = ${d.G}; A + G = T + C = ${d.A + d.G} = N/2. Chiều dài L = N/2 × 0,34 = ${String(chieuDai(N)).replace('.', ',')} nm.`;
    veXoan();
  }

  function veXoan() {
    const svg = K.querySelector('#m3-svg'); if (!svg) return;
    const n = tt.tren.length, buoc = 760 / Math.max(n, 1), cy = 120, A = tt.xoan ? 70 : 60;
    let s = '', m1 = '', m2 = '';
    for (let i = 0; i < n; i++) {
      const x = 20 + buoc * (i + 0.5);
      const pha = (i / 10) * Math.PI * 2 + (tt.goc * Math.PI) / 180;
      const y1 = tt.xoan ? cy - A * Math.cos(pha) : cy - A, y2 = tt.xoan ? cy + A * Math.cos(pha) : cy + A;
      const sau = tt.xoan && Math.sin(pha) < 0;
      const b2 = tt.duoi[i];
      s += `<g opacity="${sau ? 0.45 : 1}">${b2 ? `<line x1="${x}" y1="${y1}" x2="${x}" y2="${(y1 + y2) / 2}" stroke="${MAU[tt.tren[i]]}" stroke-width="7"/><line x1="${x}" y1="${(y1 + y2) / 2}" x2="${x}" y2="${y2}" stroke="${MAU[b2]}" stroke-width="7"/>` : `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y1 + 30}" stroke="${MAU[tt.tren[i]]}" stroke-width="7"/>`}
        <text x="${x}" y="${y1 - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="#37474f">${tt.tren[i]}</text>${b2 ? `<text x="${x}" y="${y2 + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="#37474f">${b2}</text>` : ''}</g>`;
      m1 += (i ? ' L' : 'M') + x + ' ' + y1; if (b2 || !tt.xoan) m2 += (m2 ? ' L' : 'M') + x + ' ' + y2;
    }
    svg.innerHTML = `<path d="${m1}" stroke="#5d4037" stroke-width="5" fill="none" stroke-linejoin="round"/>${tt.duoi.some(Boolean) ? `<path d="${m2}" stroke="#795548" stroke-width="5" fill="none" stroke-linejoin="round"/>` : ''}${s}
      <text x="10" y="232" font-size="12" fill="#78909c">${tt.xoan ? 'Mô hình xoắn kép: mỗi chu kì xoắn gồm 10 cặp nucleotide (3,4 nm)' : 'Hai mạch duỗi thẳng'}</text>`;
  }

  /* ---------- 3. Kiểm chứng ---------- */
  const chiChuNu = (s) => (String(s).toUpperCase().match(/[ATGCU]{3,}/g) || []).join('');
  function kiemChung(cau, d) {
    const kc = cau.kiemChung, gt = T.boKhoangTrang(kc.giaTri).toUpperCase(), sai = (l) => ({ hopLe: false, lyDo: l });
    switch (kc.loai) {
      case 'mach_bo_sung': {
        const m = sachTrinhTu(d.mach); if (m.length < 3 || /U/.test(m)) return sai('Thiếu mạch DNA');
        const e = machBoSung(m); if (sachTrinhTu(gt) !== e) return sai('Mạch bổ sung đúng là ' + e);
        return T.kiemLuaChon(cau, (s) => chiChuNu(s) === e, e);
      }
      case 'so_nucleotide': {
        const tong = +d.tong, so = +d.soBiet, biet = String(d.loaiBiet || '').toUpperCase(), hoi = String(d.hoi || '').toUpperCase();
        if (!(tong > 0) || !(so >= 0) || !'ATGC'.includes(biet) || !'ATGC'.includes(hoi) || !biet || !hoi) return sai('Thiếu dữ liệu');
        const cungNhom = (x) => ('AT'.includes(x) ? 'AT' : 'GC');
        const e = cungNhom(biet) === cungNhom(hoi) ? so : (tong - 2 * so) / 2;
        if (!(e >= 0) || !Number.isInteger(e)) return sai('Số liệu không hợp lệ');
        if (+gt !== e) return sai('Đáp án đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e);
      }
      case 'phan_tram': {
        const p = +d.phanTramBiet, biet = String(d.loaiBiet || '').toUpperCase(), hoi = String(d.hoi || '').toUpperCase();
        if (!(p >= 0 && p <= 50) || !biet || !hoi) return sai('Thiếu dữ liệu');
        const e = lamTron(('AT'.includes(biet) === 'AT'.includes(hoi)) ? p : 50 - p);
        if (+gt.replace('%', '').replace(',', '.') !== e) return sai('Đáp án đúng là ' + e + '%'); return T.kiemLuaChon(cau, T.khopSo(e), e + '%');
      }
      case 'chieu_dai': {
        if (d.hoi === 'tong') { const L = +d.chieuDai; const e = Math.round((L / 0.34) * 2); if (!(L > 0) || Math.abs(chieuDai(e) - L) > 0.01) return sai('Chiều dài không ứng với số nucleotide nguyên'); if (+gt !== e) return sai('Đáp án đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e); }
        const N = +d.tong; if (!(N > 0)) return sai('Thiếu tong'); const e = chieuDai(N);
        if (Math.abs(+gt.replace(',', '.') - e) > 0.01) return sai('Chiều dài đúng là ' + e + ' nm'); return T.kiemLuaChon(cau, T.khopSo(e), e + ' nm');
      }
      case 'so_chu_ki': {
        const N = +d.tong; if (!(N > 0) || N % 20) return sai('Tổng nucleotide phải chia hết cho 20');
        const e = N / 20; if (+gt !== e) return sai('Số chu kì đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e);
      }
    }
    return sai('Loại kiểm chứng chưa hỗ trợ');
  }

  /* ---------- 4. Bộ sinh câu hỏi ---------- */
  const cau = (o) => T.taoCau(Object.assign({ chuDe: ID }, o));
  const MP = (mach) => ({ moTa: 'Lắp mạch bổ sung cho ' + mach, thamSo: { mach } });
  const hien = (s) => s.split('').join(' – ');
  // Biến đổi để tạo mạch nhiễu
  const thayU = (s) => s.replace(/T/g, 'U');
  const sai1 = (s) => { const i = T.ngauNhien(0, s.length - 1), k = s.split(''); k[i] = { A: 'G', T: 'C', G: 'A', C: 'T' }[k[i]]; return k.join(''); };
  const nhamAG = (s) => s.split('').map((x) => ({ A: 'G', G: 'A', T: 'C', C: 'T' })[x]).join('');

  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'bo_sung': {
        if (mucDo === 3) {
          const m = ngauNhienMach(12), dd = dem(m + machBoSung(m)), hoi = T.chon(['A', 'G']), e = dd[hoi];
          return cau({ kyNang, mucDo, noiDung: `Mạch 1 của một đoạn DNA có trình tự ${m}. Đoạn DNA mạch kép này có bao nhiêu nucleotide loại ${hoi}?`, dung: String(e), sai: [[String((m.match(new RegExp(hoi, 'g')) || []).length), 'QUEN_CHIA_2'], [String(e + 2), 'BO_SUNG_SAI'], [String(24 - e), 'NHAM_PHAN_TRAM'], [String(e * 2), 'QUEN_CHIA_2'], [String(e + 1), 'BO_SUNG_SAI']].filter(([x]) => +x !== e && +x >= 0), goiY: `Đếm ${hoi} ở mạch 1 và ${hoi} ở mạch 2 (bằng số ${BO_SUNG[hoi]} ở mạch 1).`, giaiThich: `Số ${hoi} = ${hoi} mạch 1 + ${BO_SUNG[hoi]} mạch 1 = ${e}.`, moPhong: MP(m), kiemChung: { loai: 'so_nucleotide', duLieu: { loaiBiet: hoi, soBiet: e, tong: 24, hoi }, giaTri: String(e) } });
        }
        const m = ngauNhienMach(mucDo === 1 ? 6 : 10), e = machBoSung(m);
        return cau({ kyNang, mucDo, noiDung: `Một mạch của đoạn DNA có trình tự: ${m}. Trình tự mạch bổ sung là:`, dung: e, sai: [[m, 'BO_SUNG_SAI'], [thayU(e), 'DUNG_U_TRONG_ADN'], [sai1(e), 'BO_SUNG_SAI'], [nhamAG(m), 'BO_SUNG_SAI']], goiY: 'A – T, G – C.', giaiThich: `Ghép từng nucleotide: ${m} → ${e}.`, moPhong: MP(m), kiemChung: { loai: 'mach_bo_sung', duLieu: { mach: m }, giaTri: e } });
      }
      case 'dem_nucleotide': {
        const tong = T.chon([1200, 2400, 3000, 1800, 4000]);
        if (mucDo === 2) {
          const p = T.chon([10, 15, 20, 30, 35, 40]), biet = T.chon(['A', 'G']), hoi = biet === 'A' ? 'G' : 'A', e = 50 - p;
          return cau({ kyNang, mucDo, noiDung: `Một phân tử DNA có ${biet} chiếm ${p}% tổng số nucleotide. Loại ${hoi} chiếm bao nhiêu phần trăm?`, dung: e + '%', sai: [[100 - p + '%', 'NHAM_PHAN_TRAM'], [p + '%', 'BO_SUNG_SAI'], [(100 - 2 * p) + '%', 'QUEN_CHIA_2'], [p / 2 + '%', 'QUEN_CHIA_2']].filter(([x]) => parseFloat(x) !== e), goiY: 'A + G = 50%.', giaiThich: `%${biet} + %${hoi} = 50% → %${hoi} = ${e}%.`, kiemChung: { loai: 'phan_tram', duLieu: { loaiBiet: biet, phanTramBiet: p, hoi }, giaTri: String(e) } });
        }
        const a = Math.round(T.chon([0.1, 0.15, 0.2, 0.3, 0.35]) * tong), biet = T.chon(['A', 'T', 'G', 'C']), hoi = mucDo === 1 ? BO_SUNG[biet] : T.chon('ATGC'.replace(biet, '').replace(BO_SUNG[biet], '').split(''));
        const e = mucDo === 1 ? a : (tong - 2 * a) / 2;
        return cau({ kyNang, mucDo, noiDung: `Một phân tử DNA có ${tong} nucleotide, trong đó có ${a} nucleotide loại ${biet}. Số nucleotide loại ${hoi} là bao nhiêu?`, dung: String(e), sai: [[String(tong - a), 'NHAM_PHAN_TRAM'], [String(a), 'BO_SUNG_SAI'], [String(tong / 2 - a / 2), 'QUEN_CHIA_2'], [String(tong - 2 * a), 'QUEN_CHIA_2'], [String((tong - 2 * a) / 2), 'BO_SUNG_SAI']].filter(([x]) => +x !== e), goiY: 'A = T, G = C; A + G = N/2.', giaiThich: mucDo === 1 ? `${hoi} bổ sung với ${biet} nên ${hoi} = ${biet} = ${a}.` : `${hoi} = (N − 2 × ${biet}) / 2 = (${tong} − ${2 * a}) / 2 = ${e}.`, kiemChung: { loai: 'so_nucleotide', duLieu: { loaiBiet: biet, soBiet: a, tong, hoi }, giaTri: String(e) } });
      }
      case 'chieu_dai_chu_ki': {
        const N = T.chon([1200, 2400, 3000, 1800, 6000, 4000]);
        if (mucDo === 1) { const e = N / 20; return cau({ kyNang, mucDo, noiDung: `Một gene có ${N} nucleotide. Gene này có bao nhiêu chu kì xoắn?`, dung: String(e), sai: [[String(N / 10), 'QUEN_CHIA_2'], [String(N / 2), 'QUEN_CHIA_2'], [String(N / 40), 'NHAM_PHAN_TRAM']], goiY: 'Mỗi chu kì có 10 cặp = 20 nucleotide.', giaiThich: `Số chu kì = ${N} / 20 = ${e}.`, kiemChung: { loai: 'so_chu_ki', duLieu: { tong: N }, giaTri: String(e) } }); }
        if (mucDo === 2) { const e = chieuDai(N), f = (x) => String(lamTron(x)).replace('.', ','); return cau({ kyNang, mucDo, noiDung: `Một gene có ${N} nucleotide. Chiều dài của gene là bao nhiêu nm?`, dung: f(e) + ' nm', sai: [[f(N * 0.34) + ' nm', 'QUEN_CHIA_2'], [f(N * 3.4) + ' nm', 'QUEN_CHIA_2'], [f(N / 20) + ' nm', 'NHAM_PHAN_TRAM']], goiY: 'L = N/2 × 0,34 nm.', giaiThich: `L = ${N}/2 × 0,34 = ${f(e)} nm.`, kiemChung: { loai: 'chieu_dai', duLieu: { tong: N }, giaTri: String(e) } }); }
        const L = chieuDai(N), f = String(L).replace('.', ',');
        return cau({ kyNang, mucDo, noiDung: `Một gene dài ${f} nm. Gene này có tổng cộng bao nhiêu nucleotide?`, dung: String(N), sai: [[String(N / 2), 'QUEN_CHIA_2'], [String(N * 2), 'QUEN_CHIA_2'], [String(N / 20), 'NHAM_PHAN_TRAM']], goiY: 'N = L / 0,34 × 2.', giaiThich: `Số cặp = ${f} / 0,34 = ${N / 2} → N = ${N}.`, kiemChung: { loai: 'chieu_dai', duLieu: { chieuDai: L, hoi: 'tong' }, giaTri: String(N) } });
      }
    }
    return null;
  }

  /* ---------- 5. Ngân hàng câu khái niệm ---------- */
  const B = (kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich) => ({ kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich });
  const NH = [
    B('thanh_phan', 1, 'DNA được cấu tạo từ các đơn phân nào?', 'Nucleotide', [['Amino acid', 'NHAM_ADN_ARN'], ['Glucose', 'NHAM_ADN_ARN'], ['Nhiễm sắc thể', 'NHAM_GENE_ADN']], 'Đơn phân của nucleic acid.', 'DNA là đại phân tử cấu tạo từ nhiều nucleotide.'),
    B('thanh_phan', 1, 'Bốn loại nucleotide cấu tạo nên DNA là:', 'A, T, G, C', [['A, U, G, C', 'DUNG_U_TRONG_ADN'], ['A, T, U, C', 'DUNG_U_TRONG_ADN'], ['A, B, C, D', 'NHAM_ADN_ARN']], 'U chỉ có trong RNA.', 'DNA gồm A (adenine), T (thymine), G (guanine), C (cytosine).'),
    B('thanh_phan', 2, 'Các nucleotide trên cùng một mạch DNA khác nhau ở thành phần nào?', 'Loại base (A, T, G, C)', [['Số mạch', 'NHAM_ADN_ARN'], ['Không khác nhau', 'BO_SUNG_SAI'], ['Số chu kì xoắn', 'QUEN_CHIA_2']], 'Tên nucleotide được đặt theo thành phần nào?', 'Các nucleotide khác nhau ở base nitrogen: A, T, G hoặc C.'),
    B('thanh_phan', 3, 'Một bạn nói: "Hai phân tử DNA có số nucleotide bằng nhau thì mang thông tin giống nhau". Nhận xét nào đúng?', 'Sai, vì thông tin phụ thuộc cả thành phần và trình tự sắp xếp nucleotide', [['Đúng, vì số nucleotide quyết định thông tin', 'NHAM_GENE_ADN'], ['Đúng nếu cả hai đều có T', 'DUNG_U_TRONG_ADN'], ['Sai, vì DNA không mang thông tin di truyền', 'NHAM_ADN_ARN']], 'Nghĩ tới trình tự nucleotide.', 'Cùng số lượng nhưng khác thành phần hoặc trình tự thì thông tin khác nhau.'),
    B('bo_sung', 1, 'Theo nguyên tắc bổ sung trong DNA, A liên kết với:', 'T', [['G', 'BO_SUNG_SAI'], ['C', 'BO_SUNG_SAI'], ['U', 'DUNG_U_TRONG_ADN']], 'A – T, G – C.', 'Trong DNA, A luôn liên kết với T, G liên kết với C.'),
    B('bo_sung', 2, 'Hệ quả của nguyên tắc bổ sung trong DNA là:', 'Biết trình tự một mạch suy ra được trình tự mạch còn lại', [['Hai mạch có trình tự giống hệt nhau', 'BO_SUNG_SAI'], ['Số A luôn bằng số G', 'NHAM_PHAN_TRAM'], ['DNA chỉ có một mạch', 'NHAM_ADN_ARN']], 'Hai mạch "khớp" với nhau.', 'Vì A – T, G – C nên từ mạch này suy ra mạch kia; đồng thời A = T, G = C.'),
    B('dem_nucleotide', 3, 'Một đoạn DNA có A = 20%. Bạn Lan kết luận G = 80%. Lan sai ở đâu?', 'Quên rằng A = T nên A + T = 40%, còn G + C = 60%, G = 30%', [['Lan đúng', 'NHAM_PHAN_TRAM'], ['G phải bằng 20% vì A = G', 'BO_SUNG_SAI'], ['G phải bằng 40%', 'QUEN_CHIA_2']], 'A + G = 50%.', 'A = T = 20% → G = C = (100 − 40)/2 = 30%.'),
    B('chieu_dai_chu_ki', 1, 'Mỗi chu kì xoắn của DNA gồm bao nhiêu cặp nucleotide?', '10 cặp', [['20 cặp', 'QUEN_CHIA_2'], ['3,4 cặp', 'NHAM_PHAN_TRAM'], ['100 cặp', 'QUEN_CHIA_2']], 'Một chu kì dài 3,4 nm.', 'Mỗi chu kì xoắn có 10 cặp nucleotide, dài 3,4 nm.'),
    B('gene_khai_niem', 1, 'Gene là gì?', 'Một đoạn DNA mang thông tin quy định một sản phẩm (RNA hoặc protein)', [['Toàn bộ phân tử DNA', 'NHAM_GENE_ADN'], ['Một loại protein', 'NHAM_GENE_ADN'], ['Một nhiễm sắc thể', 'NHAM_GENE_ADN']], 'Gene là một phần của DNA.', 'Gene là đoạn DNA mang thông tin mã hoá cho một sản phẩm.'),
    B('gene_khai_niem', 1, 'Quan hệ giữa gene và DNA là:', 'Một phân tử DNA chứa nhiều gene', [['Một gene chứa nhiều phân tử DNA', 'NHAM_GENE_ADN'], ['Gene và DNA là một', 'NHAM_GENE_ADN'], ['Gene nằm ngoài DNA', 'NHAM_GENE_ADN']], 'Gene là "đoạn" của DNA.', 'Mỗi phân tử DNA gồm rất nhiều gene nối tiếp nhau.'),
    B('gene_khai_niem', 2, 'Hai gene khác nhau thường khác nhau ở điểm nào?', 'Số lượng, thành phần và trình tự nucleotide', [['Loại liên kết A – T', 'BO_SUNG_SAI'], ['Một gene có T, gene kia có U', 'DUNG_U_TRONG_ADN'], ['Số mạch', 'NHAM_ADN_ARN']], 'Thông tin nằm ở đâu?', 'Thông tin di truyền của gene nằm ở trình tự nucleotide.'),
    B('gene_khai_niem', 3, 'Vì sao nói gene mang thông tin di truyền?', 'Vì trình tự nucleotide của gene quy định trình tự amino acid của protein, từ đó quy định tính trạng', [['Vì gene có hình xoắn', 'NHAM_GENE_ADN'], ['Vì gene chứa nhiều U', 'DUNG_U_TRONG_ADN'], ['Vì gene nằm trong tế bào chất', 'NHAM_GENE_ADN']], 'Gene → protein → tính trạng.', 'Trình tự nucleotide là "mật mã" để tổng hợp protein quy định tính trạng.'),
    B('gene_khai_niem', 3, 'Một gene có 3000 nucleotide. Nhận định nào đúng?', 'Gene này là một đoạn của phân tử DNA, gồm 1500 cặp nucleotide', [['Gene này là cả phân tử DNA', 'NHAM_GENE_ADN'], ['Gene này có 3000 cặp nucleotide', 'QUEN_CHIA_2'], ['Gene này là một phân tử RNA', 'NHAM_ADN_ARN']], 'Gene là đoạn DNA mạch kép.', 'Gene là đoạn DNA mạch kép; 3000 nucleotide = 1500 cặp.'),
    B('adn_va_arn', 1, 'Loại nucleotide nào có trong RNA nhưng không có trong DNA?', 'U (uracil)', [['T (thymine)', 'DUNG_U_TRONG_ADN'], ['A (adenine)', 'NHAM_ADN_ARN'], ['G (guanine)', 'NHAM_ADN_ARN']], 'RNA thay T bằng một base khác.', 'RNA có A, U, G, C; U thay cho T.'),
    B('adn_va_arn', 1, 'Phân tử RNA thường có cấu trúc:', 'Một mạch', [['Hai mạch xoắn kép', 'NHAM_ADN_ARN'], ['Ba mạch', 'NHAM_ADN_ARN'], ['Bốn mạch', 'NHAM_ADN_ARN']], 'Khác DNA.', 'RNA thường chỉ có một mạch.'),
    B('adn_va_arn', 2, 'Điểm giống nhau giữa DNA và RNA là:', 'Đều được cấu tạo từ các nucleotide và có A, G, C', [['Đều có hai mạch', 'NHAM_ADN_ARN'], ['Đều chứa T', 'DUNG_U_TRONG_ADN'], ['Đều chứa U', 'DUNG_U_TRONG_ADN']], 'So thành phần cấu tạo.', 'Cả hai là nucleic acid, đơn phân là nucleotide, đều có A, G, C.'),
    B('adn_va_arn', 3, 'Một mẫu nucleic acid có các base A, U, G, C và chỉ có 1 mạch. Mẫu này là:', 'RNA', [['DNA', 'DUNG_U_TRONG_ADN'], ['Gene', 'NHAM_GENE_ADN'], ['Nhiễm sắc thể', 'NHAM_GENE_ADN']], 'Có U và 1 mạch.', 'Có U và 1 mạch → RNA.'),
    B('da_dang_dac_thu', 1, 'Tính đặc thù của DNA mỗi loài được quy định bởi:', 'Số lượng, thành phần và trình tự sắp xếp nucleotide', [['Số mạch của DNA', 'NHAM_ADN_ARN'], ['Chiều xoắn của DNA', 'QUEN_CHIA_2'], ['Loại liên kết A – T', 'BO_SUNG_SAI']], 'Bốn loại nucleotide sắp xếp khác nhau.', 'Mỗi loài có DNA đặc thù về số lượng, thành phần, trình tự nucleotide.'),
    B('da_dang_dac_thu', 2, 'Vì sao chỉ với 4 loại nucleotide mà DNA lại vô cùng đa dạng?', 'Vì các nucleotide sắp xếp theo nhiều trình tự khác nhau trên phân tử rất dài', [['Vì mỗi loài có loại nucleotide riêng', 'NHAM_ADN_ARN'], ['Vì DNA có nhiều mạch', 'NHAM_ADN_ARN'], ['Vì A liên kết với G', 'BO_SUNG_SAI']], 'Giống như 26 chữ cái tạo vô số từ.', 'Số cách sắp xếp 4 loại nucleotide trên chuỗi dài là cực lớn.'),
    B('da_dang_dac_thu', 3, 'Xét nghiệm DNA có thể giúp xác định quan hệ huyết thống vì:', 'DNA mỗi người có trình tự đặc thù và được di truyền từ bố mẹ', [['DNA của mọi người giống hệt nhau', 'NHAM_GENE_ADN'], ['DNA chỉ có ở máu', 'NHAM_ADN_ARN'], ['DNA thay đổi theo thức ăn', 'NHAM_GENE_ADN']], 'Đặc thù + di truyền.', 'Trình tự DNA đặc thù cho từng người, con thừa hưởng từ bố mẹ nên so sánh được.')
  ].map((c, i) => Object.assign(cau(c), { ma: 'm3-' + (i + 1) }));

  /* ---------- 6. Đăng ký ---------- */

  /* ---------- Thử thách trong mô phỏng ---------- */
  const THU_THACH = [
    { ma: 'm3-tt1', kyNang: 'bo_sung', mucDo: 1, de: 'Lắp đầy đủ mạch 2 cho đoạn DNA theo nguyên tắc bổ sung.', goiY: 'A – T, G – C. Bấm ô trống rồi chọn nucleotide.', giaiThich: 'Mỗi nucleotide mạch 1 liên kết với nucleotide bổ sung ở mạch 2.',
      batDau() { datMach('ATGCCGTA'); },
      kiemTra() { const thieu = tt.duoi.filter((x) => !x).length; return thieu ? { dat: false, phanHoi: `Còn ${thieu} ô trống.` } : { dat: true, phanHoi: 'Đã lắp xong mạch kép.' }; },
      giaiMau() { tt.duoi = machBoSung(tt.tren).split(''); ve(); } },
    { ma: 'm3-tt2', kyNang: 'dem_nucleotide', mucDo: 3, de: 'Nhập một mạch 1 dài đúng 10 nucleotide sao cho cả đoạn DNA (2 mạch) có đúng 6 nucleotide loại G.', goiY: 'Số G của đoạn DNA = số G ở mạch 1 + số C ở mạch 1.', giaiThich: 'G (DNA) = G mạch 1 + C mạch 1, vì C mạch 1 ghép với G mạch 2.',
      batDau() { datMach('AAAAATTTTT'); },
      kiemTra() { const g = dem(tt.tren + machBoSung(tt.tren)).G; if (tt.tren.length !== 10) return { dat: false, phanHoi: `Mạch 1 đang có ${tt.tren.length} nucleotide, cần đúng 10.` }; return g === 6 ? { dat: true, phanHoi: 'Đoạn DNA có đúng 6 G.' } : { dat: false, phanHoi: `Đoạn DNA đang có ${g} G.` }; },
      giaiMau() { datMach('GGGCCCAATT'); } },
    { ma: 'm3-tt3', kyNang: 'chieu_dai_chu_ki', mucDo: 2, de: 'Tạo một đoạn DNA mạch kép dài đúng 6,8 nm.', goiY: 'L = số cặp × 0,34 nm. Cần bao nhiêu cặp?', giaiThich: '6,8 : 0,34 = 20 cặp nucleotide → mạch 1 có 20 nucleotide (2 chu kì xoắn).',
      batDau() { datMach('ATGC'); },
      kiemTra() { const L = chieuDai(tt.tren.length * 2); return Math.abs(L - 6.8) < 0.001 ? { dat: true, phanHoi: 'Đúng 6,8 nm = 2 chu kì xoắn.' } : { dat: false, phanHoi: `Đoạn DNA đang dài ${String(L).replace('.', ',')} nm.` }; },
      giaiMau() { datMach('ATGCATGCATGCATGCATGC'); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'thanh_phan', ten: 'Thành phần cấu tạo', moTa: 'Nucleotide, 4 loại base của DNA' },
      { ma: 'bo_sung', ten: 'Nguyên tắc bổ sung', moTa: 'Viết mạch bổ sung, A – T, G – C' },
      { ma: 'dem_nucleotide', ten: 'Đếm nucleotide', moTa: 'A = T, G = C, phần trăm từng loại' },
      { ma: 'chieu_dai_chu_ki', ten: 'Chiều dài, chu kì xoắn', moTa: 'L = N/2 × 0,34 nm; chu kì = N/20' },
      { ma: 'gene_khai_niem', ten: 'Gene', moTa: 'Khái niệm gene, quan hệ gene – DNA' },
      { ma: 'adn_va_arn', ten: 'DNA và RNA', moTa: 'So sánh cấu trúc DNA và RNA' },
      { ma: 'da_dang_dac_thu', ten: 'Đa dạng và đặc thù', moTa: 'Tính đa dạng, đặc thù của DNA' }
    ],
    maLoi: [
      { ma: 'BO_SUNG_SAI', ten: 'Ghép bổ sung sai', giaiThich: 'Chỉ có A – T và G – C. A không ghép với G hay C.', moPhongGoiY: { moTa: 'Lắp mạch bổ sung', thamSo: { mach: 'ATGCATGC' } } },
      { ma: 'DUNG_U_TRONG_ADN', ten: 'Dùng U trong DNA', giaiThich: 'DNA dùng T; U chỉ có trong RNA.', moPhongGoiY: { moTa: 'Xem lại 4 loại nucleotide của DNA', thamSo: { mach: 'ATTGCA' } } },
      { ma: 'NHAM_PHAN_TRAM', ten: 'Tính sai phần trăm', giaiThich: 'A + G = T + C = 50%, không phải A + G = 100%.', moPhongGoiY: { moTa: 'Xem bảng đếm %', thamSo: { mach: 'AATGCGTA' } } },
      { ma: 'QUEN_CHIA_2', ten: 'Quên chia đôi (cặp ↔ nucleotide)', giaiThich: 'N là tổng nucleotide của 2 mạch; số cặp = N/2; L = N/2 × 0,34 nm.', moPhongGoiY: { moTa: 'Xem chiều dài và chu kì', thamSo: { mach: 'ATGCGTACCATGCAAGTCCA' } } },
      { ma: 'NHAM_ADN_ARN', ten: 'Nhầm DNA với RNA', giaiThich: 'DNA: 2 mạch, A T G C; RNA: 1 mạch, A U G C.', moPhongGoiY: { moTa: 'So sánh DNA – RNA', thamSo: {} } },
      { ma: 'NHAM_GENE_ADN', ten: 'Nhầm gene với DNA', giaiThich: 'Gene chỉ là một đoạn của phân tử DNA.', moPhongGoiY: { moTa: 'Xem đoạn DNA (gene)', thamSo: { mach: 'ATGGCTTAA' } } }
    ],
    phamViKienThuc: 'DNA gồm 4 loại nucleotide A, T, G, C; hai mạch xoắn kép liên kết theo nguyên tắc bổ sung A – T, G – C; A = T, G = C, A + G = T + C = 50%; mỗi chu kì xoắn 10 cặp nucleotide dài 3,4 nm (mỗi cặp 0,34 nm); L = N/2 × 0,34 nm; gene là đoạn DNA mang thông tin quy định một sản phẩm (RNA hoặc protein); RNA một mạch gồm A, U, G, C; tính đa dạng và đặc thù của DNA. Chỉ dùng đơn vị nm. moPhong.thamSo dạng {"mach":"ATGCCA"}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. mach_bo_sung: {"mach":"ATGCCA"} → "TACGGT" (lựa chọn đúng viết trình tự liền hoặc cách nhau). so_nucleotide: {"loaiBiet":"A","soBiet":300,"tong":1200,"hoi":"G"} → "300". phan_tram: {"loaiBiet":"A","phanTramBiet":20,"hoi":"G"} → "30". chieu_dai: {"tong":3000} → "510" (nm); hoặc {"chieuDai":510,"hoi":"tong"} → "3000". so_chu_ki: {"tong":3000} → "150".',
    loaiKiemChung: ['mach_bo_sung', 'so_nucleotide', 'phan_tram', 'chieu_dai', 'so_chu_ki'],
    veHoc, moPhongTheo: (ts) => { if (ts && ts.mach) datMach(sachTrinhTu(ts.mach).replace(/U/g, 'T').slice(0, 40) || 'ATGC'); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_adn', ten: 'Kiến trúc sư DNA' },
    kiemThu() {
      return [
        { ten: 'Mạch bổ sung của ATGCCA là TACGGT', dat: machBoSung('ATGCCA') === 'TACGGT' },
        { ten: 'Chiều dài 3000 nu = 510 nm', dat: chieuDai(3000) === 510 },
        { ten: 'Kiểm chứng: mạch bổ sung sai bị loại', dat: !PTN.kiemTraCauHoi(cau({ kyNang: 'bo_sung', mucDo: 1, noiDung: 'Mạch ATG có mạch bổ sung là:', dung: 'UAC', sai: [['TAC', 'BO_SUNG_SAI'], ['ATG', 'BO_SUNG_SAI'], ['GCA', 'BO_SUNG_SAI']], goiY: 'x', giaiThich: 'x', kiemChung: { loai: 'mach_bo_sung', duLieu: { mach: 'ATG' }, giaTri: 'UAC' } }), PTN.cacChuDe[ID]).hopLe }
      ];
    }
  });
})();
