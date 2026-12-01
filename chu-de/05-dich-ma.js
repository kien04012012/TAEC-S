/* =========================================================
   CHỦ ĐỀ 5: DỊCH MÃ – TỪ GENE ĐẾN PROTEIN VÀ TÍNH TRẠNG
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'dich-ma';

  /* ---------- 1. Kiến thức nền: bảng mã di truyền chuẩn ---------- */
  // Thứ tự base U, C, A, G; chuỗi 64 kí tự theo bảng mã chuẩn (* = kết thúc)
  const B = 'UCAG', AA1 = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const TEN3 = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly', '*': 'KT' };
  const maHoa = (codon) => { const i = B.indexOf(codon[0]) * 16 + B.indexOf(codon[1]) * 4 + B.indexOf(codon[2]); return TEN3[AA1[i]]; };
  // Bảng rút gọn dùng trong chương trình
  const BANG_GON = [['AUG', 'Met (mở đầu)'], ['UUU, UUC', 'Phe'], ['UUA', 'Leu'], ['GGU, GGC', 'Gly'], ['UGG', 'Trp'], ['ACU', 'Thr'], ['GCU', 'Ala'], ['UCU', 'Ser'], ['AAA', 'Lys'], ['GAA', 'Glu'], ['CCU', 'Pro'], ['CAU', 'His'], ['UAA, UAG, UGA', 'Kết thúc']];
  const CODON_GON = ['UUU', 'UUC', 'UUA', 'GGU', 'GGC', 'UGG', 'ACU', 'GCU', 'UCU', 'AAA', 'GAA', 'CCU', 'CAU'];
  const KET_THUC = ['UAA', 'UAG', 'UGA'];
  const MAU_AA = { Met: '#43a047', Phe: '#e53935', Leu: '#fb8c00', Gly: '#8e24aa', Trp: '#6d4c41', Thr: '#00897b', Ala: '#1e88e5', Ser: '#d81b60', Lys: '#3949ab', Glu: '#c0ca33', Pro: '#5e35b1', His: '#00acc1' };
  const sach = (s) => String(s || '').toUpperCase().replace(/[^AUGC]/g, '');
  // Dịch mã: bắt đầu từ AUG đầu tiên, đọc từng bộ ba đến codon kết thúc
  const dichMa = (m) => {
    const bd = m.indexOf('AUG'); if (bd < 0) return [];
    const ds = [];
    for (let i = bd; i + 3 <= m.length; i += 3) { const a = maHoa(m.slice(i, i + 3)); if (a === 'KT') break; ds.push(a); }
    return ds;
  };
  const doiMa = (c) => c.split('').map((x) => ({ A: 'U', U: 'A', G: 'C', C: 'G' })[x]).join('');
  const taoMRNA = (n) => 'AUG' + Array.from({ length: n }, () => T.chon(CODON_GON)).join('') + T.chon(KET_THUC);

  /* ---------- 2. Phần Học ---------- */
  const tt = { m: 'AUGUUUGGCAAAGAAUGGUAA', vt: 0, chay: null, tuLam: false };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `<style>.m5-bang{font-size:.88rem}.m5-bang td{padding:3px 8px}.m5-bang tr.sang{background:#fff59d}.m5-chon button{min-width:70px}.m5-so{display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center;font-weight:700}</style>
      <div class="the"><h2>1. Dịch mã là gì?</h2>
        <p>Dịch mã là quá trình tổng hợp <b>chuỗi amino acid (polypeptide)</b> dựa trên trình tự mRNA, diễn ra ở <b>ribosome</b> trong tế bào chất.</p>
        <ul><li>mRNA được đọc theo từng <b>bộ ba (codon)</b> liên tiếp, không gối lên nhau. Mỗi codon mã hoá 1 amino acid.</li>
          <li>Codon mở đầu <b>AUG</b> (Met). Codon kết thúc <b>UAA, UAG, UGA</b> không mã hoá amino acid.</li>
          <li><b>tRNA</b> mang amino acid, có <b>bộ ba đối mã (anticodon)</b> khớp bổ sung với codon.</li></ul></div>
      <div class="the khung-mo-phong"><h2>2. Mô phỏng dịch mã</h2>
        <div class="hang-nut"><button class="nut" id="m5-buoc">Bước tiếp ▶</button><button class="nut phu" id="m5-tu">⏵ Tự chạy</button><button class="nut phu" id="m5-lai">Làm lại</button><button class="nut phu" id="m5-moi">mRNA khác</button>
          <label class="cong-tac"><input type="checkbox" id="m5-tu-lam"> Em làm ribosome</label></div>
        <svg class="mo-phong" id="m5-svg" viewBox="0 0 860 260" role="img" aria-label="Mô phỏng ribosome dịch mã"></svg>
        <div id="m5-chon" class="m5-chon hang-nut"></div>
        <p class="nhan-xet" id="m5-mo-ta"></p>
        <div class="hai-cot"><div><h3>Bảng mã rút gọn</h3><table class="bang m5-bang" id="m5-bang"></table></div>
          <div><h3>Từ gene đến tính trạng</h3><div class="m5-so"><span class="chip">Gene (DNA)</span>→<span class="chip">mRNA</span>→<span class="chip">Protein</span>→<span class="chip">Tính trạng</span></div>
            <p>Trình tự nucleotide của gene → (phiên mã) → trình tự nucleotide của mRNA → (dịch mã) → trình tự amino acid của protein. Protein tham gia cấu tạo và hoạt động sinh lí, biểu hiện thành tính trạng. Ví dụ: gene quy định enzyme tạo sắc tố → hoa có màu; gene đột biến không tạo enzyme → hoa trắng.</p></div></div></div>`;
    const $ = (s) => khung.querySelector(s);
    $('#m5-buoc').onclick = buoc; $('#m5-lai').onclick = () => { dung(); tt.vt = 0; tt.tuLamDung = 0; ve(); };
    $('#m5-moi').onclick = () => { dung(); tt.m = taoMRNA(T.ngauNhien(3, 6)); tt.vt = 0; tt.tuLamDung = 0; ve(); };
    $('#m5-tu').onclick = () => { if (tt.chay) return dung(); tt.chay = setInterval(() => { if (!buoc()) dung(); }, 900); $('#m5-tu').textContent = '⏸ Dừng'; };
    $('#m5-tu-lam').onchange = (e) => { tt.tuLam = e.target.checked; ve(); };
    ve();
  }
  function dung() { clearInterval(tt.chay); tt.chay = null; const b = K.querySelector('#m5-tu'); if (b) b.textContent = '⏵ Tự chạy'; }
  const soCodon = () => tt.m.length / 3;
  function buoc() {
    if (tt.vt >= soCodon()) return false;
    if (tt.tuLam && !KET_THUC.includes(tt.m.slice(tt.vt * 3, tt.vt * 3 + 3))) return false; // chờ học sinh chọn
    tt.vt++; ve();
    if (tt.vt >= soCodon()) API.ghiHoatDongHoc('xem_dich_ma', tt.m);
    return tt.vt < soCodon();
  }
  function ve() {
    const $ = (s) => K.querySelector(s), n = soCodon(), w = Math.min(96, 820 / n), x0 = 430 - (n * w) / 2;
    const codon = (i) => tt.m.slice(i * 3, i * 3 + 3);
    const xong = tt.vt >= n || KET_THUC.includes(codon(Math.max(0, tt.vt - 1))) && tt.vt > 0 && tt.vt - 1 >= 0 && KET_THUC.includes(codon(tt.vt - 1));
    let s = '';
    for (let i = 0; i < n; i++) {
      const c = codon(i), kt = KET_THUC.includes(c);
      s += `<rect x="${x0 + i * w + 2}" y="190" width="${w - 4}" height="34" rx="6" fill="${i === 0 ? '#c8e6c9' : kt ? '#ffcdd2' : '#e3f2fd'}" stroke="#90a4ae"/><text x="${x0 + i * w + w / 2}" y="212" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="${w > 60 ? 16 : 12}">${c}</text>`;
    }
    s += `<text x="${x0 - 8}" y="212" text-anchor="end" font-size="12" fill="#37474f">5' mRNA</text>`;
    // Ribosome tại codon hiện tại
    const vt = Math.min(tt.vt, n - 1), xr = x0 + vt * w + w / 2;
    s += `<ellipse cx="${xr}" cy="186" rx="${Math.max(w, 60)}" ry="26" fill="rgba(106,27,154,.18)" stroke="#6a1b9a" stroke-width="2"/><ellipse cx="${xr}" cy="232" rx="${Math.max(w * 0.8, 50)}" ry="16" fill="rgba(106,27,154,.12)" stroke="#6a1b9a"/>`;
    // tRNA ở codon hiện tại
    if (tt.vt < n) {
      const c = codon(tt.vt), a = maHoa(c);
      if (a !== 'KT') s += `<g><path d="M${xr - 18} 160 L${xr - 18} 120 L${xr + 18} 120 L${xr + 18} 160 Z" fill="#fff3e0" stroke="#ef6c00" stroke-width="2"/><text x="${xr}" y="155" text-anchor="middle" font-family="Consolas" font-weight="700" font-size="12" fill="#e65100">${doiMa(c)}</text>
        <circle cx="${xr}" cy="104" r="16" fill="${MAU_AA[a] || '#78909c'}"/><text x="${xr}" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${tt.tuLam ? '?' : a}</text><text x="${xr + 26}" y="150" font-size="11" fill="#e65100">tRNA</text></g>`;
      else s += `<text x="${xr}" y="140" text-anchor="middle" font-weight="700" fill="#c62828">Codon kết thúc – không có tRNA</text>`;
    }
    // Chuỗi amino acid đã tổng hợp
    const aa = []; for (let i = 0; i < Math.min(tt.vt, n); i++) { const a = maHoa(codon(i)); if (a === 'KT') break; aa.push(a); }
    aa.forEach((a, i) => { const x = 60 + i * 46; s += `${i ? `<line x1="${x - 30}" y1="40" x2="${x - 16}" y2="40" stroke="#90a4ae" stroke-width="3"/>` : ''}<circle cx="${x}" cy="40" r="16" fill="${MAU_AA[a] || '#78909c'}"/><text x="${x}" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${a}</text>`; });
    if (aa.length) s += `<text x="20" y="80" font-size="12" fill="#37474f">Chuỗi polypeptide: ${aa.length} amino acid</text>`;
    $('#m5-svg').innerHTML = s;
    // Mô tả
    const c = tt.vt < n ? codon(tt.vt) : null;
    const ketThuc = tt.vt >= n || (c && KET_THUC.includes(c) && tt.vt > 0 && false);
    $('#m5-mo-ta').innerHTML = tt.vt >= n ? `<b>Hoàn thành!</b> Ribosome gặp codon kết thúc, chuỗi ${aa.join(' – ')} (${aa.length} amino acid) tách ra.`
      : c && KET_THUC.includes(c) ? `Ribosome đến codon kết thúc <b>${c}</b>: không có amino acid tương ứng. Bấm "Bước tiếp" để kết thúc dịch mã.`
      : `Ribosome đang đọc codon <b>${c}</b>. tRNA có anticodon <b>${doiMa(c)}</b> mang amino acid <b>${tt.tuLam ? '?' : maHoa(c)}</b> đến.`;
    void xong; void ketThuc;
    $('#m5-bang').innerHTML = '<tr><th>Codon</th><th>Amino acid</th></tr>' + BANG_GON.map(([cs, a]) => `<tr class="${c && cs.includes(c) ? 'sang' : ''}"><td style="font-family:Consolas">${cs}</td><td>${a}</td></tr>`).join('');
    // Chế độ em làm ribosome
    const chon = $('#m5-chon');
    if (tt.tuLam && c && !KET_THUC.includes(c)) {
      const dungAA = maHoa(c), ds = T.xaoTron([dungAA, ...T.xaoTron(Object.keys(MAU_AA).filter((x) => x !== dungAA)).slice(0, 3)]);
      chon.innerHTML = `<span>Codon <b>${c}</b> mã hoá amino acid nào?</span>` + ds.map((a) => `<button class="nut phu nho" data-aa="${a}">${a}</button>`).join('');
      chon.querySelectorAll('[data-aa]').forEach((b) => (b.onclick = () => { if (b.dataset.aa === dungAA) { tt.vt++; tt.tuLamDung = (tt.tuLamDung || 0) + 1; T.thongBao('Đúng rồi! ' + c + ' → ' + dungAA); ve(); } else { b.disabled = true; T.thongBao('Chưa đúng – tra bảng mã bên dưới nhé.', 'loi'); } }));
    } else chon.innerHTML = '';
  }

  /* ---------- 3. Kiểm chứng ---------- */
  const chuoiAA = (s) => (String(s).match(/(Met|Phe|Leu|Ser|Tyr|Cys|Trp|Pro|His|Gln|Arg|Ile|Thr|Asn|Lys|Val|Ala|Asp|Glu|Gly)/g) || []).join('-');
  function kiemChung(cau, d) {
    const kc = cau.kiemChung, sai = (l) => ({ hopLe: false, lyDo: l });
    switch (kc.loai) {
      case 'dich_ma': { const m = sach(d.mRNA); if (m.length < 6) return sai('Thiếu mRNA'); const e = dichMa(m).join('-'); if (!e) return sai('mRNA không có AUG'); if (chuoiAA(kc.giaTri) !== e) return sai('Chuỗi đúng là ' + e); return T.kiemLuaChon(cau, (s) => chuoiAA(s) === e, e); }
      case 'so_amino_acid': {
        let e;
        if (d.mRNA) e = dichMa(sach(d.mRNA)).length;
        else { const n = +d.soNucleotideMRNA; if (!(n > 0) || n % 3) return sai('Số nucleotide phải chia hết cho 3'); e = n / 3 - 1; }
        if (+T.boKhoangTrang(kc.giaTri) !== e) return sai('Số amino acid đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e);
      }
      case 'anticodon': { const c = sach(d.codon); if (c.length !== 3) return sai('Codon phải có 3 nucleotide'); const e = doiMa(c); if (sach(kc.giaTri) !== e) return sai('Anticodon đúng là ' + e); return T.kiemLuaChon(cau, (s) => (String(s).toUpperCase().match(/[AUGC]{3}/g) || []).includes(e), e); }
    }
    return sai('Loại kiểm chứng chưa hỗ trợ');
  }

  /* ---------- 4. Bộ sinh câu hỏi ---------- */
  const cau = (o) => T.taoCau(Object.assign({ chuDe: ID }, o));
  const MP = (m) => ({ moTa: 'Xem ribosome dịch mã ' + m, thamSo: { mRNA: m } });
  const BANG_CHU = 'Bảng mã: AUG – Met (mở đầu); UUU, UUC – Phe; UUA – Leu; GGU, GGC – Gly; UGG – Trp; ACU – Thr; GCU – Ala; UCU – Ser; AAA – Lys; GAA – Glu; CCU – Pro; CAU – His; UAA, UAG, UGA – kết thúc.';
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'dich_trinh_tu': {
        const m = taoMRNA(mucDo === 1 ? 2 : mucDo === 2 ? 3 : 4), e = dichMa(m);
        const sai = [[e.slice().reverse().join(' – '), 'DOC_LECH_KHUNG'], [e.concat(['KT']).join(' – ').replace('KT', 'Stop'), 'TINH_CA_KET_THUC'], [e.slice(1).join(' – '), 'DOC_GOI_NHAU'], [e.map((x, i) => (i === 1 ? T.chon(Object.keys(MAU_AA).filter((y) => y !== x)) : x)).join(' – '), 'NHAM_CODON_ANTICODON']];
        const noi = mucDo === 3 ? `Một đoạn mRNA: ${m.match(/.{3}/g).join('')} (đọc từ AUG). ${BANG_CHU} Chuỗi amino acid tạo thành là:` : `${BANG_CHU} Đoạn mRNA ${m.match(/.{3}/g).join(' ')} được dịch thành chuỗi amino acid nào?`;
        return cau({ kyNang, mucDo, noiDung: noi, dung: e.join(' – '), sai: T.xaoTron(sai).filter(([x]) => chuoiAA(x) && chuoiAA(x) !== e.join('-')), goiY: 'Chia mRNA thành từng bộ ba, bắt đầu từ AUG, dừng ở codon kết thúc.', giaiThich: `${m.match(/.{3}/g).join(' | ')} → ${e.join(' – ')} (codon cuối là kết thúc).`, moPhong: MP(m), kiemChung: { loai: 'dich_ma', duLieu: { mRNA: m }, giaTri: e.join('-') } });
      }
      case 'dem_amino_acid': {
        if (mucDo === 1) { const m = taoMRNA(T.ngauNhien(2, 5)), e = dichMa(m).length, n = m.length / 3; return cau({ kyNang, mucDo, noiDung: `Đoạn mRNA ${m.match(/.{3}/g).join(' ')} (codon cuối là codon kết thúc) mã hoá chuỗi gồm bao nhiêu amino acid?`, dung: String(e), sai: [[String(n), 'TINH_CA_KET_THUC'], [String(m.length), 'DOC_GOI_NHAU'], [String(e - 1), 'DOC_LECH_KHUNG'], [String(m.length - 2), 'DOC_GOI_NHAU']].filter(([x]) => +x !== e), goiY: 'Đếm số bộ ba, trừ codon kết thúc.', giaiThich: `${n} codon, trừ 1 codon kết thúc → ${e} amino acid.`, moPhong: MP(m), kiemChung: { loai: 'so_amino_acid', duLieu: { mRNA: m }, giaTri: String(e) } }); }
        const n = T.chon([300, 450, 600, 900, 1200, 1500]), e = n / 3 - 1;
        return cau({ kyNang, mucDo, noiDung: mucDo === 2 ? `Một phân tử mRNA có ${n} nucleotide, gồm các codon liên tiếp từ codon mở đầu đến codon kết thúc. Chuỗi polypeptide tổng hợp từ mRNA này có bao nhiêu amino acid?` : `Một gene có ${n * 2} nucleotide (2 mạch). mRNA phiên mã từ gene có ${n} nucleotide, đọc trọn từ codon mở đầu tới codon kết thúc ở cuối. Số amino acid của chuỗi polypeptide là:`, dung: String(e), sai: [[String(n / 3), 'TINH_CA_KET_THUC'], [String(n), 'DOC_GOI_NHAU'], [String(n - 2), 'DOC_GOI_NHAU'], [String((n * 2) / 3 - 1), 'NHAM_THU_TU_GENE_PROTEIN']].filter(([x]) => +x !== e), goiY: 'Mỗi codon 3 nucleotide; codon kết thúc không mã hoá amino acid.', giaiThich: `${n} / 3 = ${n / 3} codon, trừ codon kết thúc → ${e} amino acid.`, kiemChung: { loai: 'so_amino_acid', duLieu: { soNucleotideMRNA: n }, giaTri: String(e) } });
      }
      case 'doi_ma': {
        const c = T.chon(CODON_GON.concat(['AUG'])), e = doiMa(c);
        const sai = [[c.replace(/U/g, 'T').split('').map((x) => ({ A: 'T', T: 'A', G: 'C', C: 'G' })[x]).join(''), 'NHAM_CODON_ANTICODON'], [c, 'NHAM_CODON_ANTICODON'], [e.split('').reverse().join(''), 'DOC_LECH_KHUNG'], [e.slice(1) + e[0], 'DOC_LECH_KHUNG'], [T.chon(CODON_GON), 'NHAM_CODON_ANTICODON'], [doiMa(T.chon(CODON_GON)), 'DOC_LECH_KHUNG'], [T.chon(CODON_GON), 'NHAM_CODON_ANTICODON']].filter(([x]) => /^[AUGC]{3}$/.test(x) && x !== e);
        return cau({ kyNang, mucDo, noiDung: mucDo === 1 ? `Codon trên mRNA là ${c}. Anticodon tương ứng trên tRNA là:` : `Một tRNA mang amino acid ${maHoa(c)} đến khớp với codon ${c}. Bộ ba đối mã (anticodon) của tRNA này là:`, dung: e, sai: T.xaoTron(sai), goiY: 'Anticodon bổ sung với codon: A – U, G – C.', giaiThich: `${c} bổ sung với ${e}.`, kiemChung: { loai: 'anticodon', duLieu: { codon: c }, giaTri: e } });
      }
    }
    return null;
  }

  /* ---------- 5. Ngân hàng câu khái niệm ---------- */
  const Bq = (kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich) => ({ kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, moPhong: MP('AUGUUUGGCAAAGAAUGGUAA') });
  const NH = [
    Bq('codon_khai_niem', 1, 'Codon (bộ ba mã hoá) là:', '3 nucleotide liên tiếp trên mRNA mã hoá 1 amino acid', [['1 nucleotide trên mRNA', 'DOC_GOI_NHAU'], ['3 amino acid liên tiếp', 'NHAM_THU_TU_GENE_PROTEIN'], ['3 nucleotide trên tRNA', 'NHAM_CODON_ANTICODON']], 'Codon nằm trên mRNA.', 'Mỗi codon gồm 3 nucleotide liên tiếp trên mRNA.'),
    Bq('codon_khai_niem', 1, 'Dịch mã diễn ra ở đâu?', 'Ở ribosome trong tế bào chất', [['Trong nhân tế bào', 'NHAM_THU_TU_GENE_PROTEIN'], ['Trên phân tử DNA', 'NHAM_THU_TU_GENE_PROTEIN'], ['Trong nhiễm sắc thể', 'NHAM_THU_TU_GENE_PROTEIN']], 'Nơi "lắp ráp" protein.', 'Ribosome ở tế bào chất là nơi dịch mã.'),
    Bq('codon_khai_niem', 2, 'Vì sao mã di truyền là mã bộ ba?', 'Vì cần ít nhất 3 nucleotide để có đủ tổ hợp (64) mã hoá khoảng 20 loại amino acid', [['Vì mRNA có 3 mạch', 'DOC_GOI_NHAU'], ['Vì có 3 loại RNA', 'NHAM_CODON_ANTICODON'], ['Vì mỗi amino acid có 3 nguyên tử', 'NHAM_THU_TU_GENE_PROTEIN']], '4 loại nucleotide, cần mã hoá ~20 amino acid.', 'Bộ hai chỉ có 16 tổ hợp, không đủ; bộ ba có 64 tổ hợp, đủ cho 20 amino acid.'),
    Bq('codon_khai_niem', 3, 'Trên mRNA, các codon được đọc như thế nào?', 'Liên tục từng bộ ba, không gối lên nhau, bắt đầu từ codon mở đầu', [['Đọc gối nhau, mỗi lần dịch 1 nucleotide', 'DOC_GOI_NHAU'], ['Đọc ngẫu nhiên các bộ ba', 'DOC_LECH_KHUNG'], ['Đọc từ codon kết thúc ngược về', 'DOC_LECH_KHUNG']], 'Giống đọc từng "từ" 3 chữ cái.', 'Ribosome đọc lần lượt từng bộ ba liên tiếp, không gối, từ AUG.'),
    Bq('bo_ba_dac_biet', 1, 'Codon mở đầu dịch mã là:', 'AUG', [['UAA', 'TINH_CA_KET_THUC'], ['UGA', 'TINH_CA_KET_THUC'], ['UUU', 'DOC_LECH_KHUNG']], 'Mã hoá Met.', 'AUG vừa là codon mở đầu vừa mã hoá Met.'),
    Bq('bo_ba_dac_biet', 1, 'Nhóm codon nào là codon kết thúc?', 'UAA, UAG, UGA', [['AUG, UAA, UGA', 'TINH_CA_KET_THUC'], ['UUU, UUC, UUA', 'DOC_LECH_KHUNG'], ['GGU, GGC, GCU', 'DOC_LECH_KHUNG']], 'Có 3 codon kết thúc.', 'UAA, UAG, UGA không mã hoá amino acid, báo hiệu kết thúc.'),
    Bq('bo_ba_dac_biet', 2, 'Codon kết thúc có vai trò gì?', 'Báo hiệu kết thúc dịch mã, không mã hoá amino acid', [['Mã hoá amino acid cuối cùng', 'TINH_CA_KET_THUC'], ['Mở đầu dịch mã', 'TINH_CA_KET_THUC'], ['Gắn với tRNA mang Met', 'NHAM_CODON_ANTICODON']], 'Không có tRNA nào khớp với nó.', 'Gặp codon kết thúc, ribosome dừng và chuỗi polypeptide tách ra.'),
    Bq('bo_ba_dac_biet', 3, 'Nếu codon UGG (Trp) ở giữa mRNA bị đổi thành UGA thì điều gì xảy ra?', 'Dịch mã dừng sớm, chuỗi polypeptide ngắn hơn', [['Chuỗi dài hơn bình thường', 'TINH_CA_KET_THUC'], ['Không ảnh hưởng gì', 'TINH_CA_KET_THUC'], ['Trp được thay bằng Met', 'NHAM_CODON_ANTICODON']], 'UGA là codon gì?', 'UGA là codon kết thúc nên ribosome dừng sớm.'),
    Bq('gene_den_tinh_trang', 1, 'Trình tự đúng của dòng thông tin di truyền là:', 'Gene → mRNA → protein → tính trạng', [['Protein → mRNA → gene → tính trạng', 'NHAM_THU_TU_GENE_PROTEIN'], ['mRNA → gene → protein → tính trạng', 'NHAM_THU_TU_GENE_PROTEIN'], ['Gene → protein → mRNA → tính trạng', 'NHAM_THU_TU_GENE_PROTEIN']], 'Phiên mã trước, dịch mã sau.', 'Gene (DNA) phiên mã thành mRNA, mRNA dịch mã thành protein, protein biểu hiện tính trạng.'),
    Bq('gene_den_tinh_trang', 2, 'Mối quan hệ giữa trình tự nucleotide của gene và protein là:', 'Trình tự nucleotide trên gene quy định trình tự amino acid trên protein', [['Protein quy định trình tự nucleotide của gene', 'NHAM_THU_TU_GENE_PROTEIN'], ['Không có mối liên hệ', 'NHAM_THU_TU_GENE_PROTEIN'], ['Số gene bằng số amino acid', 'DOC_GOI_NHAU']], 'Thông tin đi một chiều.', 'Gene → mRNA (bổ sung) → amino acid theo từng codon.'),
    Bq('gene_den_tinh_trang', 3, 'Cây hoa tím có gene tạo enzyme tổng hợp sắc tố tím. Một cây có gene này bị hỏng, không tạo được enzyme. Dự đoán:', 'Hoa không tổng hợp được sắc tố, có màu trắng', [['Hoa vẫn tím vì gene không liên quan tới màu', 'NHAM_THU_TU_GENE_PROTEIN'], ['Hoa tím đậm hơn', 'NHAM_THU_TU_GENE_PROTEIN'], ['Cây không có rễ', 'NHAM_THU_TU_GENE_PROTEIN']], 'Gene → enzyme (protein) → sắc tố (tính trạng).', 'Không có enzyme thì không tạo sắc tố → hoa trắng.'),
    Bq('gene_den_tinh_trang', 3, 'Vai trò của protein trong biểu hiện tính trạng là:', 'Protein trực tiếp tham gia cấu trúc và hoạt động sinh lí của tế bào, biểu hiện thành tính trạng', [['Protein mang thông tin di truyền như DNA', 'NHAM_THU_TU_GENE_PROTEIN'], ['Protein làm khuôn để tổng hợp mRNA', 'NHAM_CODON_ANTICODON'], ['Protein không liên quan tới tính trạng', 'NHAM_THU_TU_GENE_PROTEIN']], 'Enzyme, hormone, protein cấu trúc…', 'Protein là sản phẩm của gene, trực tiếp tạo nên tính trạng.'),
    Bq('doi_ma', 3, 'Bộ ba đối mã (anticodon) nằm ở đâu và có vai trò gì?', 'Trên tRNA, khớp bổ sung với codon trên mRNA để đặt đúng amino acid', [['Trên mRNA, mã hoá amino acid', 'NHAM_CODON_ANTICODON'], ['Trên DNA, làm khuôn phiên mã', 'NHAM_THU_TU_GENE_PROTEIN'], ['Trên ribosome, báo hiệu kết thúc', 'TINH_CA_KET_THUC']], 'Anticodon thuộc phân tử vận chuyển.', 'Anticodon của tRNA bổ sung với codon, giúp amino acid được lắp đúng vị trí.')
  ].map((c, i) => Object.assign(cau(c), { ma: 'm5-' + (i + 1) }));

  /* ---------- 6. Đăng ký ---------- */

  /* ---------- Thử thách trong mô phỏng ---------- */
  const THU_THACH = [
    { ma: 'm5-tt1', kyNang: 'dich_trinh_tu', mucDo: 1, de: 'Cho ribosome dịch mã đến hết phân tử mRNA.', goiY: 'Bấm "Bước tiếp" hoặc "Tự chạy".', giaiThich: 'Ribosome dừng khi gặp codon kết thúc; chuỗi polypeptide tách ra.',
      batDau() { dung(); tt.tuLam = false; tt.tuLamDung = 0; const c = K.querySelector('#m5-tu-lam'); if (c) c.checked = false; tt.vt = 0; ve(); },
      kiemTra() { return tt.vt >= soCodon() ? { dat: true, phanHoi: 'Đã dịch xong.' } : { dat: false, phanHoi: `Ribosome mới đọc ${tt.vt}/${soCodon()} codon.` }; },
      giaiMau() { tt.vt = soCodon(); ve(); } },
    { ma: 'm5-tt2', kyNang: 'dich_trinh_tu', mucDo: 2, de: 'Bật "Em làm ribosome" và tự chọn đúng amino acid cho mọi codon đến khi dịch mã kết thúc.', goiY: 'Tra bảng mã rút gọn bên dưới mô phỏng.', giaiThich: 'Em đã tự dịch mã: mỗi codon ↔ 1 amino acid, dừng ở codon kết thúc.',
      batDau() { dung(); tt.tuLam = false; tt.tuLamDung = 0; const c = K.querySelector('#m5-tu-lam'); if (c) c.checked = false; tt.vt = 0; ve(); },
      kiemTra() { if (!tt.tuLam) return { dat: false, phanHoi: 'Hãy bật chế độ "Em làm ribosome".' }; return tt.vt >= soCodon() && tt.tuLamDung >= dichMa(tt.m).length ? { dat: true, phanHoi: 'Em đã tự dịch đúng toàn bộ.' } : { dat: false, phanHoi: 'Em chưa tự dịch xong toàn bộ mRNA.' }; },
      giaiMau() { tt.tuLam = true; tt.tuLamDung = dichMa(tt.m).length; tt.vt = soCodon(); ve(); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'codon_khai_niem', ten: 'Codon, nơi dịch mã', moTa: 'Mã bộ ba, cách đọc codon, ribosome' },
      { ma: 'bo_ba_dac_biet', ten: 'Codon mở đầu, kết thúc', moTa: 'AUG; UAA, UAG, UGA' },
      { ma: 'doi_ma', ten: 'Anticodon', moTa: 'Bộ ba đối mã trên tRNA' },
      { ma: 'dich_trinh_tu', ten: 'Dịch trình tự', moTa: 'Từ mRNA viết chuỗi amino acid' },
      { ma: 'dem_amino_acid', ten: 'Đếm amino acid', moTa: 'Số amino acid từ số nucleotide/codon' },
      { ma: 'gene_den_tinh_trang', ten: 'Gene → tính trạng', moTa: 'Mối quan hệ gene – mRNA – protein – tính trạng' }
    ],
    maLoi: [
      { ma: 'DOC_GOI_NHAU', ten: 'Đọc codon gối nhau', giaiThich: 'Codon đọc liên tiếp từng bộ ba, không gối lên nhau.', moPhongGoiY: { moTa: 'Xem ribosome trượt từng bộ ba', thamSo: { mRNA: 'AUGUUUGGCAAAUAA' } } },
      { ma: 'TINH_CA_KET_THUC', ten: 'Đếm cả codon kết thúc', giaiThich: 'Codon kết thúc không mã hoá amino acid.', moPhongGoiY: { moTa: 'Xem ribosome gặp codon kết thúc', thamSo: { mRNA: 'AUGGCUUAG' } } },
      { ma: 'NHAM_CODON_ANTICODON', ten: 'Nhầm codon với anticodon', giaiThich: 'Codon nằm trên mRNA; anticodon nằm trên tRNA và bổ sung với codon.', moPhongGoiY: { moTa: 'Xem tRNA khớp codon', thamSo: { mRNA: 'AUGUUUGGCUGA' } } },
      { ma: 'DOC_LECH_KHUNG', ten: 'Đọc lệch khung', giaiThich: 'Phải bắt đầu từ AUG rồi đọc lần lượt từng bộ ba.', moPhongGoiY: { moTa: 'Xem cách đọc từ AUG', thamSo: { mRNA: 'AUGCCUAAAGAAUAA' } } },
      { ma: 'NHAM_THU_TU_GENE_PROTEIN', ten: 'Nhầm chiều thông tin', giaiThich: 'Gene → mRNA → protein → tính trạng.', moPhongGoiY: { moTa: 'Xem dịch mã', thamSo: { mRNA: 'AUGUUUGGCAAAGAAUGGUAA' } } }
    ],
    phamViKienThuc: 'mRNA đọc theo bộ ba (codon) liên tiếp không gối; AUG mở đầu (Met); UAA, UAG, UGA kết thúc; tRNA mang amino acid, có anticodon bổ sung codon (A – U, G – C); ribosome trượt trên mRNA; số amino acid = số codon trước codon kết thúc (tính cả Met). Chỉ dùng các codon trong bảng rút gọn: AUG Met; UUU, UUC Phe; UUA Leu; GGU, GGC Gly; UGG Trp; ACU Thr; GCU Ala; UCU Ser; AAA Lys; GAA Glu; CCU Pro; CAU His; UAA, UAG, UGA kết thúc. Khi câu hỏi cần tra mã, chép bảng rút gọn vào nội dung câu. Chuỗi amino acid viết dạng "Met – Phe – Gly". moPhong.thamSo dạng {"mRNA":"AUGUUUUAA"}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. dich_ma: {"mRNA":"AUGUUUGGCUAA"} → "Met-Phe-Gly". so_amino_acid: {"mRNA":"…"} → số amino acid; hoặc {"soNucleotideMRNA":300} (mRNA toàn codon, codon cuối là kết thúc) → "99". anticodon: {"codon":"AUG"} → "UAC".',
    loaiKiemChung: ['dich_ma', 'so_amino_acid', 'anticodon'],
    veHoc,
    moPhongTheo(ts) { const m = sach(ts && ts.mRNA); if (m.length >= 6 && m.startsWith('AUG') && m.length % 3 === 0) tt.m = m; dung(); tt.vt = 0; ve(); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_dich_ma', ten: 'Thợ lắp ráp protein' },
    kiemThu() {
      return [
        { ten: 'Bảng mã: AUG=Met, UGG=Trp, UAA=KT, GAA=Glu', dat: maHoa('AUG') === 'Met' && maHoa('UGG') === 'Trp' && maHoa('UAA') === 'KT' && maHoa('GAA') === 'Glu' && maHoa('CAU') === 'His' },
        { ten: 'Dịch AUGUUUGGCUAA = Met-Phe-Gly', dat: dichMa('AUGUUUGGCUAA').join('-') === 'Met-Phe-Gly' },
        { ten: 'Anticodon của AUG là UAC', dat: doiMa('AUG') === 'UAC' }
      ];
    }
  });
})();
