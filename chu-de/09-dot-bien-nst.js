/* =========================================================
   CHỦ ĐỀ 9: ĐỘT BIẾN NHIỄM SẮC THỂ
   Đột biến cấu trúc (mất, lặp, đảo, chuyển đoạn) và số lượng (lệch bội, đa bội)
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const ID = 'dot-bien-nst';

  /* ---------- 1. Kiến thức nền ---------- */
  const NST1 = 'ABCD.EFGH', NST2 = 'MNO.PQR';
  // Nhận biết dạng đột biến cấu trúc từ trình tự trước/sau ('.' là tâm động)
  const nhanBiet = (truoc, sau) => {
    const a = String(truoc).replace(/\./g, ''), b = String(sau).replace(/\./g, '');
    if (!a || !b || a === b) return null;
    if ([...b].some((x) => !a.includes(x))) return 'chuyen_doan';
    if (b.length < a.length) return 'mat_doan';
    if (b.length > a.length) return 'lap_doan';
    return [...a].sort().join('') === [...b].sort().join('') ? 'dao_doan' : null;
  };
  const TEN_CT = { mat_doan: 'Mất đoạn', lap_doan: 'Lặp đoạn', dao_doan: 'Đảo đoạn', chuyen_doan: 'Chuyển đoạn' };
  const soNSTThe = (hai_n, the) => { const n = hai_n / 2; return { mot: hai_n - 1, ba: hai_n + 1, tam_boi: 3 * n, tu_boi: 4 * n }[the]; };
  const TEN_THE = { mot: 'Thể một (2n − 1)', ba: 'Thể ba (2n + 1)', tam_boi: 'Tam bội (3n)', tu_boi: 'Tứ bội (4n)' };

  /* ---------- 2. Phần Học ---------- */
  const tt = { nst1: NST1.split(''), nst2: NST2.split(''), che: 'mat_doan', chon: [], soLuong: [2, 2, 2] };
  let K = null, API = null;
  const MAU_DOAN = { A: '#ef5350', B: '#ab47bc', C: '#5c6bc0', D: '#29b6f6', E: '#26a69a', F: '#9ccc65', G: '#ffca28', H: '#ff7043', M: '#8d6e63', N: '#78909c', O: '#a1887f', P: '#90a4ae', Q: '#bcaaa4', R: '#b0bec5' };

  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `<style>.m9-nst{display:flex;align-items:center;gap:2px;margin:8px 0;flex-wrap:wrap}.m9-doan{width:40px;height:34px;display:flex;align-items:center;justify-content:center;font-weight:800;color:#fff;border-radius:6px;cursor:pointer;border:3px solid transparent;user-select:none}
      .m9-doan.chon{border-color:#212121;transform:translateY(-4px)}.m9-tam{width:14px;height:14px;border-radius:50%;background:#263238;margin:0 4px}.m9-ten{width:70px;font-weight:700;flex:none}
      .m9-cap{display:flex;gap:18px;justify-content:center;flex-wrap:wrap}.m9-cap>div{text-align:center}</style>
      <div class="the"><h2>1. Đột biến nhiễm sắc thể</h2>
        <p>Đột biến NST gồm <b>đột biến cấu trúc</b> (thay đổi cấu trúc NST: <b>mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn</b>) và <b>đột biến số lượng</b> (thay đổi số lượng NST: <b>lệch bội</b> ở một hoặc một số cặp, <b>đa bội</b> ở toàn bộ bộ NST). Nguyên nhân: tác nhân vật lí, hoá học, rối loạn phân li NST trong phân bào.</p></div>
      <div class="the khung-mo-phong"><h2>2. Đột biến cấu trúc NST</h2>
        <div class="dieu-khien"><div class="nhom-nut" id="m9-che">${Object.entries(TEN_CT).map(([k, v]) => `<button data-che="${k}">${v}</button>`).join('')}</div><button class="nut phu nho" id="m9-lai">↺ Khôi phục</button></div>
        <p class="goi-y" id="m9-hd"></p>
        <div class="m9-nst" id="m9-n1"></div><div class="m9-nst" id="m9-n2"></div>
        <div class="hang-nut"><button class="nut" id="m9-ap">Thực hiện đột biến</button></div>
        <p class="nhan-xet" id="m9-kq"></p></div>
      <div class="the khung-mo-phong" id="m9-sl"><h2>3. Đột biến số lượng NST (tế bào 2n = 6)</h2>
        <p class="goi-y">Bấm + / − để thêm, bớt một chiếc NST ở một cặp; hoặc chọn nhân cả bộ NST.</p>
        <div class="hang-nut"><button class="nut phu nho" data-bo="2">Bình thường 2n</button><button class="nut phu nho" data-bo="3">Tam bội 3n</button><button class="nut phu nho" data-bo="4">Tứ bội 4n</button></div>
        <div class="hai-cot"><svg viewBox="0 0 360 240" width="360" id="m9-te-bao" role="img" aria-label="Tế bào với bộ NST"></svg><div><div class="m9-cap" id="m9-nut-cap"></div><p class="nhan-xet" id="m9-ten-the"></p><svg viewBox="0 0 200 130" width="200" id="m9-cay" aria-hidden="true"></svg></div></div></div>
      <div class="the"><h2>4. Cơ chế phát sinh thể lệch bội</h2>
        <svg class="mo-phong" viewBox="0 0 820 220" role="img" aria-label="Sơ đồ rối loạn phân li tạo thể ba, thể một">
          <text x="140" y="24" text-anchor="middle" font-weight="700">Bố hoặc mẹ (2n)</text><text x="560" y="24" text-anchor="middle" font-weight="700">Bên kia (2n) giảm phân bình thường</text>
          <text x="140" y="44" text-anchor="middle" font-size="12" fill="#c62828">1 cặp NST không phân li</text>
          <rect x="40" y="60" width="90" height="40" rx="8" fill="#ffcdd2"/><text x="85" y="85" text-anchor="middle" font-weight="700">n + 1</text>
          <rect x="150" y="60" width="90" height="40" rx="8" fill="#ffe0b2"/><text x="195" y="85" text-anchor="middle" font-weight="700">n − 1</text>
          <rect x="515" y="60" width="90" height="40" rx="8" fill="#c8e6c9"/><text x="560" y="85" text-anchor="middle" font-weight="700">n</text>
          <path d="M85 100 L300 160 M195 100 L520 160 M560 100 L330 160 M560 100 L560 160" stroke="#90a4ae" fill="none"/>
          <rect x="240" y="160" width="130" height="44" rx="8" fill="#ef9a9a"/><text x="305" y="187" text-anchor="middle" font-weight="700">2n + 1 (thể ba)</text>
          <rect x="490" y="160" width="140" height="44" rx="8" fill="#ffcc80"/><text x="560" y="187" text-anchor="middle" font-weight="700">2n − 1 (thể một)</text></svg>
        <div class="the-vi-du"><div><b>Hội chứng Down</b><br>3 NST số 21 (thể ba). Người bệnh thấp, má phệ, lưỡi dày, si đần bẩm sinh, thường vô sinh. Nguy cơ tăng khi mẹ sinh con ở tuổi cao.</div>
          <div><b>Hội chứng Turner</b><br>Nữ chỉ có 1 NST giới tính X (OX). Lùn, cổ ngắn, tuyến vú không phát triển, thường vô sinh.</div>
          <div><b>Mất đoạn NST số 21</b><br>Gây ung thư máu – ví dụ đột biến cấu trúc có hại ở người.</div>
          <div><b>Thể đa bội ở thực vật</b><br>Tế bào to, cơ quan sinh dưỡng lớn, sinh trưởng mạnh. Ứng dụng: dưa hấu, chuối tam bội không hạt.</div></div></div>`;
    const $ = (s) => khung.querySelector(s);
    khung.querySelectorAll('[data-che]').forEach((b) => (b.onclick = () => { tt.che = b.dataset.che; tt.chon = []; veCT(); }));
    $('#m9-lai').onclick = () => { tt.nst1 = NST1.split(''); tt.nst2 = NST2.split(''); tt.chon = []; veCT(); $('#m9-kq').innerHTML = ''; };
    $('#m9-ap').onclick = apDung;
    khung.querySelectorAll('[data-bo]').forEach((b) => (b.onclick = () => { tt.soLuong = [1, 1, 1].map(() => +b.dataset.bo); veSL(); API.ghiHoatDongHoc('doi_bo_nst', b.textContent); }));
    veCT(); veSL();
  }

  function veCT() {
    const $ = (s) => K.querySelector(s);
    K.querySelectorAll('[data-che]').forEach((b) => b.classList.toggle('chon', b.dataset.che === tt.che));
    $('#m9-hd').textContent = tt.che === 'chuyen_doan' ? 'Chọn 1 hoặc nhiều đoạn liền nhau ở NST thứ nhất (không gồm tâm động), đoạn đó sẽ chuyển sang cuối NST thứ hai.' : 'Bấm chọn đoạn đầu và đoạn cuối (liền nhau, cùng một phía tâm động) trên NST thứ nhất.';
    const ve = (ds, ten, chonDuoc) => `<span class="m9-ten">${ten}</span>` + ds.map((x, i) => (x === '.' ? '<span class="m9-tam" title="Tâm động"></span>' : `<span class="m9-doan ${chonDuoc && tt.chon.includes(i) ? 'chon' : ''}" style="background:${MAU_DOAN[x] || '#999'}" ${chonDuoc ? `data-i="${i}" role="button" tabindex="0"` : ''}>${x}</span>`)).join('');
    $('#m9-n1').innerHTML = ve(tt.nst1, 'NST 1', true);
    $('#m9-n2').innerHTML = tt.che === 'chuyen_doan' || tt.nst2.join('') !== NST2 ? ve(tt.nst2, 'NST 2', false) : '';
    K.querySelectorAll('#m9-n1 [data-i]').forEach((el) => { const f = () => { const i = +el.dataset.i; if (tt.chon.includes(i)) tt.chon = tt.chon.filter((x) => x !== i); else tt.chon = tt.chon.length >= 2 ? [i] : tt.chon.concat(i); veCT(); }; el.onclick = f; el.onkeydown = (e) => { if (e.key === 'Enter') f(); }; });
  }
  function apDung() {
    const $ = (s) => K.querySelector(s);
    if (!tt.chon.length) return T.thongBao('Hãy chọn đoạn NST trước.');
    const a = Math.min(...tt.chon), b = Math.max(...tt.chon), doan = tt.nst1.slice(a, b + 1);
    if (doan.includes('.')) return T.thongBao('Đoạn chọn không được chứa tâm động.', 'loi');
    if (tt.che === 'dao_doan' && doan.length < 2) return T.thongBao('Đảo đoạn cần chọn ít nhất 2 đoạn.', 'loi');
    const truoc = tt.nst1.join('');
    if (tt.che === 'mat_doan') tt.nst1.splice(a, doan.length);
    else if (tt.che === 'lap_doan') tt.nst1.splice(b + 1, 0, ...doan);
    else if (tt.che === 'dao_doan') tt.nst1.splice(a, doan.length, ...doan.slice().reverse());
    else { tt.nst1.splice(a, doan.length); tt.nst2 = tt.nst2.concat(doan); }
    const sau = tt.nst1.join('');
    const hauQua = { mat_doan: 'Mất đoạn làm giảm số lượng gene trên NST, thường gây hậu quả nặng (ví dụ mất đoạn NST số 21 gây ung thư máu ở người).', lap_doan: 'Lặp đoạn làm tăng số lượng gene, có thể tăng hoặc giảm cường độ biểu hiện tính trạng.', dao_doan: 'Đảo đoạn làm thay đổi trình tự gene trên NST, thường ít ảnh hưởng đến sức sống.', chuyen_doan: 'Chuyển đoạn làm thay đổi vị trí gene giữa các NST, có thể làm giảm khả năng sinh sản.' }[tt.che];
    $('#m9-kq').innerHTML = `<b>${TEN_CT[tt.che]}:</b> ${truoc.replace('.', '•')} → ${sau.replace('.', '•')}${tt.che === 'chuyen_doan' ? `; NST 2: ${tt.nst2.join('').replace('.', '•')}` : ''}. ${hauQua}`;
    tt.chon = []; veCT();
    API.ghiHoatDongHoc('dot_bien_cau_truc', TEN_CT[tt.che]);
  }
  function veSL() {
    const $ = (s) => K.querySelector(s), MAU = ['#e53935', '#1e88e5', '#43a047'], sl = tt.soLuong;
    let s = '<ellipse cx="180" cy="120" rx="170" ry="110" fill="#fff8e1" stroke="#ffb74d" stroke-width="3"/>';
    sl.forEach((k, p) => { for (let j = 0; j < k; j++) { const x = 70 + p * 110 + (j - (k - 1) / 2) * 22, L = 70 - p * 14; s += `<rect x="${x - 5}" y="${120 - L / 2}" width="10" height="${L}" rx="5" fill="${MAU[p]}"/><circle cx="${x}" cy="${120 - L * 0.1}" r="3" fill="#263238"/>`; } s += `<text x="${70 + p * 110}" y="215" text-anchor="middle" font-size="12">Cặp ${p + 1}: ${k} chiếc</text>`; });
    $('#m9-te-bao').innerHTML = s;
    $('#m9-nut-cap').innerHTML = sl.map((k, p) => `<div>Cặp ${p + 1}<br><span class="nhom-nut nho"><button data-p="${p}" data-d="-1">−</button><button data-p="${p}" data-d="1">+</button></span></div>`).join('');
    K.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => { const p = +b.dataset.p; tt.soLuong[p] = Math.max(1, Math.min(4, tt.soLuong[p] + +b.dataset.d)); veSL(); API.ghiHoatDongHoc('doi_so_nst', tt.soLuong.join('-')); }));
    const tong = sl.reduce((a, b) => a + b, 0);
    let ten;
    if (sl.every((k) => k === sl[0])) ten = { 1: 'Đơn bội (n = 3) – như giao tử', 2: 'Bình thường – lưỡng bội 2n = 6', 3: 'Thể tam bội 3n = 9 (đa bội lẻ)', 4: 'Thể tứ bội 4n = 12 (đa bội chẵn)' }[sl[0]];
    else if (sl.filter((k) => k === 3).length === 1 && sl.filter((k) => k === 2).length === 2) ten = 'Thể ba (2n + 1) – lệch bội: 1 cặp có 3 chiếc';
    else if (sl.filter((k) => k === 1).length === 1 && sl.filter((k) => k === 2).length === 2) ten = 'Thể một (2n − 1) – lệch bội: 1 cặp chỉ còn 1 chiếc';
    else ten = 'Dạng lệch bội khác (nhiều cặp thay đổi)';
    $('#m9-ten-the').innerHTML = `<b>${ten}</b><br>Tổng số NST: ${tong}.`;
    const boi = sl.every((k) => k === sl[0]) ? sl[0] : 2, h = 30 + boi * 22;
    $('#m9-cay').innerHTML = `<rect x="95" y="${125 - h}" width="10" height="${h}" fill="#6d4c41"/><ellipse cx="100" cy="${125 - h}" rx="${20 + boi * 12}" ry="${14 + boi * 8}" fill="#66bb6a"/><text x="100" y="128" text-anchor="middle" font-size="10">${boi >= 3 ? 'Đa bội: cơ quan sinh dưỡng to hơn' : ''}</text>`;
  }

  /* ---------- 3. Kiểm chứng ---------- */
  const dangTrongChu = (s) => { const c = String(s).toLowerCase(); return ['mat_doan', 'lap_doan', 'dao_doan', 'chuyen_doan'].filter((k) => c.includes(TEN_CT[k].toLowerCase())); };
  function kiemChung(cau, d) {
    const kc = cau.kiemChung, gt = T.boKhoangTrang(kc.giaTri), sai = (l) => ({ hopLe: false, lyDo: l });
    switch (kc.loai) {
      case 'nhan_biet_cau_truc': { const e = nhanBiet(d.truoc, d.sau); if (!e) return sai('Hai trình tự không thể hiện rõ một dạng đột biến cấu trúc'); if (gt !== e) return sai('Dạng đúng là ' + e); return T.kiemLuaChon(cau, (s) => { const ds = dangTrongChu(s); return ds.length === 1 && ds[0] === e; }, e); }
      case 'so_nst_the_dot_bien': { const h = +d.hai_n; if (!(h > 0) || h % 2 || !TEN_THE[d.the]) return sai('Thiếu dữ liệu'); const e = soNSTThe(h, d.the); if (+gt !== e) return sai('Đáp án đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e); }
      case 'giao_tu_roi_loan': { const n = +d.n; if (!(n > 1) || !['thua', 'thieu'].includes(d.loai)) return sai('Thiếu dữ liệu'); const e = d.loai === 'thua' ? n + 1 : n - 1; if (+gt !== e) return sai('Đáp án đúng là ' + e); return T.kiemLuaChon(cau, T.khopSo(e), e); }
    }
    return sai('Loại kiểm chứng chưa hỗ trợ');
  }

  /* ---------- 4. Bộ sinh câu hỏi ---------- */
  const cau = (o) => T.taoCau(Object.assign({ chuDe: ID }, o));
  const MPC = (che) => ({ moTa: 'Thử ' + TEN_CT[che].toLowerCase() + ' trên mô phỏng', thamSo: { phan: 'cau_truc', che } });
  const MPS = { moTa: 'Thử thay đổi số lượng NST', thamSo: { phan: 'so_luong' } };
  function taoDotBienCT(dang) {
    const a = NST1.split('');
    const viTri = [0, 1, 2, 3, 5, 6, 7, 8]; // không có tâm động (vị trí 4)
    const ben = T.chon([[0, 1, 2, 3], [5, 6, 7, 8]]), i = T.chon(ben.slice(0, -1)), j = T.chon(ben.filter((x) => x > i));
    void viTri;
    const doan = a.slice(i, j + 1); let b = a.slice();
    if (dang === 'mat_doan') b.splice(i, doan.length);
    else if (dang === 'lap_doan') b.splice(j + 1, 0, ...doan);
    else if (dang === 'dao_doan') b.splice(i, doan.length, ...doan.slice().reverse());
    else { b.splice(i, doan.length); b = b.concat(['M', 'N']); }
    return [a.join(''), b.join('')];
  }
  function taoCauHoi(kyNang, mucDo) {
    switch (kyNang) {
      case 'nhan_biet_cau_truc': {
        const dang = T.chon(Object.keys(TEN_CT)), [a, b] = taoDotBienCT(dang);
        if (nhanBiet(a, b) !== dang) return null;
        return cau({ kyNang, mucDo, noiDung: `Một NST có trình tự các đoạn ${a.replace('.', '•')} (• là tâm động). Sau đột biến, NST có trình tự ${b.replace('.', '•')}${dang === 'chuyen_doan' ? ' (đoạn MN vốn thuộc một NST khác)' : ''}. Đây là dạng đột biến nào?`, dung: TEN_CT[dang], sai: Object.keys(TEN_CT).filter((k) => k !== dang).map((k) => [TEN_CT[k], 'NHAM_DAO_CHUYEN']).concat([['Thể ba nhiễm', 'NHAM_LECH_BOI_DA_BOI']]), goiY: 'So sánh số đoạn và thứ tự các đoạn trước/sau.', giaiThich: { mat_doan: 'NST mất một số đoạn → mất đoạn.', lap_doan: 'Một đoạn xuất hiện 2 lần → lặp đoạn.', dao_doan: 'Đủ các đoạn nhưng một đoạn đảo ngược thứ tự → đảo đoạn.', chuyen_doan: 'Xuất hiện đoạn của NST khác → chuyển đoạn.' }[dang], moPhong: MPC(dang), kiemChung: { loai: 'nhan_biet_cau_truc', duLieu: { truoc: a, sau: b }, giaTri: dang } });
      }
      case 'tinh_so_nst': {
        const [h, ten] = T.chon([[46, 'người'], [24, 'lúa'], [14, 'đậu Hà Lan'], [8, 'ruồi giấm'], [20, 'ngô']]);
        const the = mucDo === 1 ? T.chon(['mot', 'ba']) : T.chon(['tam_boi', 'tu_boi', 'mot', 'ba']);
        const e = soNSTThe(h, the), n = h / 2;
        const sai = [h + 1, h - 1, 3 * n, 4 * n, h + 3, h * 3, h * 2].filter((x) => x !== e).map((x) => [String(x), x === h * 3 || x === h * 2 ? 'TINH_SAI_SO_NST' : 'NHAM_LECH_BOI_DA_BOI']);
        return cau({ kyNang, mucDo, noiDung: `Ở ${ten} (2n = ${h}), tế bào sinh dưỡng của ${TEN_THE[the].split(' (')[0].toLowerCase()} có bao nhiêu NST?`, dung: String(e), sai: T.xaoTron(sai), goiY: the === 'mot' || the === 'ba' ? 'Lệch bội: thêm/bớt 1 chiếc ở 1 cặp.' : 'Đa bội: n = 2n/2, rồi nhân với số bộ.', giaiThich: `${TEN_THE[the]}: ${e} NST.`, moPhong: MPS, kiemChung: { loai: 'so_nst_the_dot_bien', duLieu: { hai_n: h, the }, giaTri: String(e) } });
      }
      case 'co_che_roi_loan_phan_li': {
        if (mucDo === 1) return null;
        const [h, ten] = T.chon([[46, 'người'], [8, 'ruồi giấm'], [24, 'lúa']]), n = h / 2, loai = T.chon(['thua', 'thieu']), e = loai === 'thua' ? n + 1 : n - 1;
        return cau({ kyNang, mucDo, noiDung: `Ở ${ten} (2n = ${h}), một cặp NST không phân li trong giảm phân. Giao tử ${loai === 'thua' ? 'thừa' : 'thiếu'} NST chứa bao nhiêu NST?`, dung: String(e), sai: [n, h, loai === 'thua' ? n - 1 : n + 1, h + 1].filter((x) => x !== e).map((x) => [String(x), x === h || x === h + 1 ? 'TINH_SAI_SO_NST' : 'NHAM_LECH_BOI_DA_BOI']), goiY: 'Giao tử bình thường có n NST.', giaiThich: `Giao tử ${loai === 'thua' ? 'n + 1' : 'n − 1'} = ${e} NST.`, moPhong: MPS, kiemChung: { loai: 'giao_tu_roi_loan', duLieu: { n, loai }, giaTri: String(e) } });
      }
    }
    return null;
  }

  /* ---------- 5. Ngân hàng câu khái niệm ---------- */
  const Bq = (kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, mp) => ({ kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, moPhong: mp });
  const NH = [
    Bq('dang_cau_truc', 1, 'Các dạng đột biến cấu trúc NST gồm:', 'Mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn', [['Mất, thêm, thay thế một cặp nucleotide', 'NHAM_DOT_BIEN_GENE'], ['Thể một, thể ba, tam bội', 'NHAM_LECH_BOI_DA_BOI'], ['Nguyên phân, giảm phân', 'NHAM_DOT_BIEN_GENE']], 'Đột biến liên quan tới "đoạn" NST.', 'Bốn dạng đột biến cấu trúc: mất, lặp, đảo, chuyển đoạn.', MPC('mat_doan')),
    Bq('dang_cau_truc', 2, 'Dạng đột biến cấu trúc nào làm tăng số lượng gene trên NST?', 'Lặp đoạn', [['Mất đoạn', 'NHAM_DAO_CHUYEN'], ['Đảo đoạn', 'NHAM_DAO_CHUYEN'], ['Thể một', 'NHAM_LECH_BOI_DA_BOI']], 'Một đoạn xuất hiện 2 lần.', 'Lặp đoạn làm một đoạn NST (và gene trên đó) lặp lại.', MPC('lap_doan')),
    Bq('dang_cau_truc', 2, 'Dạng đột biến nào không làm thay đổi số lượng gene trên một NST?', 'Đảo đoạn', [['Mất đoạn', 'NHAM_DAO_CHUYEN'], ['Lặp đoạn', 'NHAM_DAO_CHUYEN'], ['Thể ba', 'NHAM_LECH_BOI_DA_BOI']], 'Chỉ đổi thứ tự.', 'Đảo đoạn chỉ làm đảo ngược trình tự một đoạn, không thêm bớt gene.', MPC('dao_doan')),
    Bq('dang_cau_truc', 3, 'Đột biến mất đoạn thường gây hậu quả nặng hơn đảo đoạn vì:', 'Mất đoạn làm mất gene, còn đảo đoạn chỉ thay đổi trình tự gene', [['Đảo đoạn làm mất nhiều gene hơn', 'NHAM_DAO_CHUYEN'], ['Mất đoạn làm tăng số NST', 'NHAM_LECH_BOI_DA_BOI'], ['Hai dạng gây hậu quả như nhau', 'NHAM_DAO_CHUYEN']], 'Mất gene thì sao?', 'Mất đoạn làm mất vật chất di truyền nên hậu quả thường nặng.', MPC('mat_doan')),
    Bq('nhan_biet_cau_truc', 1, 'NST có trình tự ABCD•EFGH bị đột biến thành ABCD•EFEFGH. Đây là:', 'Lặp đoạn', [['Mất đoạn', 'NHAM_DAO_CHUYEN'], ['Đảo đoạn', 'NHAM_DAO_CHUYEN'], ['Chuyển đoạn', 'NHAM_DAO_CHUYEN']], 'Đoạn EF xuất hiện mấy lần?', 'Đoạn EF lặp lại 2 lần → lặp đoạn.', MPC('lap_doan')),
    Bq('dang_so_luong', 1, 'Thể lệch bội là:', 'Cơ thể có số NST thay đổi ở một hoặc một số cặp', [['Cơ thể có bộ NST tăng lên bội số của n (lớn hơn 2n)', 'NHAM_LECH_BOI_DA_BOI'], ['Cơ thể bị mất một đoạn NST', 'NHAM_DOT_BIEN_GENE'], ['Cơ thể có 1 cặp nucleotide bị thay thế', 'NHAM_DOT_BIEN_GENE']], 'Lệch ở vài cặp.', 'Lệch bội: thay đổi số NST ở 1 hoặc vài cặp (2n + 1, 2n − 1…).', MPS),
    Bq('dang_so_luong', 1, 'Thể đa bội là cơ thể có bộ NST:', 'Là bội số của n, lớn hơn 2n (3n, 4n…)', [['2n + 1', 'NHAM_LECH_BOI_DA_BOI'], ['2n − 1', 'NHAM_LECH_BOI_DA_BOI'], ['Bị mất đoạn', 'NHAM_DAO_CHUYEN']], '"Đa" bội – nhiều bộ.', 'Đa bội: số bộ NST tăng (3n, 4n…).', MPS),
    Bq('dang_so_luong', 2, 'Đặc điểm của cây đa bội là:', 'Tế bào to, cơ quan sinh dưỡng lớn, sinh trưởng mạnh', [['Cây nhỏ, yếu, chết sớm', 'NHAM_LECH_BOI_DA_BOI'], ['Luôn cho nhiều hạt hơn', 'NHAM_LECH_BOI_DA_BOI'], ['Bộ NST giảm một nửa', 'TINH_SAI_SO_NST']], 'Nhiều NST hơn → tế bào to hơn.', 'Đa bội: hàm lượng DNA tăng, tế bào và cơ quan sinh dưỡng to.', MPS),
    Bq('dang_so_luong', 3, 'Vì sao chuối, dưa hấu tam bội (3n) thường không có hạt?', 'Vì thể 3n khó giảm phân bình thường để tạo giao tử, nên hầu như không tạo hạt', [['Vì 3n không có NST', 'TINH_SAI_SO_NST'], ['Vì bị mất đoạn NST', 'NHAM_DAO_CHUYEN'], ['Vì 3n là thể một', 'NHAM_LECH_BOI_DA_BOI']], 'Bộ 3n không chia đôi đều được.', 'NST của thể 3n không phân li đều khi giảm phân → giao tử bất thường → không hạt.', MPS),
    Bq('co_che_roi_loan_phan_li', 1, 'Thể ba (2n + 1) được hình thành do:', 'Giao tử (n + 1) kết hợp với giao tử bình thường (n)', [['Giao tử (n − 1) kết hợp với giao tử (n)', 'TINH_SAI_SO_NST'], ['Hai giao tử 2n kết hợp', 'NHAM_LECH_BOI_DA_BOI'], ['Mất một đoạn NST', 'NHAM_DAO_CHUYEN']], 'Xem sơ đồ rối loạn phân li.', '(n + 1) + n = 2n + 1.', MPS),
    Bq('co_che_roi_loan_phan_li', 2, 'Nguyên nhân hình thành giao tử n + 1 và n − 1 là:', 'Một cặp NST không phân li trong giảm phân', [['Tất cả các cặp NST không phân li', 'NHAM_LECH_BOI_DA_BOI'], ['NST bị đảo đoạn', 'NHAM_DAO_CHUYEN'], ['Đột biến thay thế nucleotide', 'NHAM_DOT_BIEN_GENE']], 'Rối loạn ở 1 cặp.', 'Một cặp NST không phân li → một giao tử thừa, một giao tử thiếu 1 NST.', MPS),
    Bq('hau_qua_vi_du', 1, 'Người mắc hội chứng Down có:', '3 NST số 21', [['1 NST số 21', 'NHAM_HOI_CHUNG'], ['Chỉ 1 NST X', 'NHAM_HOI_CHUNG'], ['Mất đoạn NST số 21', 'NHAM_HOI_CHUNG']], 'Thể ba ở cặp 21.', 'Down: thể ba ở cặp NST số 21 (tổng 47 NST).', MPS),
    Bq('hau_qua_vi_du', 1, 'Hội chứng Turner (OX) gặp ở:', 'Nữ, chỉ có 1 NST giới tính X', [['Nam, có XXY', 'NHAM_HOI_CHUNG'], ['Nữ, có 3 NST số 21', 'NHAM_HOI_CHUNG'], ['Nam, có XY bình thường', 'NHAM_HOI_CHUNG']], 'O nghĩa là thiếu 1 NST giới tính.', 'Turner: nữ, cặp NST giới tính chỉ có 1 chiếc X (2n − 1 = 45).', MPS),
    Bq('hau_qua_vi_du', 2, 'Mất đoạn NST số 21 ở người gây ra:', 'Ung thư máu', [['Hội chứng Down', 'NHAM_HOI_CHUNG'], ['Hội chứng Turner', 'NHAM_HOI_CHUNG'], ['Bệnh hồng cầu hình liềm', 'NHAM_DOT_BIEN_GENE']], 'Đây là đột biến cấu trúc.', 'Mất đoạn NST 21 gây ung thư máu; còn Down là thể ba 21.', MPC('mat_doan')),
    Bq('hau_qua_vi_du', 3, 'Vì sao khuyến cáo phụ nữ không nên sinh con khi tuổi đã cao (trên 35)?', 'Vì nguy cơ rối loạn phân li NST khi tạo trứng tăng, dễ sinh con mắc hội chứng Down', [['Vì trứng mất hết NST', 'TINH_SAI_SO_NST'], ['Vì con sẽ bị tam bội', 'NHAM_LECH_BOI_DA_BOI'], ['Vì người mẹ quyết định giới tính con', 'NHAM_HOI_CHUNG']], 'Liên hệ hội chứng Down.', 'Tuổi mẹ cao làm tăng tỉ lệ NST 21 không phân li → con thể ba 21.', MPS),
    Bq('phan_biet_dot_bien', 1, 'Bệnh hồng cầu hình liềm thuộc loại đột biến nào?', 'Đột biến gene (thay thế một cặp nucleotide)', [['Đột biến cấu trúc NST', 'NHAM_DOT_BIEN_GENE'], ['Thể ba', 'NHAM_LECH_BOI_DA_BOI'], ['Thể đa bội', 'NHAM_LECH_BOI_DA_BOI']], 'Chỉ 1 amino acid thay đổi.', 'Hồng cầu hình liềm do đột biến gene thay thế 1 cặp nucleotide.'),
    Bq('phan_biet_dot_bien', 2, 'Điểm khác nhau cơ bản giữa đột biến gene và đột biến NST là:', 'Đột biến gene ở cấp độ cặp nucleotide; đột biến NST thay đổi cấu trúc hoặc số lượng NST', [['Đột biến gene làm thay đổi số NST', 'NHAM_DOT_BIEN_GENE'], ['Đột biến NST chỉ xảy ra ở thực vật', 'NHAM_LECH_BOI_DA_BOI'], ['Không có điểm khác', 'NHAM_DOT_BIEN_GENE']], 'Mức độ: phân tử hay NST?', 'Gene: cặp nucleotide; NST: đoạn NST hoặc số lượng NST.'),
    Bq('phan_biet_dot_bien', 3, 'Có thể phát hiện hội chứng Down bằng cách quan sát bộ NST dưới kính hiển vi, nhưng khó phát hiện đột biến thay thế 1 cặp nucleotide bằng cách này, vì:', 'Đột biến NST làm thay đổi số lượng/hình thái NST nhìn thấy được, còn đột biến gene quá nhỏ', [['Vì đột biến gene làm NST biến mất', 'NHAM_DOT_BIEN_GENE'], ['Vì hội chứng Down là đột biến gene', 'NHAM_HOI_CHUNG'], ['Vì kính hiển vi chỉ thấy DNA', 'NHAM_DOT_BIEN_GENE']], 'Kích thước của biến đổi.', 'Thừa 1 NST số 21 quan sát được; thay 1 cặp nucleotide thì không.')
  ].map((c, i) => Object.assign(cau(c), { ma: 'm9-' + (i + 1) }));

  /* ---------- 6. Đăng ký ---------- */

  /* ---------- Thử thách trong mô phỏng ---------- */
  const THU_THACH = [
    { ma: 'm9-tt1', kyNang: 'nhan_biet_cau_truc', mucDo: 2, de: 'Dùng công cụ để biến NST ABCD•EFGH thành ABCD•EFEFGH.', goiY: 'Đoạn EF xuất hiện hai lần – đó là dạng đột biến nào?', giaiThich: 'Lặp đoạn EF.',
      batDau() { tt.nst1 = NST1.split(''); tt.nst2 = NST2.split(''); tt.chon = []; veCT(); },
      kiemTra() { const s = tt.nst1.join(''); return s === 'ABCD.EFEFGH' ? { dat: true, phanHoi: 'Lặp đoạn EF.' } : { dat: false, phanHoi: 'NST hiện là ' + s.replace('.', '•') + '.' }; },
      giaiMau() { tt.nst1 = 'ABCD.EFEFGH'.split(''); veCT(); } },
    { ma: 'm9-tt2', kyNang: 'dang_cau_truc', mucDo: 2, de: 'Tạo một đột biến ĐẢO ĐOẠN trên NST 1.', goiY: 'Chọn "Đảo đoạn", chọn đoạn đầu và đoạn cuối cùng một phía tâm động.', giaiThich: 'Đảo đoạn: đủ các đoạn nhưng một đoạn bị đảo ngược thứ tự.',
      batDau() { tt.nst1 = NST1.split(''); tt.nst2 = NST2.split(''); tt.chon = []; veCT(); },
      kiemTra() { const d = nhanBiet(NST1, tt.nst1.join('')); return d === 'dao_doan' ? { dat: true, phanHoi: 'Đảo đoạn.' } : { dat: false, phanHoi: d ? 'Đây là ' + TEN_CT[d].toLowerCase() + '.' : 'Chưa có đột biến.' }; },
      giaiMau() { tt.nst1 = 'ADCB.EFGH'.split(''); veCT(); } },
    { ma: 'm9-tt3', kyNang: 'dang_so_luong', mucDo: 1, de: 'Tạo tế bào thể ba (2n + 1) từ tế bào 2n = 6.', goiY: 'Thêm 1 chiếc NST vào đúng 1 cặp.', giaiThich: 'Thể ba: một cặp có 3 chiếc, tổng 7 NST.',
      batDau() { tt.soLuong = [2, 2, 2]; veSL(); },
      kiemTra() { const s = tt.soLuong; return s.filter((k) => k === 3).length === 1 && s.filter((k) => k === 2).length === 2 ? { dat: true, phanHoi: 'Thể ba: 7 NST.' } : { dat: false, phanHoi: 'Số chiếc mỗi cặp: ' + s.join(', ') + '.' }; },
      giaiMau() { tt.soLuong = [3, 2, 2]; veSL(); } },
    { ma: 'm9-tt4', kyNang: 'tinh_so_nst', mucDo: 2, de: 'Tạo một tế bào thể đa bội có đúng 9 NST.', goiY: '9 = 3 × n với n = 3.', giaiThich: 'Tam bội 3n = 9: mỗi cặp có 3 chiếc.',
      batDau() { tt.soLuong = [2, 2, 2]; veSL(); },
      kiemTra() { const s = tt.soLuong; return s.every((k) => k === 3) ? { dat: true, phanHoi: 'Tam bội 3n = 9.' } : { dat: false, phanHoi: `Tế bào đang có ${s.reduce((a, b) => a + b, 0)} NST.` }; },
      giaiMau() { tt.soLuong = [3, 3, 3]; veSL(); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'dang_cau_truc', ten: 'Dạng đột biến cấu trúc', moTa: 'Mất, lặp, đảo, chuyển đoạn và hậu quả' },
      { ma: 'nhan_biet_cau_truc', ten: 'Nhận biết đột biến cấu trúc', moTa: 'So trình tự đoạn NST trước/sau' },
      { ma: 'dang_so_luong', ten: 'Lệch bội và đa bội', moTa: 'Khái niệm, đặc điểm thể lệch bội, đa bội' },
      { ma: 'tinh_so_nst', ten: 'Tính số NST', moTa: '2n ± 1, 3n, 4n' },
      { ma: 'co_che_roi_loan_phan_li', ten: 'Cơ chế phát sinh', moTa: 'Rối loạn phân li tạo giao tử n ± 1' },
      { ma: 'hau_qua_vi_du', ten: 'Hậu quả, ví dụ', moTa: 'Down, Turner, ung thư máu, cây đa bội' },
      { ma: 'phan_biet_dot_bien', ten: 'Phân biệt đột biến', moTa: 'Đột biến gene và đột biến NST' }
    ],
    maLoi: [
      { ma: 'NHAM_DAO_CHUYEN', ten: 'Nhầm các dạng đột biến cấu trúc', giaiThich: 'Mất: thiếu đoạn; lặp: thừa đoạn; đảo: đủ đoạn nhưng ngược thứ tự; chuyển: có đoạn của NST khác.', moPhongGoiY: { moTa: 'Thử đảo đoạn', thamSo: { phan: 'cau_truc', che: 'dao_doan' } } },
      { ma: 'NHAM_LECH_BOI_DA_BOI', ten: 'Nhầm lệch bội với đa bội', giaiThich: 'Lệch bội: thay đổi 1 vài cặp (2n ± 1); đa bội: tăng cả bộ (3n, 4n).', moPhongGoiY: { moTa: 'Thử thay đổi số lượng NST', thamSo: { phan: 'so_luong' } } },
      { ma: 'TINH_SAI_SO_NST', ten: 'Tính sai số NST', giaiThich: 'Thể ba = 2n + 1; thể một = 2n − 1; tam bội = 3n = 3 × (2n/2).', moPhongGoiY: { moTa: 'Đếm NST trong tế bào', thamSo: { phan: 'so_luong' } } },
      { ma: 'NHAM_DOT_BIEN_GENE', ten: 'Nhầm với đột biến gene', giaiThich: 'Đột biến gene ở cặp nucleotide; đột biến NST ở cấp độ NST.', moPhongGoiY: { moTa: 'Thử mất đoạn NST', thamSo: { phan: 'cau_truc', che: 'mat_doan' } } },
      { ma: 'NHAM_HOI_CHUNG', ten: 'Nhầm các hội chứng', giaiThich: 'Down: 3 NST 21; Turner: nữ OX; mất đoạn NST 21: ung thư máu.', moPhongGoiY: { moTa: 'Xem cơ chế thể ba, thể một', thamSo: { phan: 'so_luong' } } }
    ],
    phamViKienThuc: 'Đột biến cấu trúc NST: mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn (trình tự đoạn NST kí hiệu chữ cái, dấu "." hoặc "•" là tâm động, ví dụ ABCD.EFGH). Đột biến số lượng: lệch bội (thể một 2n − 1, thể ba 2n + 1) và đa bội (3n, 4n). Cơ chế: một cặp NST không phân li trong giảm phân tạo giao tử n + 1, n − 1. Ví dụ: Down (3 NST số 21), Turner (nữ OX), mất đoạn NST 21 gây ung thư máu; cây đa bội cơ quan sinh dưỡng to, dưa hấu/chuối tam bội không hạt. Nguyên nhân: tác nhân vật lí, hoá học, rối loạn phân li. moPhong.thamSo dạng {"phan":"cau_truc","che":"dao_doan"} hoặc {"phan":"so_luong"}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. nhan_biet_cau_truc: {"truoc":"ABCD.EFGH","sau":"ABD.EFGH"} → "mat_doan" | "lap_doan" | "dao_doan" | "chuyen_doan" (chuyển đoạn: "sau" chứa chữ cái không có trong "truoc"); lựa chọn đúng ghi "Mất đoạn"/"Lặp đoạn"/"Đảo đoạn"/"Chuyển đoạn". so_nst_the_dot_bien: {"hai_n":24,"the":"ba"} → "25" (the: mot | ba | tam_boi | tu_boi). giao_tu_roi_loan: {"n":23,"loai":"thua"} → "24" (loai: thua | thieu).',
    loaiKiemChung: ['nhan_biet_cau_truc', 'so_nst_the_dot_bien', 'giao_tu_roi_loan'],
    veHoc,
    moPhongTheo(ts) {
      if (!K) return;
      if (ts && ts.phan === 'so_luong') { tt.soLuong = [2, 2, 2]; veSL(); setTimeout(() => { const el = K.querySelector('#m9-sl'); el.scrollIntoView({ behavior: 'smooth' }); T.nhay(el); }, 300); return; }
      if (ts && TEN_CT[ts.che]) tt.che = ts.che;
      tt.nst1 = NST1.split(''); tt.nst2 = NST2.split(''); tt.chon = []; veCT();
    },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'chuyen_gia_dot_bien_nst', ten: 'Bác sĩ NST' },
    kiemThu() {
      return [
        { ten: 'Nhận biết 4 dạng cấu trúc', dat: nhanBiet('ABCD.EFGH', 'ABD.EFGH') === 'mat_doan' && nhanBiet('ABCD.EFGH', 'ABCBCD.EFGH') === 'lap_doan' && nhanBiet('ABCD.EFGH', 'ADCB.EFGH') === 'dao_doan' && nhanBiet('ABCD.EFGH', 'ABCD.EFMN') === 'chuyen_doan' },
        { ten: 'Số NST: người thể ba 47, lúa tam bội 36', dat: soNSTThe(46, 'ba') === 47 && soNSTThe(24, 'tam_boi') === 36 },
        { ten: 'Bộ sinh câu nhận biết luôn đúng dạng', dat: ['mat_doan', 'lap_doan', 'dao_doan', 'chuyen_doan'].every((d) => { const [a, b] = taoDotBienCT(d); return nhanBiet(a, b) === d; }) }
      ];
    }
  });
})();
