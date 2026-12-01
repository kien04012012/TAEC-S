/* =========================================================
   CHỦ ĐỀ 6: ĐỘT BIẾN GENE
   Thay thế / thêm / mất một cặp nucleotide và hậu quả lên protein
   (Để dễ theo dõi, gene được hiển thị bằng trình tự mRNA tương ứng)
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'dot-bien-gene';

  /* ---------- 1. Kiến thức nền ---------- */
  const B = 'UCAG', AA1 = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const TEN3 = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly', '*': 'KT' };
  const maHoa = (c) => TEN3[AA1[B.indexOf(c[0]) * 16 + B.indexOf(c[1]) * 4 + B.indexOf(c[2])]];
  const sach = (s) => String(s || '').toUpperCase().replace(/[^AUGC]/g, '');
  // Dịch từ vị trí 0 (gene bắt đầu bằng AUG), dừng ở codon kết thúc
  const dich = (m) => { const ds = []; for (let i = 0; i + 3 <= m.length; i += 3) { const a = maHoa(m.slice(i, i + 3)); if (a === 'KT') { ds.ketThucSom = i + 3 < m.length; break; } ds.push(a); } return ds; };
  const dotBien = (m, dang, viTri, nu) => { // viTri tính từ 1
    const i = viTri - 1;
    if (dang === 'thay_the') return m.slice(0, i) + nu + m.slice(i + 1);
    if (dang === 'them') return m.slice(0, i + 1) + nu + m.slice(i + 1); // thêm SAU vị trí viTri
    return m.slice(0, i) + m.slice(i + 1);
  };
  const nhanBiet = (truoc, sau) => {
    if (sau.length < truoc.length) return 'mat';
    if (sau.length > truoc.length) return 'them';
    let khac = 0; for (let i = 0; i < truoc.length; i++) if (truoc[i] !== sau[i]) khac++;
    return khac === 1 ? 'thay_the' : khac === 0 ? 'khong' : 'nhieu';
  };
  const soAADoi = (a, b) => { let d = 0; for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++; return d; };
  const TEN_DANG = { thay_the: 'thay thế một cặp nucleotide', them: 'thêm một cặp nucleotide', mat: 'mất một cặp nucleotide' };
  const GOC = 'AUGUUUGGCAAAGAAUGGCCUUAA'; // Met Phe Gly Lys Glu Trp Pro KT

  /* ---------- 2. Phần Học ---------- */
  const tt = { goc: GOC, hien: GOC, dang: 'thay_the', nu: 'A' };
  let K = null, API = null;
  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `<style>.m6-hang{display:flex;flex-wrap:wrap;gap:2px;align-items:center;font-family:Consolas,monospace;font-weight:700;margin:6px 0}
      .m6-nu{width:26px;height:30px;display:inline-flex;align-items:center;justify-content:center;border-radius:5px;background:#eceff1;cursor:pointer;border:2px solid transparent}
      .m6-nu:hover{border-color:#c62828}.m6-nu.doi{background:#ffcdd2;border-color:#c62828}.m6-vach{width:6px}
      .m6-aa{display:flex;gap:4px;flex-wrap:wrap}.m6-aa span{padding:4px 8px;border-radius:999px;background:#e3f2fd;font-weight:700;font-size:.85rem}.m6-aa span.khac{background:#ffcdd2}.m6-aa span.kt{background:#424242;color:#fff}</style>
      <div class="the"><h2>1. Đột biến gene là gì?</h2>
        <p><b>Đột biến gene</b> là những biến đổi trong cấu trúc của gene, liên quan tới một hoặc một số cặp nucleotide. Các dạng thường gặp: <b>mất</b>, <b>thêm</b>, <b>thay thế</b> một cặp nucleotide.</p>
        <p><b>Nguyên nhân:</b> tác nhân vật lí (tia phóng xạ, tia UV…), hoá học (một số hoá chất), hoặc rối loạn trong quá trình sinh lí, sinh hoá của tế bào. <b>Vai trò:</b> đa số đột biến gene có hại, một số trung tính hoặc có lợi; là nguồn nguyên liệu cho chọn giống và tiến hoá.</p></div>
      <div class="the khung-mo-phong"><h2>2. Phòng thí nghiệm đột biến</h2>
        <div class="dieu-khien"><b>Dạng đột biến:</b><div class="nhom-nut" id="m6-dang"><button data-d="thay_the">Thay thế</button><button data-d="them">Thêm</button><button data-d="mat">Mất</button></div>
          <span id="m6-chon-nu"><b>Nucleotide:</b> <span class="nhom-nut nho" id="m6-nu"></span></span></div>
        <p class="goi-y" id="m6-hd"></p>
        <h3>Gene gốc (biểu diễn bằng mRNA)</h3><div class="m6-hang" id="m6-goc"></div><div class="m6-aa" id="m6-aa-goc"></div>
        <h3>Sau đột biến <button class="link" id="m6-khoi-phuc">↺ Khôi phục gene gốc</button></h3><div class="m6-hang" id="m6-sau"></div><div class="m6-aa" id="m6-aa-sau"></div>
        <div class="nhan-xet" id="m6-ket-luan"></div></div>
      <div class="the"><h2>3. Ví dụ thực tế: bệnh hồng cầu hình liềm</h2>
        <div class="hai-cot"><svg viewBox="0 0 260 120" width="260" role="img" aria-label="Hồng cầu bình thường và hình liềm"><ellipse cx="60" cy="55" rx="45" ry="40" fill="#e53935"/><ellipse cx="60" cy="55" rx="20" ry="16" fill="#ef9a9a"/><text x="60" y="115" text-anchor="middle" font-size="12">Bình thường</text>
          <path d="M150 85 Q190 10 245 40 Q200 35 170 85 Z" fill="#c62828"/><text x="195" y="115" text-anchor="middle" font-size="12">Hình liềm</text></svg>
          <p>Ở gene β-globin, một cặp nucleotide bị <b>thay thế</b> làm codon <b>GAG</b> (Glu) thành <b>GUG</b> (Val). Chỉ 1 amino acid thay đổi nhưng hồng cầu biến dạng hình liềm, dễ vỡ, gây thiếu máu. <button class="link" id="m6-vd">▶ Thử trên mô phỏng</button></p></div></div>`;
    const $ = (s) => khung.querySelector(s);
    khung.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => { tt.dang = b.dataset.d; ve(); }));
    $('#m6-khoi-phuc').onclick = () => { tt.hien = tt.goc; ve(); };
    $('#m6-vd').onclick = () => { tt.goc = 'AUGGUGCAUCUGACUCCUGAGGAGAAGUAA'; tt.hien = dotBien(tt.goc, 'thay_the', 20, 'U'); ve(); API.ghiHoatDongHoc('vi_du_hong_cau_liem', ''); };
    ve();
  }
  function ve() {
    const $ = (s) => K.querySelector(s);
    K.querySelectorAll('[data-d]').forEach((b) => b.classList.toggle('chon', b.dataset.d === tt.dang));
    $('#m6-chon-nu').style.display = tt.dang === 'mat' ? 'none' : '';
    $('#m6-nu').innerHTML = 'AUGC'.split('').map((x) => `<button class="${tt.nu === x ? 'chon' : ''}">${x}</button>`).join('');
    $('#m6-nu').querySelectorAll('button').forEach((b) => (b.onclick = () => { tt.nu = b.textContent; ve(); }));
    $('#m6-hd').textContent = tt.dang === 'mat' ? 'Bấm vào một nucleotide ở gene gốc để làm MẤT nó.' : tt.dang === 'them' ? `Bấm vào một nucleotide để THÊM ${tt.nu} vào ngay sau nó.` : `Bấm vào một nucleotide để THAY nó bằng ${tt.nu}.`;
    const hang = (m, laGoc, khac) => m.split('').map((x, i) => `${i && i % 3 === 0 ? '<span class="m6-vach">|</span>' : ''}<span class="m6-nu ${khac && khac.has(i) ? 'doi' : ''}" ${laGoc ? `data-i="${i + 1}" role="button" tabindex="0" aria-label="Nucleotide ${i + 1}: ${x}"` : ''}>${x}</span>`).join('');
    const khac = new Set(); for (let i = 0; i < Math.max(tt.goc.length, tt.hien.length); i++) if (tt.goc[i] !== tt.hien[i]) khac.add(i);
    $('#m6-goc').innerHTML = hang(tt.goc, true);
    $('#m6-sau').innerHTML = hang(tt.hien, false, khac);
    K.querySelectorAll('#m6-goc [data-i]').forEach((el) => { const f = () => { const v = +el.dataset.i; if (tt.dang === 'thay_the' && tt.goc[v - 1] === tt.nu) return T.thongBao('Hãy chọn nucleotide khác với nucleotide hiện tại.'); tt.hien = dotBien(tt.goc, tt.dang, v, tt.nu); ve(); API.ghiHoatDongHoc('gay_dot_bien', TEN_DANG[tt.dang] + ' tại vị trí ' + v); }; el.onclick = f; el.onkeydown = (e) => { if (e.key === 'Enter') f(); }; });
    const a = dich(tt.goc), b = dich(tt.hien);
    const veAA = (ds, so) => ds.map((x, i) => `<span class="${so && so[i] !== x ? 'khac' : ''}">${x}</span>`).join('') + '<span class="kt">KT</span>';
    $('#m6-aa-goc').innerHTML = veAA(a); $('#m6-aa-sau').innerHTML = veAA(b, a);
    const dang = nhanBiet(tt.goc, tt.hien);
    let kl;
    if (dang === 'khong') kl = 'Chưa có đột biến. Hãy chọn dạng đột biến và bấm vào một nucleotide ở gene gốc.';
    else {
      const d = soAADoi(a, b);
      kl = `<b>Dạng:</b> ${TEN_DANG[dang] || 'nhiều thay đổi'}. <b>Số amino acid khác:</b> ${d}. Chuỗi gốc ${a.length} amino acid → chuỗi mới ${b.length} amino acid.`;
      if (dang === 'thay_the') kl += d === 0 ? ' Codon mới vẫn mã hoá cùng amino acid → <b>protein không đổi</b> (đột biến trung tính).' : b.length < a.length ? ' Xuất hiện <b>codon kết thúc sớm</b> → chuỗi ngắn lại, protein thường mất chức năng.' : ' Chỉ <b>1 amino acid</b> bị thay đổi.';
      else kl += ' Đột biến mất/thêm làm <b>dịch khung đọc</b> từ điểm đột biến → các amino acid phía sau đều có thể thay đổi, hậu quả thường nặng.';
    }
    $('#m6-ket-luan').innerHTML = kl;
  }

  /* ---------- 3. Kiểm chứng ---------- */
  const chuoiAA = (s) => (String(s).match(/(Met|Phe|Leu|Ser|Tyr|Cys|Trp|Pro|His|Gln|Arg|Ile|Thr|Asn|Lys|Val|Ala|Asp|Glu|Gly)/g) || []).join('-');
  const dangTrongChu = (s) => { const c = String(s).toLowerCase(), ds = []; if (/thay thế/.test(c)) ds.push('thay_the'); if (/(^|\s)mất/.test(c)) ds.push('mat'); if (/thêm/.test(c)) ds.push('them'); return ds; };
  function kiemChung(cau, d) {
    const kc = cau.kiemChung, sai = (l) => ({ hopLe: false, lyDo: l });
    switch (kc.loai) {
      case 'nhan_biet_dang': {
        const a = sach(d.truoc), b = sach(d.sau); if (a.length < 3 || b.length < 3) return sai('Thiếu trình tự');
        const e = nhanBiet(a, b); if (!['mat', 'them', 'thay_the'].includes(e)) return sai('Hai trình tự không thể hiện đúng 1 dạng đột biến điểm');
        if (T.boKhoangTrang(kc.giaTri) !== e) return sai('Dạng đúng là ' + e);
        return T.kiemLuaChon(cau, (s) => { const ds = dangTrongChu(s); return ds.length === 1 && ds[0] === e; }, e);
      }
      case 'chuoi_sau_dot_bien': case 'so_amino_acid_doi': {
        const m = sach(d.mRNA), v = +d.viTri; if (m.length < 9 || !m.startsWith('AUG') || !(v >= 1 && v <= m.length) || !['thay_the', 'them', 'mat'].includes(d.dang)) return sai('Thiếu dữ liệu đột biến');
        const moi = dotBien(m, d.dang, v, sach(d.nucleotide) || 'A'), a = dich(m), b = dich(moi);
        if (kc.loai === 'chuoi_sau_dot_bien') { const e = b.join('-'); if (chuoiAA(kc.giaTri) !== e) return sai('Chuỗi đúng là ' + e); return T.kiemLuaChon(cau, (s) => chuoiAA(s) === e, e); }
        const e = soAADoi(a, b); if (+T.boKhoangTrang(kc.giaTri) !== e) return sai('Số amino acid đổi đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e);
      }
    }
    return sai('Loại kiểm chứng chưa hỗ trợ');
  }

  /* ---------- 4. Bộ sinh câu hỏi ---------- */
  const cau = (o) => T.taoCau(Object.assign({ chuDe: ID }, o));
  const CODON = ['UUU', 'GGC', 'AAA', 'GAA', 'UGG', 'CCU', 'GCU', 'CAU', 'ACU', 'UCU'];
  const taoGene = (n) => 'AUG' + Array.from({ length: n }, () => T.chon(CODON)).join('') + 'UAA';
  const MP = { moTa: 'Thử gây đột biến trên mô phỏng', thamSo: {} };
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'nhan_biet_dang': {
        const g = taoGene(T.ngauNhien(3, 4)), dang = T.chon(['thay_the', 'them', 'mat']), v = T.ngauNhien(4, g.length - 4);
        let nu = T.chon('AUGC'.replace(g[v - 1], '').split(''));
        const s = dotBien(g, dang, v, nu);
        const nhan = { thay_the: 'Thay thế một cặp nucleotide', them: 'Thêm một cặp nucleotide', mat: 'Mất một cặp nucleotide' };
        return cau({ kyNang, mucDo, noiDung: `${mucDo === 1 ? 'So sánh' : 'Quan sát'} trình tự (dạng mRNA) của gene trước và sau đột biến:\nTrước: ${g}\nSau:   ${s}\nĐây là dạng đột biến nào?`, dung: nhan[dang], sai: Object.keys(nhan).filter((k) => k !== dang).map((k) => [nhan[k], 'NHAM_DANG']).concat([['Đột biến nhiễm sắc thể', 'NHAM_DOT_BIEN_NST']]), goiY: 'So sánh độ dài hai trình tự trước.', giaiThich: dang === 'thay_the' ? 'Độ dài không đổi, chỉ 1 nucleotide khác → thay thế.' : `Trình tự sau ${dang === 'them' ? 'dài hơn' : 'ngắn hơn'} 1 nucleotide → ${nhan[dang].toLowerCase()}.`, moPhong: MP, kiemChung: { loai: 'nhan_biet_dang', duLieu: { truoc: g, sau: s }, giaTri: dang } });
      }
      case 'hau_qua_thay_the': {
        if (mucDo === 1) return null;
        const g = taoGene(4), v = 3 * T.ngauNhien(1, 4) + T.ngauNhien(1, 3), nu = T.chon('AUGC'.replace(g[v - 1], '').split(''));
        const a = dich(g), b = dich(dotBien(g, 'thay_the', v, nu)), e = b.join(' – ');
        if (mucDo === 2) {
          const sai = [[a.join(' – '), 'NGHI_THAY_THE_LUON_DOI_PROTEIN'], [a.slice(0, -1).join(' – '), 'QUEN_DICH_KHUNG'], [a.map((x, i) => (i === Math.floor((v - 1) / 3) ? x : T.chon(['Val', 'Arg', 'Asn']))).join(' – '), 'QUEN_DICH_KHUNG'], [a.concat(['Gly']).join(' – '), 'NHAM_DANG']];
          return cau({ kyNang, mucDo, noiDung: `Gene (dạng mRNA) ${g.match(/.{3}/g).join(' ')} mã hoá ${a.join(' – ')}. Nếu nucleotide thứ ${v} bị thay bằng ${nu} thì chuỗi amino acid mới là (dùng bảng mã di truyền chuẩn):`, dung: e, sai: sai.filter(([x]) => chuoiAA(x) !== b.join('-')), goiY: `Nucleotide thứ ${v} thuộc codon thứ ${Math.ceil(v / 3)}. Codon mới là gì?`, giaiThich: `Codon ${g.slice(Math.floor((v - 1) / 3) * 3, Math.floor((v - 1) / 3) * 3 + 3)} → ${dotBien(g, 'thay_the', v, nu).slice(Math.floor((v - 1) / 3) * 3, Math.floor((v - 1) / 3) * 3 + 3)}; chuỗi mới: ${e || '(kết thúc ngay)'}.`, moPhong: MP, kiemChung: { loai: 'chuoi_sau_dot_bien', duLieu: { mRNA: g, dang: 'thay_the', viTri: v, nucleotide: nu }, giaTri: b.join('-') } });
        }
        const d = soAADoi(a, b);
        return cau({ kyNang, mucDo, noiDung: `Gene (dạng mRNA) ${g.match(/.{3}/g).join(' ')} mã hoá ${a.join(' – ')}. Thay nucleotide thứ ${v} bằng ${nu}. Theo bảng mã chuẩn, có bao nhiêu amino acid bị thay đổi (tính cả amino acid bị mất do kết thúc sớm)?`, dung: String(d), sai: [0, 1, 2, a.length - Math.floor((v - 1) / 3), a.length].filter((x) => x !== d).map((x) => [String(x), x > 1 ? 'QUEN_DICH_KHUNG' : 'NGHI_THAY_THE_LUON_DOI_PROTEIN']), goiY: 'Thay thế chỉ ảnh hưởng 1 codon, trừ khi tạo codon kết thúc.', giaiThich: `Chuỗi mới: ${b.join(' – ') || '(trống)'} → ${d} amino acid khác.`, moPhong: MP, kiemChung: { loai: 'so_amino_acid_doi', duLieu: { mRNA: g, dang: 'thay_the', viTri: v, nucleotide: nu }, giaTri: String(d) } });
      }
      case 'hau_qua_mat_them': {
        if (mucDo === 1) return null;
        const g = taoGene(4), dang = T.chon(['mat', 'them']), v = T.ngauNhien(4, 7), nu = T.chon('AUGC'.split(''));
        const moi = dotBien(g, dang, v, nu), a = dich(g), b = dich(moi);
        if (!b.length || b.join('-') === a.join('-')) return null;
        const sai = [[a.join(' – '), 'QUEN_DICH_KHUNG'], [a.map((x, i) => (i === 1 ? b[1] || x : x)).join(' – '), 'QUEN_DICH_KHUNG'], [a.slice(0, 2).join(' – '), 'NHAM_DANG'], [b.slice().reverse().join(' – '), 'NHAM_DANG']];
        return cau({ kyNang, mucDo, noiDung: `Gene (dạng mRNA) ${g.match(/.{3}/g).join(' ')} mã hoá ${a.join(' – ')}. Nếu ${dang === 'mat' ? 'mất nucleotide thứ ' + v : 'thêm ' + nu + ' vào sau nucleotide thứ ' + v}, chuỗi amino acid mới (đọc từ AUG, theo bảng mã chuẩn) là:`, dung: b.join(' – '), sai: sai.filter(([x]) => chuoiAA(x) && chuoiAA(x) !== b.join('-')), goiY: 'Viết lại trình tự mới, chia bộ ba lại từ đầu.', giaiThich: `Trình tự mới ${moi.match(/.{1,3}/g).join(' ')} → khung đọc bị dịch → ${b.join(' – ')}.`, moPhong: MP, kiemChung: { loai: 'chuoi_sau_dot_bien', duLieu: { mRNA: g, dang, viTri: v, nucleotide: nu }, giaTri: b.join('-') } });
      }
    }
    return null;
  }

  /* ---------- 5. Ngân hàng câu khái niệm ---------- */
  const Bq = (kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich) => ({ kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, moPhong: MP });
  const NH = [
    Bq('khai_niem', 1, 'Đột biến gene là:', 'Những biến đổi trong cấu trúc của gene, liên quan tới một hoặc một số cặp nucleotide', [['Sự thay đổi số lượng nhiễm sắc thể', 'NHAM_DOT_BIEN_NST'], ['Sự tổ hợp lại các gene của bố mẹ', 'NHAM_DANG'], ['Sự thay đổi kiểu hình do môi trường', 'NGHI_LUON_CO_HAI']], 'Đột biến xảy ra ở cấp độ phân tử.', 'Đột biến gene là biến đổi cấu trúc gene ở một hoặc vài cặp nucleotide.'),
    Bq('khai_niem', 2, 'Điểm khác nhau giữa đột biến gene và biến dị tổ hợp là:', 'Đột biến gene làm biến đổi cấu trúc gene; biến dị tổ hợp chỉ tổ hợp lại các gene sẵn có', [['Cả hai đều làm thay đổi cấu trúc gene', 'NHAM_DANG'], ['Biến dị tổ hợp làm thay đổi số NST', 'NHAM_DOT_BIEN_NST'], ['Đột biến gene chỉ xảy ra ở thực vật', 'NGHI_LUON_CO_HAI']], 'Một bên tạo gene mới, một bên trộn gene cũ.', 'Đột biến tạo alen mới; biến dị tổ hợp sắp xếp lại các alen đã có.'),
    Bq('khai_niem', 3, 'Vì sao đột biến gene có thể di truyền cho thế hệ sau?', 'Vì đột biến làm thay đổi trình tự DNA, được sao chép khi DNA tái bản và có thể đi vào giao tử', [['Vì đột biến làm thay đổi protein của bố mẹ', 'NGHI_LUON_CO_HAI'], ['Vì môi trường truyền đột biến sang con', 'NHAM_DANG'], ['Vì đột biến luôn xảy ra ở NST giới tính', 'NHAM_DOT_BIEN_NST']], 'Đột biến nằm trên DNA.', 'Biến đổi trên DNA được nhân bản theo tái bản; nếu xảy ra ở tế bào sinh dục thì truyền cho con.'),
    Bq('cac_dang', 1, 'Các dạng đột biến gene thường gặp là:', 'Mất, thêm, thay thế một cặp nucleotide', [['Mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn', 'NHAM_DOT_BIEN_NST'], ['Thể ba, thể một, đa bội', 'NHAM_DOT_BIEN_NST'], ['Phân li độc lập, tổ hợp tự do', 'NHAM_DANG']], 'Ở cấp độ cặp nucleotide.', 'Ba dạng: mất, thêm, thay thế một cặp nucleotide.'),
    Bq('cac_dang', 2, 'Đột biến nào không làm thay đổi số nucleotide của gene?', 'Thay thế một cặp nucleotide', [['Mất một cặp nucleotide', 'NHAM_DANG'], ['Thêm một cặp nucleotide', 'NHAM_DANG'], ['Mất đoạn nhiễm sắc thể', 'NHAM_DOT_BIEN_NST']], 'Đổi cặp này lấy cặp khác.', 'Thay thế giữ nguyên số nucleotide, chỉ đổi loại.'),
    Bq('cac_dang', 3, 'Gene có 3000 nucleotide, sau đột biến có 2998 nucleotide. Đây có thể là dạng:', 'Mất một cặp nucleotide', [['Thêm một cặp nucleotide', 'NHAM_DANG'], ['Thay thế một cặp nucleotide', 'NHAM_DANG'], ['Thể một nhiễm', 'NHAM_DOT_BIEN_NST']], '1 cặp = 2 nucleotide.', 'Giảm 2 nucleotide = mất 1 cặp nucleotide.'),
    Bq('hau_qua_thay_the', 1, 'Đột biến thay thế một cặp nucleotide thường ảnh hưởng tới bao nhiêu codon?', 'Một codon', [['Tất cả các codon phía sau', 'QUEN_DICH_KHUNG'], ['Không codon nào', 'NGHI_THAY_THE_LUON_DOI_PROTEIN'], ['Hai codon', 'NHAM_DANG']], 'Không làm dịch khung.', 'Thay thế chỉ đổi 1 nucleotide nên chỉ 1 codon thay đổi.'),
    Bq('hau_qua_thay_the', 2, 'Vì sao có đột biến thay thế không làm thay đổi protein?', 'Vì codon mới có thể vẫn mã hoá cùng loại amino acid', [['Vì đột biến thay thế không làm đổi mRNA', 'NGHI_THAY_THE_LUON_DOI_PROTEIN'], ['Vì ribosome tự sửa đột biến', 'NHAM_DANG'], ['Vì protein không do gene quy định', 'NHAM_DANG']], 'Nhiều codon cùng mã hoá 1 amino acid (ví dụ GGU, GGC đều là Gly).', 'Mã di truyền có tính thoái hoá: GGU → GGC vẫn là Gly.'),
    Bq('hau_qua_mat_them', 1, 'Đột biến mất hoặc thêm một cặp nucleotide thường gây hậu quả nặng hơn thay thế vì:', 'Làm dịch khung đọc, các amino acid từ điểm đột biến trở đi có thể bị thay đổi', [['Chỉ làm đổi 1 amino acid', 'QUEN_DICH_KHUNG'], ['Không làm đổi mRNA', 'QUEN_DICH_KHUNG'], ['Làm thay đổi số nhiễm sắc thể', 'NHAM_DOT_BIEN_NST']], 'Bộ ba đọc liên tiếp từ AUG.', 'Mất/thêm làm lệch cách chia bộ ba từ điểm đột biến về sau.'),
    Bq('hau_qua_mat_them', 1, 'Đột biến mất 1 cặp nucleotide ngay sau codon mở đầu thường làm:', 'Thay đổi gần như toàn bộ chuỗi amino acid', [['Không thay đổi protein', 'QUEN_DICH_KHUNG'], ['Chỉ đổi amino acid cuối', 'QUEN_DICH_KHUNG'], ['Tăng số NST', 'NHAM_DOT_BIEN_NST']], 'Dịch khung từ rất sớm.', 'Khung đọc lệch từ đầu nên hầu hết amino acid đổi.'),
    Bq('hau_qua_mat_them', 3, 'Đột biến mất 3 cặp nucleotide liên tiếp trong cùng một codon thường làm:', 'Mất 1 amino acid, các amino acid còn lại không đổi', [['Dịch khung toàn bộ phía sau', 'QUEN_DICH_KHUNG'], ['Thêm 3 amino acid', 'NHAM_DANG'], ['Không ảnh hưởng gì', 'NGHI_THAY_THE_LUON_DOI_PROTEIN']], 'Mất đúng 1 bộ ba.', 'Mất trọn 1 codon thì khung đọc không lệch, chỉ mất 1 amino acid.'),
    Bq('nguyen_nhan', 1, 'Tác nhân nào sau đây có thể gây đột biến gene?', 'Tia phóng xạ, tia tử ngoại (UV)', [['Ánh sáng nhìn thấy dịu nhẹ', 'NGHI_LUON_CO_HAI'], ['Nước sạch', 'NGHI_LUON_CO_HAI'], ['Lai giống hai cây thuần chủng', 'NHAM_DANG']], 'Tác nhân vật lí năng lượng cao.', 'Tia phóng xạ, tia UV, một số hoá chất có thể gây đột biến gene.'),
    Bq('nguyen_nhan', 2, 'Vì sao nên hạn chế phơi nắng gắt và tiếp xúc hoá chất độc hại?', 'Vì tia UV và một số hoá chất có thể gây đột biến gene, tăng nguy cơ bệnh như ung thư', [['Vì chúng làm thay đổi số NST ở mọi tế bào', 'NHAM_DOT_BIEN_NST'], ['Vì chúng luôn gây đột biến có lợi', 'NGHI_LUON_CO_HAI'], ['Vì chúng làm mất hết DNA', 'NHAM_DANG']], 'Tác nhân đột biến trong đời sống.', 'UV, hoá chất là tác nhân gây đột biến, có thể dẫn tới ung thư da, ung thư khác.'),
    Bq('nguyen_nhan', 3, 'Ngoài tác nhân bên ngoài, đột biến gene còn có thể phát sinh do:', 'Rối loạn trong quá trình sinh lí, sinh hoá của tế bào (ví dụ sai sót khi tái bản DNA)', [['Học sinh ăn nhiều rau', 'NGHI_LUON_CO_HAI'], ['Lai phân tích', 'NHAM_DANG'], ['Thay đổi số lượng NST giới tính', 'NHAM_DOT_BIEN_NST']], 'Nguyên nhân bên trong.', 'Sai sót tự nhiên khi tái bản hoặc rối loạn trao đổi chất cũng gây đột biến.'),
    Bq('vai_tro', 1, 'Phần lớn đột biến gene có hại cho sinh vật vì:', 'Phá vỡ sự hài hoà trong kiểu gen đã được chọn lọc lâu dài, làm protein thay đổi', [['Đột biến luôn làm tăng kích thước cơ thể', 'NGHI_LUON_CO_HAI'], ['Đột biến làm mất nhiễm sắc thể', 'NHAM_DOT_BIEN_NST'], ['Đột biến không ảnh hưởng tới protein', 'NGHI_THAY_THE_LUON_DOI_PROTEIN']], 'Kiểu gen đã thích nghi qua tiến hoá.', 'Đột biến làm rối loạn tổng hợp protein, phá vỡ hài hoà kiểu gen.'),
    Bq('vai_tro', 2, 'Nhận định nào đúng về vai trò của đột biến gene?', 'Đa số có hại, một số trung tính hoặc có lợi, là nguồn nguyên liệu cho chọn giống và tiến hoá', [['Mọi đột biến gene đều có hại', 'NGHI_LUON_CO_HAI'], ['Mọi đột biến gene đều có lợi', 'NGHI_LUON_CO_HAI'], ['Đột biến gene không có vai trò gì', 'NGHI_LUON_CO_HAI']], 'Không phải lúc nào cũng có hại.', 'Đột biến chủ yếu có hại nhưng vẫn có loại có lợi/trung tính, tạo nguyên liệu cho tiến hoá.'),
    Bq('vai_tro', 3, 'Trong chọn giống, người ta có thể chủ động gây đột biến để:', 'Tạo nguồn biến dị mới, rồi chọn lọc các đột biến có lợi (ví dụ giống lúa năng suất cao)', [['Làm mọi cây trồng giống hệt nhau', 'NGHI_LUON_CO_HAI'], ['Loại bỏ hoàn toàn gene có hại', 'NHAM_DANG'], ['Tăng số NST của mọi giống', 'NHAM_DOT_BIEN_NST']], 'Đột biến + chọn lọc.', 'Gây đột biến tạo biến dị, sau đó chọn lọc giữ đột biến có lợi.')
  ].map((c, i) => Object.assign(cau(c), { ma: 'm6-' + (i + 1) }));

  /* ---------- 6. Đăng ký ---------- */

  /* ---------- Thử thách trong mô phỏng ---------- */
  const THU_THACH = [
    { ma: 'm6-tt1', kyNang: 'hau_qua_thay_the', mucDo: 3, de: 'Gây một đột biến THAY THẾ mà chuỗi amino acid KHÔNG thay đổi.', goiY: 'Thử đổi nucleotide thứ ba của một codon (ví dụ GGC → GGU vẫn là Gly).', giaiThich: 'Nhiều codon cùng mã hoá một amino acid, nên có đột biến thay thế không làm đổi protein (đột biến trung tính).',
      batDau() { tt.goc = GOC; tt.hien = GOC; tt.dang = 'thay_the'; ve(); },
      kiemTra() { const d = nhanBiet(tt.goc, tt.hien); if (d !== 'thay_the') return { dat: false, phanHoi: 'Em cần một đột biến thay thế.' }; return dich(tt.goc).join() === dich(tt.hien).join() ? { dat: true, phanHoi: 'Protein không đổi – đột biến trung tính.' } : { dat: false, phanHoi: 'Chuỗi amino acid đã bị thay đổi.' }; },
      giaiMau() { tt.goc = GOC; tt.hien = dotBien(GOC, 'thay_the', 9, 'U'); ve(); } },
    { ma: 'm6-tt2', kyNang: 'hau_qua_thay_the', mucDo: 3, de: 'Gây một đột biến THAY THẾ làm xuất hiện codon kết thúc sớm (chuỗi amino acid ngắn lại).', goiY: 'Các codon kết thúc: UAA, UAG, UGA. Codon UGG (Trp) chỉ cần đổi 1 nucleotide.', giaiThich: 'Codon kết thúc sớm làm protein bị cắt ngắn, thường mất chức năng.',
      batDau() { tt.goc = GOC; tt.hien = GOC; tt.dang = 'thay_the'; ve(); },
      kiemTra() { if (nhanBiet(tt.goc, tt.hien) !== 'thay_the') return { dat: false, phanHoi: 'Em cần một đột biến thay thế.' }; return dich(tt.hien).length < dich(tt.goc).length ? { dat: true, phanHoi: 'Chuỗi ngắn lại do codon kết thúc sớm.' } : { dat: false, phanHoi: 'Chưa xuất hiện codon kết thúc sớm.' }; },
      giaiMau() { tt.goc = GOC; tt.hien = dotBien(GOC, 'thay_the', 18, 'A'); ve(); } },
    { ma: 'm6-tt3', kyNang: 'hau_qua_mat_them', mucDo: 2, de: 'Gây một đột biến MẤT hoặc THÊM làm ít nhất 3 amino acid bị thay đổi.', goiY: 'Mất/thêm ở gần đầu gene làm dịch khung đọc nhiều codon.', giaiThich: 'Mất/thêm 1 nucleotide làm lệch khung đọc từ điểm đột biến về sau.',
      batDau() { tt.goc = GOC; tt.hien = GOC; tt.dang = 'mat'; ve(); },
      kiemTra() { const d = nhanBiet(tt.goc, tt.hien); if (d !== 'mat' && d !== 'them') return { dat: false, phanHoi: 'Em cần đột biến mất hoặc thêm.' }; const n = soAADoi(dich(tt.goc), dich(tt.hien)); return n >= 3 ? { dat: true, phanHoi: `${n} amino acid bị thay đổi.` } : { dat: false, phanHoi: `Mới có ${n} amino acid thay đổi.` }; },
      giaiMau() { tt.goc = GOC; tt.hien = dotBien(GOC, 'mat', 5); ve(); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'khai_niem', ten: 'Khái niệm', moTa: 'Đột biến gene là gì, phân biệt với biến dị khác' },
      { ma: 'cac_dang', ten: 'Các dạng đột biến', moTa: 'Mất, thêm, thay thế một cặp nucleotide' },
      { ma: 'nhan_biet_dang', ten: 'Nhận biết dạng', moTa: 'So sánh trình tự trước/sau để nhận dạng' },
      { ma: 'hau_qua_thay_the', ten: 'Hậu quả thay thế', moTa: 'Thay thế đổi 1 codon: không đổi, đổi 1 amino acid hoặc kết thúc sớm' },
      { ma: 'hau_qua_mat_them', ten: 'Hậu quả mất/thêm', moTa: 'Mất/thêm làm dịch khung đọc' },
      { ma: 'nguyen_nhan', ten: 'Nguyên nhân', moTa: 'Tác nhân vật lí, hoá học, rối loạn sinh lí' },
      { ma: 'vai_tro', ten: 'Vai trò', moTa: 'Có hại, trung tính, có lợi; nguyên liệu chọn giống, tiến hoá' }
    ],
    maLoi: [
      { ma: 'NHAM_DOT_BIEN_NST', ten: 'Nhầm với đột biến NST', giaiThich: 'Đột biến gene xảy ra ở cặp nucleotide; đột biến NST là thay đổi cấu trúc hoặc số lượng NST.', moPhongGoiY: { moTa: 'Gây đột biến 1 cặp nucleotide', thamSo: { dang: 'thay_the' } } },
      { ma: 'NGHI_LUON_CO_HAI', ten: 'Nghĩ đột biến luôn có hại (hoặc luôn có lợi)', giaiThich: 'Đa số có hại, nhưng có đột biến trung tính hoặc có lợi.', moPhongGoiY: { moTa: 'Thử thay GGC → GGU (vẫn là Gly)', thamSo: { dang: 'thay_the' } } },
      { ma: 'QUEN_DICH_KHUNG', ten: 'Quên dịch khung đọc', giaiThich: 'Mất/thêm 1 nucleotide làm lệch cách chia bộ ba từ điểm đột biến.', moPhongGoiY: { moTa: 'Thử đột biến mất', thamSo: { dang: 'mat' } } },
      { ma: 'NGHI_THAY_THE_LUON_DOI_PROTEIN', ten: 'Nghĩ thay thế luôn đổi protein', giaiThich: 'Codon mới có thể mã hoá cùng amino acid nên protein không đổi.', moPhongGoiY: { moTa: 'Thử đột biến thay thế', thamSo: { dang: 'thay_the' } } },
      { ma: 'NHAM_DANG', ten: 'Nhầm dạng đột biến', giaiThich: 'Mất: ngắn đi; thêm: dài ra; thay thế: độ dài không đổi.', moPhongGoiY: { moTa: 'So sánh 3 dạng đột biến', thamSo: { dang: 'them' } } }
    ],
    phamViKienThuc: 'Đột biến gene: biến đổi trong cấu trúc gene liên quan tới một hoặc một số cặp nucleotide; 3 dạng mất, thêm, thay thế một cặp nucleotide; thay thế ảnh hưởng 1 codon (có thể không đổi amino acid, đổi 1 amino acid hoặc tạo codon kết thúc sớm); mất/thêm làm dịch khung đọc; nguyên nhân: tác nhân vật lí (phóng xạ, UV), hoá học, rối loạn sinh lí sinh hoá tế bào; vai trò: đa số có hại, một số trung tính/có lợi, nguyên liệu cho chọn giống và tiến hoá; ví dụ: hồng cầu hình liềm (GAG → GUG, Glu → Val). Gene được biểu diễn bằng trình tự mRNA tương ứng bắt đầu bằng AUG. Dùng bảng mã di truyền chuẩn. moPhong.thamSo dạng {"dang":"mat"} (thay_the | them | mat).',
    quyUocKiemChung: 'duLieu là chuỗi JSON. nhan_biet_dang: {"truoc":"AUGUUUGGC","sau":"AUGUUGGC"} → "mat" | "them" | "thay_the". chuoi_sau_dot_bien: {"mRNA":"AUG…UAA","dang":"thay_the","viTri":5,"nucleotide":"A"} (viTri tính từ 1; "them" là thêm vào SAU vị trí viTri) → chuỗi amino acid sau đột biến "Met-Phe-…" (dừng ở codon kết thúc). so_amino_acid_doi: như trên → số vị trí amino acid khác nhau.',
    loaiKiemChung: ['nhan_biet_dang', 'chuoi_sau_dot_bien', 'so_amino_acid_doi'],
    veHoc,
    moPhongTheo(ts) { if (ts && TEN_DANG[ts.dang]) tt.dang = ts.dang; tt.goc = GOC; tt.hien = GOC; if (K) ve(); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_dot_bien_gene', ten: 'Thám tử đột biến' },
    kiemThu() {
      return [
        { ten: 'Gene gốc dịch đúng Met-Phe-Gly-Lys-Glu-Trp-Pro', dat: dich(GOC).join('-') === 'Met-Phe-Gly-Lys-Glu-Trp-Pro' },
        { ten: 'Nhận biết đúng 3 dạng đột biến', dat: nhanBiet('AUGUUU', 'AUGUU') === 'mat' && nhanBiet('AUGUUU', 'AUGUUUA') === 'them' && nhanBiet('AUGUUU', 'AUGUUC') === 'thay_the' },
        { ten: 'Ví dụ hồng cầu liềm: Glu → Val', dat: maHoa('GAG') === 'Glu' && maHoa('GUG') === 'Val' }
      ];
    }
  });
})();
