/* =========================================================
   HOÁ HỌC 10: LIPID, CARBOHYDRATE, PROTEIN, POLYMER
   Nhận biết bằng thí nghiệm; phản ứng thuỷ phân; tính theo hiệu suất.
   ========================================================= */
(function () {
  const T = PTN.tienIch, H = PTN.hoa;
  const ID = 'hoa-hop-chat-tu-nhien';
  const CHAT = { glucose: 'Glucose', saccharose: 'Saccharose', tinh_bot: 'Hồ tinh bột', protein: 'Lòng trắng trứng (protein)', chat_beo: 'Dầu ăn (chất béo)' };
  const THU = { iod: 'Nhỏ dung dịch iodine', trang_bac: 'Đun nhẹ với AgNO₃/NH₃', dun: 'Đun nóng', nuoc: 'Thêm nước, lắc đều' };
  // Hiện tượng: [dương tính?, mô tả]
  const KQ = {
    iod: { tinh_bot: [true, 'Xuất hiện màu xanh tím'] },
    trang_bac: { glucose: [true, 'Có lớp bạc sáng bám thành ống (phản ứng tráng bạc)'] },
    dun: { protein: [true, 'Bị đông tụ thành chất rắn màu trắng'] },
    nuoc: { chat_beo: [true, 'Không tan, nổi thành lớp trên mặt nước'] }
  };
  const hienTuong = (thu, chat) => (KQ[thu][chat] || [false, 'Không có hiện tượng đặc biệt'])[1];
  const THUOC_THU = { tinh_bot: 'iod', glucose: 'trang_bac', protein: 'dun', chat_beo: 'nuoc' };
  const THUY_PHAN = { tinh_bot: 'glucose', cellulose: 'glucose', saccharose: 'glucose_fructose', chat_beo: 'glycerol', protein: 'amino_acid' };
  const TXT_TP = { glucose: 'Glucose', glucose_fructose: 'Glucose và fructose', glycerol: 'Glycerol và các acid béo', amino_acid: 'Các amino acid' };
  const TEN_TP = { tinh_bot: 'tinh bột', cellulose: 'cellulose', saccharose: 'saccharose', chat_beo: 'chất béo', protein: 'protein' };

  const tt = { lo: [], ketQua: [], nhan: [], dang: null, tp: 'tinh_bot' };
  const taoLo = () => { tt.lo = T.xaoTron(Object.keys(CHAT)); tt.ketQua = tt.lo.map(() => ({})); tt.nhan = tt.lo.map(() => ''); tt.dang = null; };
  let K = null, API = null;

  function veHoc(khung, api) {
    K = khung; API = api;
    if (!tt.lo.length) taoLo();
    khung.innerHTML = `
      <div class="the"><h2>1. Hợp chất hữu cơ trong tự nhiên</h2>
        <ul><li><b>Lipid (chất béo)</b>: ester của glycerol và acid béo; không tan trong nước, nhẹ hơn nước; thuỷ phân tạo glycerol và acid béo (trong NaOH tạo xà phòng).</li>
          <li><b>Carbohydrate</b>: glucose C₆H₁₂O₆ (có phản ứng tráng bạc, lên men thành rượu); saccharose C₁₂H₂₂O₁₁ (thuỷ phân → glucose + fructose); tinh bột, cellulose (C₆H₁₀O₅)ₙ (thuỷ phân → glucose; tinh bột + iodine → xanh tím).</li>
          <li><b>Protein</b>: tạo từ các amino acid; bị <b>đông tụ</b> khi đun nóng; thuỷ phân → amino acid; khi cháy có mùi khét.</li>
          <li><b>Polymer</b>: phân tử rất lớn gồm nhiều mắt xích: tinh bột, cellulose, protein (thiên nhiên); PE, PVC (tổng hợp) – dùng làm chất dẻo, tơ, cao su.</li></ul></div>
      <div class="the khung-mo-phong" id="h10-nb"><h2>2. Nhận biết 5 lọ mất nhãn</h2>
        <p>Năm lọ chứa: ${Object.values(CHAT).join(', ')} (đều ở dạng dung dịch hoặc hỗn hợp với nước, trừ dầu ăn). Làm thí nghiệm rồi gán nhãn.</p>
        <label class="o-chon">Lọ <select id="h10-lo">${[1, 2, 3, 4, 5].map((i) => `<option value="${i - 1}">Lọ ${i}</option>`).join('')}</select></label>
        <label class="o-chon">Thí nghiệm <select id="h10-thu">${Object.entries(THU).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
        <button class="nut" id="h10-lam">🧪 Làm</button>
        <svg class="mo-phong" id="h10-svg" viewBox="0 0 820 170" role="img" aria-label="Năm lọ hoá chất"></svg><p class="nhan-xet" id="h10-nx"></p>
        <div id="h10-bang"></div>
        <div class="hang-nut"><button class="nut phu" id="h10-kt">✔ Kiểm tra nhãn</button><button class="nut phu nho" id="h10-moi">🔀 Bộ lọ mới</button></div><p class="nhan-xet" id="h10-ktnx"></p></div>
      <div class="the khung-mo-phong"><h2>3. Phản ứng thuỷ phân</h2>
        <label class="o-chon">Chất <select id="h10-tp">${Object.entries(TEN_TP).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
        <svg class="mo-phong" id="h10-tsvg" viewBox="0 0 820 110" role="img" aria-label="Sơ đồ thuỷ phân"></svg></div>`;
    khung.querySelector('#h10-lam').onclick = () => lam(+khung.querySelector('#h10-lo').value, khung.querySelector('#h10-thu').value);
    khung.querySelector('#h10-kt').onclick = () => { veNB(true); };
    khung.querySelector('#h10-moi').onclick = () => { taoLo(); veNB(); };
    khung.querySelector('#h10-tp').value = tt.tp;
    khung.querySelector('#h10-tp').onchange = (e) => { tt.tp = e.target.value; veTP(); API && API.ghiHoatDongHoc('thuy_phan', tt.tp); };
    veNB(); veTP();
  }
  function lam(i, thu) { tt.ketQua[i][thu] = true; tt.dang = { i, thu }; API && API.ghiHoatDongHoc('nhan_biet', thu); veNB(); }
  const MAU_LO = { glucose: '#fffde7', saccharose: '#fffde7', tinh_bot: '#f5f5f5', protein: '#fff8e1', chat_beo: '#fff59d' };
  function veNB(kiemTraNhan) {
    if (!K) return;
    let s = '';
    tt.lo.forEach((c, i) => {
      const x = 90 + i * 150, d = tt.dang && tt.dang.i === i ? tt.dang.thu : null, duong = d && KQ[d][c];
      const mau = d === 'iod' && c === 'tinh_bot' ? '#4527a0' : MAU_LO[c];
      s += `<path d="M${x - 25} 30 v90 a25 25 0 0 0 50 0 v-90" fill="none" stroke="#78909c" stroke-width="3"/><path d="M${x - 23} 60 v60 a23 23 0 0 0 46 0 v-60z" fill="${mau}"/>`;
      if (duong && d === 'trang_bac') s += `<path d="M${x - 23} 60 v60 a23 23 0 0 0 46 0 v-60" fill="none" stroke="#cfd8dc" stroke-width="7"/>`;
      if (duong && d === 'dun') s += `<ellipse cx="${x}" cy="115" rx="16" ry="9" fill="#fff" stroke="#bdbdbd"/>`;
      if (c === 'chat_beo') s += `<rect x="${x - 23}" y="60" width="46" height="${d === 'nuoc' ? 14 : 60}" fill="#fdd835" opacity=".8"/>${d === 'nuoc' ? `<rect x="${x - 23}" y="74" width="46" height="46" fill="#e1f5fe"/>` : ''}`;
      s += `<text x="${x}" y="165" text-anchor="middle" font-weight="700">Lọ ${i + 1}</text>`;
    });
    K.querySelector('#h10-svg').innerHTML = s;
    const d = tt.dang;
    K.querySelector('#h10-nx').innerHTML = d ? `<b>Lọ ${d.i + 1} – ${THU[d.thu]}:</b> ${hienTuong(d.thu, tt.lo[d.i])}.` : 'Chọn lọ và thí nghiệm.';
    K.querySelector('#h10-bang').innerHTML = '<table class="bang"><tr><th>Lọ</th>' + Object.values(THU).map((v) => `<th>${v}</th>`).join('') + '<th>Nhãn của em</th></tr>' + tt.lo.map((c, i) => `<tr><td>${i + 1}</td>${Object.keys(THU).map((t) => `<td>${tt.ketQua[i][t] ? (KQ[t][c] ? '✔ ' + KQ[t][c][1].split(' ').slice(0, 3).join(' ') + '…' : '–') : '?'}</td>`).join('')}<td><select data-i="${i}"><option value="">--</option>${Object.entries(CHAT).map(([k, v]) => `<option value="${k}"${tt.nhan[i] === k ? ' selected' : ''}>${v}</option>`).join('')}</select></td></tr>`).join('') + '</table>';
    K.querySelectorAll('#h10-bang select').forEach((o) => (o.onchange = () => { tt.nhan[+o.dataset.i] = o.value; }));
    if (kiemTraNhan) { const dung = tt.lo.filter((c, i) => tt.nhan[i] === c).length; K.querySelector('#h10-ktnx').innerHTML = dung === 5 ? '🎉 Gán nhãn đúng cả 5 lọ!' : `Đúng ${dung}/5 lọ.`; } else K.querySelector('#h10-ktnx').innerHTML = '';
  }
  function veTP() {
    if (!K) return;
    const sp = THUY_PHAN[tt.tp];
    K.querySelector('#h10-tsvg').innerHTML = `<rect x="40" y="30" width="200" height="50" rx="10" fill="#f1f8e9" stroke="#33691e"/><text x="140" y="60" text-anchor="middle" font-weight="700">${TEN_TP[tt.tp]}</text><text x="330" y="50" text-anchor="middle" font-size="12">+ nước</text><text x="330" y="66" text-anchor="middle" font-size="11">(${tt.tp === 'chat_beo' ? 'acid hoặc base, đun nóng' : tt.tp === 'protein' ? 'acid, base hoặc enzyme' : 'acid hoặc enzyme'})</text><path d="M260 75 h140" stroke="#33691e" stroke-width="3" marker-end="url(#h10m)"/><defs><marker id="h10m" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#33691e"/></marker></defs><rect x="420" y="30" width="360" height="50" rx="10" fill="#fff3e0" stroke="#e65100"/><text x="600" y="60" text-anchor="middle" font-weight="700">${TXT_TP[sp]}</text>`;
  }

  /* ---------- Kiểm chứng ---------- */
  const nhanTT = (s) => { const c = String(s).toLowerCase(); const k = []; if (c.includes('iodine')) k.push('iod'); if (c.includes('tráng bạc') || c.includes('agno')) k.push('trang_bac'); if (c.includes('đun nóng') || c.includes('đông tụ')) k.push('dun'); if (c.includes('nước') && !c.includes('agno')) k.push('nuoc'); return k.length === 1 ? k[0] : null; };
  const nhanTP = (s) => { const c = String(s).toLowerCase(); return c.includes('amino') ? 'amino_acid' : c.includes('glycerol') ? 'glycerol' : c.includes('fructose') ? 'glucose_fructose' : c.includes('glucose') ? 'glucose' : null; };
  function kiemChung(cau, d) {
    const gt = String(cau.kiemChung.giaTri).trim();
    switch (cau.kiemChung.loai) {
      case 'thuoc_thu': { const e = THUOC_THU[d.chat]; if (!e) return { hopLe: false, lyDo: 'Chất không hỗ trợ' }; if (gt !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => nhanTT(s) === e, e); }
      case 'thuy_phan': { const e = THUY_PHAN[d.chat]; if (!e) return { hopLe: false, lyDo: 'Chất không hỗ trợ' }; if (gt !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => nhanTP(s) === e, e); }
      case 'glucose_tu_tinh_bot': return T.kiemSo(cau, (+d.m * 180) / 162 * ((d.H == null ? 100 : +d.H) / 100), 'kg');
      case 'ruou_tu_glucose': return T.kiemSo(cau, (+d.m * 92) / 180 * ((d.H == null ? 100 : +d.H) / 100), 'kg');
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- Sinh câu hỏi ---------- */
  const MP = { moTa: 'Nhận biết 5 lọ mất nhãn', thamSo: {} };
  const TXT_TT = { iod: 'Dung dịch iodine', trang_bac: 'Phản ứng tráng bạc (AgNO₃/NH₃, đun nhẹ)', dun: 'Đun nóng xem có đông tụ', nuoc: 'Cho vào nước xem có tan' };
  function taoCauHoi(kyNang, mucDo) {
    if (kyNang === 'nhan_biet') {
      const chat = T.chon(mucDo === 1 ? ['tinh_bot', 'protein'] : mucDo === 2 ? ['glucose', 'chat_beo'] : ['glucose', 'tinh_bot', 'protein']), e = THUOC_THU[chat];
      return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: mucDo === 3 && chat === 'glucose' ? 'Để phân biệt dung dịch glucose và dung dịch saccharose, nên dùng:' : `Để nhận ra ${CHAT[chat].toLowerCase()} trong số các lọ mất nhãn, thí nghiệm đặc trưng là:`, dung: TXT_TT[e], sai: Object.keys(TXT_TT).filter((k) => k !== e).map((k) => [TXT_TT[k], 'NHAM_THUOC_THU']), goiY: 'Mỗi chất có một hiện tượng riêng.', giaiThich: `${CHAT[chat]}: ${KQ[e][chat][1].toLowerCase()}.`, moPhong: MP, kiemChung: { loai: 'thuoc_thu', duLieu: { chat }, giaTri: e } });
    }
    if (kyNang === 'thuy_phan') {
      const chat = T.chon(mucDo === 1 ? ['tinh_bot', 'protein'] : mucDo === 2 ? ['saccharose', 'cellulose'] : ['chat_beo', 'saccharose']), e = THUY_PHAN[chat];
      return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Sản phẩm cuối cùng khi thuỷ phân hoàn toàn ${TEN_TP[chat]} là:`, dung: TXT_TP[e], sai: Object.keys(TXT_TP).filter((k) => k !== e).map((k) => [TXT_TP[k], 'NHAM_THUY_PHAN']), goiY: 'Xem sơ đồ thuỷ phân trong mô phỏng.', giaiThich: `${TEN_TP[chat]} → ${TXT_TP[e].toLowerCase()}.`, moPhong: { moTa: 'Thuỷ phân ' + TEN_TP[chat], thamSo: { tp: chat } }, kiemChung: { loai: 'thuy_phan', duLieu: { chat }, giaTri: e } });
    }
    if (kyNang === 'tinh_toan') {
      if (mucDo === 1) return null;
      const m = T.chon([81, 162, 324, 100]), h = mucDo === 3 ? T.chon([75, 80, 90]) : 100;
      if (T.chon([0, 1])) { const e = (m * 180) / 162 * (h / 100); return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Thuỷ phân ${m} kg tinh bột ${h < 100 ? `với hiệu suất ${h}%` : '(hiệu suất 100%)'}. Khối lượng glucose thu được là:`, e, d: 2, donVi: 'kg', nhieu: [[m, 'SAI_TINH_HIEU_SUAT'], [(m * 162) / 180 * (h / 100), 'SAI_TINH_HIEU_SUAT'], [(m * 180) / 162, 'SAI_TINH_HIEU_SUAT'], [(m * 180) / 162 * (100 / h) * (h < 100 ? 1 : 1.2), 'SAI_TINH_HIEU_SUAT'], [e / 2, 'SAI_TINH_HIEU_SUAT']], goiY: '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆: cứ 162 kg tinh bột cho 180 kg glucose.', giaiThich: `m = ${m} × 180/162${h < 100 ? ` × ${h}%` : ''} = ${T.soVN(e)} kg.`, moPhong: { moTa: 'Thuỷ phân tinh bột', thamSo: { tp: 'tinh_bot' } }, kiemChung: { loai: 'glucose_tu_tinh_bot', duLieu: { m, H: h } } }); }
      const mg = T.chon([90, 180, 360, 45]), e = (mg * 92) / 180 * (h / 100);
      return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Lên men ${mg} kg glucose ${h < 100 ? `với hiệu suất ${h}%` : '(hiệu suất 100%)'}: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Khối lượng ethylic alcohol thu được là:`, e, d: 2, donVi: 'kg', nhieu: [[(mg * 46) / 180 * (h / 100), 'SAI_TINH_HIEU_SUAT'], [(mg * 92) / 180, 'SAI_TINH_HIEU_SUAT'], [mg * (h / 100), 'SAI_TINH_HIEU_SUAT'], [(mg * 88) / 180 * (h / 100), 'SAI_TINH_HIEU_SUAT'], [e * 2, 'SAI_TINH_HIEU_SUAT']], goiY: '180 kg glucose cho 2 × 46 = 92 kg ethylic alcohol (lí thuyết).', giaiThich: `m = ${mg} × 92/180${h < 100 ? ` × ${h}%` : ''} = ${T.soVN(e)} kg.`, moPhong: null, kiemChung: { loai: 'ruou_tu_glucose', duLieu: { m: mg, H: h } } });
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'h10-', [
    ['lipid_protein', 1, 'Chất béo có tính chất vật lí nào sau đây?', 'Không tan trong nước, nhẹ hơn nước', [['Tan tốt trong nước', 'NHAM_TINH_CHAT'], ['Nặng hơn nước, chìm xuống đáy', 'NHAM_TINH_CHAT'], ['Là chất khí', 'NHAM_TINH_CHAT']], 'Dầu ăn nổi trên mặt nước canh.', 'Chất béo nhẹ hơn nước, không tan.'],
    ['lipid_protein', 2, 'Đun chất béo với dung dịch NaOH thu được glycerol và muối của acid béo. Muối này dùng làm:', 'Xà phòng', [['Đường ăn', 'NHAM_THUY_PHAN'], ['Giấm', 'NHAM_THUY_PHAN'], ['Phân bón', 'NHAM_THUY_PHAN']], 'Phản ứng xà phòng hoá.', 'Muối sodium của acid béo là thành phần chính của xà phòng.'],
    ['lipid_protein', 2, 'Khi nấu canh cua, có hiện tượng "riêu cua" nổi lên là do:', 'Protein bị đông tụ khi đun nóng', [['Chất béo bị thuỷ phân', 'NHAM_THUY_PHAN'], ['Tinh bột tác dụng với iodine', 'NHAM_THUOC_THU'], ['Glucose bị lên men', 'NHAM_THUY_PHAN']], 'Giống lòng trắng trứng khi luộc.', 'Protein đông tụ khi đun nóng.'],
    ['lipid_protein', 3, 'Phân biệt sợi len (protein) và sợi bông (cellulose) đơn giản bằng cách:', 'Đốt: sợi len có mùi khét như tóc cháy', [['Ngâm vào nước', 'NHAM_THUOC_THU'], ['Nhỏ dung dịch iodine', 'NHAM_THUOC_THU'], ['Dùng nam châm', 'NHAM_THUOC_THU']], 'Protein khi cháy có mùi đặc trưng.', 'Protein cháy có mùi khét.'],
    ['carbohydrate', 1, 'Công thức phân tử của glucose là:', 'C₆H₁₂O₆', [['C₁₂H₂₂O₁₁', 'NHAM_TINH_CHAT'], ['(C₆H₁₀O₅)ₙ', 'NHAM_TINH_CHAT'], ['C₂H₅OH', 'NHAM_TINH_CHAT']], 'Đường trong quả nho.', 'Glucose C₆H₁₂O₆.'],
    ['carbohydrate', 2, 'Trong cây xanh, tinh bột và cellulose được tạo thành nhờ quá trình:', 'Quang hợp', [['Hô hấp', 'NHAM_TINH_CHAT'], ['Lên men', 'NHAM_THUY_PHAN'], ['Đốt cháy', 'NHAM_TINH_CHAT']], 'Cần ánh sáng và chất diệp lục.', '6nCO₂ + 5nH₂O → (C₆H₁₀O₅)ₙ + 6nO₂ (ánh sáng, chất diệp lục).'],
    ['carbohydrate', 3, 'Saccharose có nhiều nhất trong:', 'Cây mía, củ cải đường', [['Quả nho chín', 'NHAM_TINH_CHAT'], ['Gạo, ngô', 'NHAM_TINH_CHAT'], ['Bông, gỗ', 'NHAM_TINH_CHAT']], 'Đường kính trắng.', 'Đường mía là saccharose.'],
    ['polymer', 1, 'Polymer là:', 'Chất có phân tử khối rất lớn, gồm nhiều mắt xích liên kết với nhau', [['Chất có phân tử khối nhỏ', 'NHAM_POLYMER'], ['Hỗn hợp nhiều chất khí', 'NHAM_POLYMER'], ['Chất chỉ có trong phòng thí nghiệm', 'NHAM_POLYMER']], 'PE, tinh bột, protein.', 'Polymer: phân tử rất lớn, nhiều mắt xích.'],
    ['polymer', 2, 'Polymer nào sau đây là polymer thiên nhiên?', 'Cellulose', [['Polyethylene (PE)', 'NHAM_POLYMER'], ['PVC', 'NHAM_POLYMER'], ['Cao su buna', 'NHAM_POLYMER']], 'Có trong thực vật.', 'Cellulose có trong gỗ, bông.'],
    ['polymer', 3, 'Để giảm ô nhiễm do chất dẻo, cách làm hợp lí là:', 'Hạn chế dùng túi nilon, phân loại và tái chế chất dẻo', [['Đốt chất dẻo ngoài trời', 'NHAM_POLYMER'], ['Chôn chất dẻo xuống đất', 'NHAM_POLYMER'], ['Thải chất dẻo xuống sông', 'NHAM_POLYMER']], 'Chất dẻo khó phân huỷ.', 'Giảm thiểu, tái sử dụng, tái chế.']
  ], MP);

  const tim = (chat) => tt.lo.indexOf(chat);
  const THU_THACH = [
    { ma: 'h10-tt1', kyNang: 'nhan_biet', mucDo: 1, de: 'Tìm lọ chứa hồ tinh bột bằng dung dịch iodine và gán nhãn đúng cho lọ đó.', goiY: 'Thử iodine với từng lọ.', giaiThich: 'Tinh bột + iodine → màu xanh tím.',
      batDau() { taoLo(); veNB(); }, kiemTra() { const i = tim('tinh_bot'); return tt.ketQua[i].iod && tt.nhan[i] === 'tinh_bot' ? { dat: true, phanHoi: `Lọ ${i + 1} là hồ tinh bột.` } : { dat: false, phanHoi: tt.ketQua[i].iod ? 'Đã thử iodine đúng lọ, hãy gán nhãn.' : 'Chưa thử iodine với lọ chứa tinh bột.' }; },
      giaiMau() { const i = tim('tinh_bot'); tt.ketQua[i].iod = true; tt.nhan[i] = 'tinh_bot'; } },
    { ma: 'h10-tt2', kyNang: 'nhan_biet', mucDo: 2, de: 'Phân biệt glucose và saccharose: làm phản ứng tráng bạc với CẢ HAI lọ và gán nhãn đúng.', goiY: 'Chỉ glucose có phản ứng tráng bạc.', giaiThich: 'Glucose tráng bạc, saccharose không.',
      batDau() { taoLo(); veNB(); }, kiemTra() { const g = tim('glucose'), s = tim('saccharose'); return tt.ketQua[g].trang_bac && tt.ketQua[s].trang_bac && tt.nhan[g] === 'glucose' && tt.nhan[s] === 'saccharose' ? { dat: true, phanHoi: 'Phân biệt thành công.' } : { dat: false, phanHoi: 'Cần thử tráng bạc với cả lọ glucose và lọ saccharose, rồi gán nhãn đúng.' }; },
      giaiMau() { const g = tim('glucose'), s = tim('saccharose'); tt.ketQua[g].trang_bac = tt.ketQua[s].trang_bac = true; tt.nhan[g] = 'glucose'; tt.nhan[s] = 'saccharose'; } },
    { ma: 'h10-tt3', kyNang: 'nhan_biet', mucDo: 3, de: 'Gán nhãn đúng cho cả 5 lọ.', goiY: 'Dùng lần lượt: nước, iodine, đun nóng, tráng bạc. Lọ không có phản ứng nào là saccharose.', giaiThich: 'Mỗi chất có một dấu hiệu riêng; saccharose nhận ra bằng loại trừ.',
      batDau() { taoLo(); veNB(); }, kiemTra() { const d = tt.lo.filter((c, i) => tt.nhan[i] === c).length; return d === 5 ? { dat: true, phanHoi: 'Đúng cả 5 lọ!' } : { dat: false, phanHoi: `Mới đúng ${d}/5 lọ.` }; },
      giaiMau() { tt.nhan = tt.lo.slice(); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'lipid_protein', ten: 'Lipid và protein', moTa: 'Tính chất, xà phòng hoá, đông tụ' },
      { ma: 'carbohydrate', ten: 'Carbohydrate', moTa: 'Glucose, saccharose, tinh bột, cellulose' },
      { ma: 'nhan_biet', ten: 'Nhận biết bằng thí nghiệm', moTa: 'Iodine, tráng bạc, đông tụ, độ tan' },
      { ma: 'thuy_phan', ten: 'Phản ứng thuỷ phân', moTa: 'Sản phẩm thuỷ phân các chất' },
      { ma: 'tinh_toan', ten: 'Tính theo hiệu suất', moTa: 'Tinh bột → glucose → rượu' },
      { ma: 'polymer', ten: 'Polymer', moTa: 'Khái niệm, phân loại, chất dẻo và môi trường' }
    ],
    maLoi: [
      { ma: 'NHAM_THUOC_THU', ten: 'Chọn sai thuốc thử', giaiThich: 'Iodine → tinh bột; tráng bạc → glucose; đun nóng → protein; nước → chất béo.', moPhongGoiY: { moTa: 'Nhận biết 5 lọ', thamSo: {} } },
      { ma: 'NHAM_THUY_PHAN', ten: 'Nhầm sản phẩm thuỷ phân', giaiThich: 'Tinh bột, cellulose → glucose; saccharose → glucose + fructose; chất béo → glycerol + acid béo; protein → amino acid.', moPhongGoiY: { moTa: 'Thuỷ phân saccharose', thamSo: { tp: 'saccharose' } } },
      { ma: 'NHAM_TINH_CHAT', ten: 'Nhầm tính chất, công thức', giaiThich: 'Glucose C₆H₁₂O₆; saccharose C₁₂H₂₂O₁₁; tinh bột (C₆H₁₀O₅)ₙ.', moPhongGoiY: { moTa: 'Nhận biết 5 lọ', thamSo: {} } },
      { ma: 'SAI_TINH_HIEU_SUAT', ten: 'Tính sai theo phương trình, hiệu suất', giaiThich: '162 → 180 (tinh bột → glucose); 180 → 92 (glucose → rượu); nhân với H%.', moPhongGoiY: { moTa: 'Thuỷ phân tinh bột', thamSo: { tp: 'tinh_bot' } } },
      { ma: 'NHAM_POLYMER', ten: 'Nhầm về polymer', giaiThich: 'Polymer: phân tử rất lớn; thiên nhiên (tinh bột, cellulose, protein) và tổng hợp (PE, PVC).', moPhongGoiY: { moTa: 'Thuỷ phân tinh bột', thamSo: { tp: 'tinh_bot' } } }
    ],
    phamViKienThuc: 'KHTN 9 – Lipid (chất béo, thuỷ phân, xà phòng hoá); carbohydrate: glucose C6H12O6 (tráng bạc, lên men rượu), saccharose C12H22O11 (thuỷ phân → glucose + fructose), tinh bột và cellulose (C6H10O5)n (thuỷ phân → glucose, tinh bột + iodine → xanh tím), quang hợp; protein (đông tụ khi đun nóng, thuỷ phân → amino acid, mùi khét khi cháy); polymer thiên nhiên, tổng hợp, chất dẻo và môi trường. moPhong.thamSo: {} hoặc {"tp":"saccharose"} (tinh_bot, cellulose, saccharose, chat_beo, protein).',
    quyUocKiemChung: 'duLieu là chuỗi JSON. thuoc_thu: {"chat":"tinh_bot"} → "iod" | "trang_bac" | "dun" | "nuoc" (chat: tinh_bot, glucose, protein, chat_beo); mỗi lựa chọn nêu đúng một thí nghiệm, có từ "iodine", "tráng bạc", "đun nóng" hoặc "nước". thuy_phan: {"chat":"saccharose"} → "glucose" | "glucose_fructose" | "glycerol" | "amino_acid". glucose_tu_tinh_bot: {"m":162,"H":80} → kg glucose. ruou_tu_glucose: {"m":180,"H":90} → kg ethylic alcohol.',
    loaiKiemChung: ['thuoc_thu', 'thuy_phan', 'glucose_tu_tinh_bot', 'ruou_tu_glucose'],
    veHoc,
    moPhongTheo(ts) { if (!K) return; if (ts && ts.tp && THUY_PHAN[ts.tp]) { tt.tp = ts.tp; K.querySelector('#h10-tp').value = ts.tp; veTP(); } else K.querySelector('#h10-nb').scrollIntoView({ behavior: 'smooth' }); },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'nha_hoa_sinh', ten: 'Nhà hoá sinh nhí' },
    kiemThu() { return [{ ten: 'Mỗi thuốc thử chỉ dương tính với đúng một chất', dat: Object.keys(KQ).every((t) => Object.keys(KQ[t]).length === 1) }, { ten: 'Phương trình lên men cân bằng; M glucose = 180', dat: H.ptCanBang('C6H12O6 -> 2C2H6O + 2CO2') && H.M('C6H12O6') === 180 && H.M('C6H10O5') === 162 }, { ten: 'Nhận diện thuốc thử trong lựa chọn', dat: Object.entries(TXT_TT).every(([k, v]) => nhanTT(v) === k) }]; }
  });
})();
