/* =========================================================
   HOÁ HỌC 9: ETHYLIC ALCOHOL VÀ ACETIC ACID
   Độ rượu, phản ứng với Na, tính acid của giấm, ester hoá.
   ========================================================= */
(function () {
  const T = PTN.tienIch, H = PTN.hoa;
  const ID = 'hoa-ruou-giam';
  const CHAT = { CH3COOH: 'Giấm (acetic acid CH₃COOH)', C2H5OH: 'Cồn (ethylic alcohol C₂H₅OH)' };
  const VOI = { quy: 'Quỳ tím', Mg: 'Magnesium (Mg)', CaCO3: 'Đá vôi (CaCO₃)', Na: 'Sodium (Na)', Cu: 'Đồng (Cu)', NaOH: 'Dung dịch NaOH', ester: 'Chất còn lại + H₂SO₄ đặc, đun nóng' };
  // [có phản ứng?, hiện tượng, phương trình]
  const PU = {
    CH3COOH: {
      quy: [true, 'Quỳ tím hoá đỏ – acetic acid có tính acid.', null],
      Mg: [true, 'Mg tan, sủi bọt khí H₂.', '2CH3COOH + Mg -> (CH3COO)2Mg + H2'],
      CaCO3: [true, 'Đá vôi tan, sủi bọt khí CO₂.', '2CH3COOH + CaCO3 -> (CH3COO)2Ca + CO2 + H2O'],
      Na: ['nguy', 'Không làm: Na phản ứng mãnh liệt với nước trong giấm.', null],
      Cu: [false, 'Không có hiện tượng – Cu đứng sau H.', null],
      NaOH: [true, 'Phản ứng trung hoà (không quan sát thấy hiện tượng rõ).', 'CH3COOH + NaOH -> CH3COONa + H2O'],
      ester: [true, 'Tạo ethyl acetate – chất lỏng mùi thơm, ít tan, nổi lên trên.', 'CH3COOH + C2H5OH -> CH3COOC2H5 + H2O']
    },
    C2H5OH: {
      quy: [false, 'Quỳ tím không đổi màu – ethylic alcohol không có tính acid.', null],
      Mg: [false, 'Không có hiện tượng.', null],
      CaCO3: [false, 'Không có hiện tượng.', null],
      Na: [true, 'Na tan dần, sủi bọt khí H₂ (cồn tuyệt đối).', '2C2H5OH + 2Na -> 2C2H5ONa + H2'],
      Cu: [false, 'Không có hiện tượng.', null],
      NaOH: [false, 'Không phản ứng.', null],
      ester: [true, 'Tạo ethyl acetate – chất lỏng mùi thơm, ít tan, nổi lên trên.', 'CH3COOH + C2H5OH -> CH3COOC2H5 + H2O']
    }
  };
  const tt = { vr: 100, vn: 100, chat: 'CH3COOH', voi: 'quy', ls: [], dang: null };
  let K = null, API = null;
  const doRuou = () => (tt.vr + tt.vn ? (tt.vr * 100) / (tt.vr + tt.vn) : 0);

  function veHoc(khung, api) {
    K = khung; API = api;
    khung.innerHTML = `
      <div class="the"><h2>1. Ethylic alcohol và acetic acid</h2>
        <p><b>Ethylic alcohol</b> C₂H₅OH: chất lỏng, tan vô hạn trong nước, có nhóm –OH nên phản ứng với Na giải phóng H₂; cháy toả nhiều nhiệt (C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O). <b>Độ rượu</b> = số mL ethylic alcohol nguyên chất trong 100 mL hỗn hợp rượu với nước.</p>
        <p><b>Acetic acid</b> CH₃COOH (giấm ăn chứa 2–5%) có nhóm –COOH, mang <b>tính acid</b>: làm quỳ tím hoá đỏ, tác dụng với kim loại trước H, base, muối carbonate. Với ethylic alcohol (xúc tác H₂SO₄ đặc, đun nóng) tạo <b>ester</b> ethyl acetate có mùi thơm.</p>
        <p>Giấm được điều chế bằng cách <b>lên men</b> dung dịch rượu loãng: C₂H₅OH + O₂ → CH₃COOH + H₂O (men giấm).</p></div>
      <div class="the khung-mo-phong"><h2>2. Pha dung dịch rượu</h2>
        ${T.thanhTruot('h9-vr', 'Ethylic alcohol nguyên chất', 0, 500, 10, tt.vr, 'mL')}${T.thanhTruot('h9-vn', 'Nước', 0, 500, 10, tt.vn, 'mL')}
        <svg class="mo-phong" id="h9-svg" viewBox="0 0 820 200" role="img" aria-label="Bình pha rượu"></svg><div id="h9-so"></div></div>
      <div class="the khung-mo-phong" id="h9-pu"><h2>3. Thử tính chất</h2>
        <label class="o-chon">Ống nghiệm chứa <select id="h9-chat">${Object.entries(CHAT).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
        <label class="o-chon">Cho vào <select id="h9-voi">${Object.entries(VOI).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
        <button class="nut" id="h9-lam">🧪 Thử</button><p class="nhan-xet" id="h9-nx"></p><div id="h9-ls"></div></div>`;
    T.ganTruot(khung, 'h9-vr', (v) => { tt.vr = v; vePha(); });
    T.ganTruot(khung, 'h9-vn', (v) => { tt.vn = v; vePha(); });
    khung.querySelector('#h9-chat').value = tt.chat; khung.querySelector('#h9-voi').value = tt.voi;
    khung.querySelector('#h9-chat').onchange = (e) => { tt.chat = e.target.value; };
    khung.querySelector('#h9-voi').onchange = (e) => { tt.voi = e.target.value; };
    khung.querySelector('#h9-lam').onclick = () => thu(tt.chat, tt.voi);
    vePha(); vePU();
  }
  function thu(chat, voi) {
    const r = PU[chat][voi];
    tt.dang = { chat, voi };
    if (r[0] !== 'nguy' && !tt.ls.some((x) => x.chat === chat && x.voi === voi)) tt.ls.push({ chat, voi, co: r[0] === true });
    API && API.ghiHoatDongHoc('thu_tinh_chat', chat + '+' + voi); vePU();
  }
  function vePha() {
    if (!K) return;
    const tong = tt.vr + tt.vn, d = doRuou(), h = Math.min(150, tong * 0.15);
    K.querySelector('#h9-svg').innerHTML = `<path d="M340 30 v150 h140 v-150" fill="none" stroke="#78909c" stroke-width="3"/><rect x="342" y="${180 - h}" width="136" height="${h}" fill="rgba(129,212,250,${0.3 + d / 200})"/>${[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000].filter((v) => v * 0.15 <= 150).map((v) => `<line x1="480" y1="${180 - v * 0.15}" x2="490" y2="${180 - v * 0.15}" stroke="#78909c"/><text x="495" y="${184 - v * 0.15}" font-size="10">${v}</text>`).join('')}<text x="600" y="90" font-size="26" font-weight="700" fill="#ad1457">${T.soVN(d, 1)}°</text>`;
    K.querySelector('#h9-so').innerHTML = T.bangSo([['Thể tích hỗn hợp*', tong + ' mL'], ['Độ rượu', T.soVN(d, 1) + '°'], ['Khối lượng ethylic alcohol', T.soVN(tt.vr * 0.8, 1) + ' g (D = 0,8 g/mL)'], ['Dùng làm', d >= 60 && d <= 80 ? 'dung dịch sát khuẩn' : d > 90 ? 'cồn đốt, dung môi' : d > 0 ? 'đồ uống có cồn – có hại cho sức khoẻ' : '—']]) + '<p><small>* Bỏ qua sự hao hụt thể tích khi trộn ethylic alcohol với nước.</small></p>';
  }
  function vePU() {
    if (!K) return;
    const d = tt.dang;
    if (!d) { K.querySelector('#h9-nx').innerHTML = 'Chọn chất và thuốc thử rồi bấm Thử.'; return; }
    const r = PU[d.chat][d.voi];
    K.querySelector('#h9-nx').innerHTML = `<b>${CHAT[d.chat].split(' (')[0]} + ${VOI[d.voi]}:</b> ${r[1]}${r[2] ? `<br><span class="pt-hoa">${H.hienPT(r[2])}</span>` : ''}`;
    K.querySelector('#h9-ls').innerHTML = tt.ls.length ? T.bangSo(tt.ls.slice(-8).map((x) => [(x.chat === 'CH3COOH' ? 'Giấm' : 'Cồn') + ' + ' + VOI[x.voi].split(' (')[0], x.co ? '✔ có phản ứng' : '✘ không'])) : '';
  }

  /* ---------- Kiểm chứng ---------- */
  const coKhong = (s) => { const c = String(s).trim().toLowerCase(); return c.startsWith('không') ? 'khong' : c.startsWith('có') ? 'co' : null; };
  function kiemChung(cau, d) {
    switch (cau.kiemChung.loai) {
      case 'do_ruou': return +d.vdd > 0 ? T.kiemSo(cau, (+d.vr * 100) / +d.vdd, '°') : { hopLe: false, lyDo: 'vdd phải > 0' };
      case 'the_tich_ruou': return T.kiemSo(cau, (+d.do * +d.vdd) / 100, 'mL');
      case 'khoi_luong_ruou': return T.kiemSo(cau, 0.8 * +d.vr, 'g');
      case 'the_tich_co2': return T.kiemSo(cau, (+d.m / 100) * H.V_MOL, 'L');
      case 'phan_ung': { const p = PU[H.chuan(d.chat || '')]; if (!p || !p[d.voi] || p[d.voi][0] === 'nguy') return { hopLe: false, lyDo: 'Cặp chất không hỗ trợ' }; const e = p[d.voi][0] ? 'co' : 'khong'; if (String(cau.kiemChung.giaTri).trim() !== e) return { hopLe: false, lyDo: 'Đáp án đúng là ' + e }; return T.kiemLuaChon(cau, (s) => coKhong(s) === e, e); }
    }
    return { hopLe: false, lyDo: 'Loại kiểm chứng chưa hỗ trợ' };
  }

  /* ---------- Sinh câu hỏi ---------- */
  const MP = (chat, voi) => ({ moTa: 'Thử ' + (chat === 'CH3COOH' ? 'giấm' : 'cồn') + ' với ' + VOI[voi].toLowerCase(), thamSo: { chat, voi } });
  function cauPU(kyNang, mucDo, chat, voi) {
    const co = PU[chat][voi][0] === true, ten = chat === 'CH3COOH' ? 'acetic acid' : 'ethylic alcohol';
    return T.taoCau({ chuDe: ID, kyNang, mucDo, noiDung: `Cho ${VOI[voi].toLowerCase()} vào ${ten}${chat === 'C2H5OH' ? ' (khan)' : ''}. Có xảy ra phản ứng (hoặc làm đổi màu) không?`, dung: co ? 'Có, ' + ((x) => (/^(Mg|Na|Cu)\b/.test(x) ? x : x.charAt(0).toLowerCase() + x.slice(1)))(PU[chat][voi][1].replace(/\.$/, '')) : 'Không, ' + (chat === 'C2H5OH' ? 'vì ethylic alcohol không có tính acid' : 'vì đồng đứng sau H trong dãy hoạt động'), sai: co ? [[`Không, vì ${ten} là chất hữu cơ`, chat === 'CH3COOH' ? 'QUEN_TINH_ACID' : 'NHAM_RUOU_ACID'], ['Không, vì cần đun nóng mạnh', 'QUEN_TINH_ACID'], ['Không, vì chất hữu cơ không phản ứng với chất vô cơ', 'QUEN_TINH_ACID']] : [[`Có, vì ${ten} có nhóm –OH như base`, 'NHAM_RUOU_ACID'], ['Có, tạo khí hydrogen', 'NHAM_RUOU_ACID'], ['Có, tạo muối và nước', 'NHAM_RUOU_ACID']], goiY: chat === 'CH3COOH' ? 'Acetic acid có tính acid.' : 'Ethylic alcohol chỉ phản ứng với Na (nhóm –OH), không có tính acid.', giaiThich: PU[chat][voi][2] ? H.hienPT(PU[chat][voi][2]) : PU[chat][voi][1], moPhong: MP(chat, voi), kiemChung: { loai: 'phan_ung', duLieu: { chat, voi }, giaTri: co ? 'co' : 'khong' } });
  }
  function taoCauHoi(kyNang, mucDo) {
    if (kyNang === 'do_ruou') {
      if (mucDo === 1) { const vdd = T.chon([100, 200, 500]), vr = Math.round(T.chon([0.4, 0.12, 0.7, 0.9]) * vdd); return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Trong ${vdd} mL dung dịch rượu có ${vr} mL ethylic alcohol nguyên chất. Độ rượu là:`, e: (vr * 100) / vdd, d: 1, donVi: '°', nhieu: [[(vr * 100) / (vdd + vr), 'SAI_DO_RUOU'], [vr, 'SAI_DO_RUOU'], [100 - (vr * 100) / vdd, 'SAI_DO_RUOU'], [(vdd * 100) / vr, 'SAI_DO_RUOU']], goiY: 'Độ rượu = V rượu / V dung dịch × 100.', giaiThich: `${vr}/${vdd} × 100 = ${T.soVN((vr * 100) / vdd, 1)}°.`, moPhong: { moTa: 'Pha rượu', thamSo: { vr, vn: vdd - vr } }, kiemChung: { loai: 'do_ruou', duLieu: { vr, vdd } } }); }
      if (mucDo === 2) { const vr = T.chon([60, 140, 210]), vn = T.chon([40, 60, 90]), vdd = vr + vn; return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Trộn ${vr} mL ethylic alcohol nguyên chất với ${vn} mL nước (bỏ qua sự hao hụt thể tích). Độ rượu của dung dịch là:`, e: (vr * 100) / vdd, d: 1, donVi: '°', nhieu: [[(vr * 100) / vn, 'SAI_DO_RUOU'], [(vn * 100) / vdd, 'SAI_DO_RUOU'], [vr, 'SAI_DO_RUOU'], [(vr * 100) / (vdd + 100), 'SAI_DO_RUOU']], goiY: 'V dung dịch = V rượu + V nước.', giaiThich: `${vr}/${vdd} × 100 = ${T.soVN((vr * 100) / vdd, 1)}°.`, moPhong: { moTa: 'Pha rượu', thamSo: { vr, vn } }, kiemChung: { loai: 'do_ruou', duLieu: { vr, vdd } } }); }
      const doR = T.chon([70, 45, 90]), vdd = T.chon([250, 500, 1000]), e = (doR * vdd) / 100;
      return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Cần pha ${vdd} mL dung dịch ethylic alcohol ${doR}°. Thể tích ethylic alcohol nguyên chất cần dùng là:`, e, d: 1, donVi: 'mL', nhieu: [[vdd - e, 'SAI_DO_RUOU'], [doR, 'SAI_DO_RUOU'], [(vdd * 100) / doR, 'SAI_DO_RUOU'], [e * 0.8, 'SAI_DO_RUOU']], goiY: 'V rượu = độ rượu × V dung dịch / 100.', giaiThich: `${doR} × ${vdd}/100 = ${e} mL.`, moPhong: { moTa: 'Pha rượu', thamSo: { vr: Math.min(500, e), vn: Math.min(500, vdd - e) } }, kiemChung: { loai: 'the_tich_ruou', duLieu: { do: doR, vdd } } });
    }
    if (kyNang === 'tinh_chat_ruou') return mucDo === 3 ? (() => { const vr = T.chon([50, 100, 125]); return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Khối lượng của ${vr} mL ethylic alcohol nguyên chất (D = 0,8 g/mL) là:`, e: 0.8 * vr, d: 1, donVi: 'g', nhieu: [[vr, 'SAI_DO_RUOU'], [vr / 0.8, 'SAI_DO_RUOU'], [0.8 * vr * 2, 'SAI_DO_RUOU'], [vr * 0.08, 'SAI_DO_RUOU']], goiY: 'm = D × V.', giaiThich: `m = 0,8 × ${vr} = ${T.soVN(0.8 * vr, 1)} g.`, moPhong: null, kiemChung: { loai: 'khoi_luong_ruou', duLieu: { vr } } }); })() : cauPU(kyNang, mucDo, 'C2H5OH', T.chon(mucDo === 1 ? ['Na', 'quy'] : ['Mg', 'CaCO3', 'NaOH', 'Na']));
    if (kyNang === 'tinh_chat_acid') {
      if (mucDo === 3) { const m = T.chon([5, 10, 20, 2.5]), e = (m / 100) * H.V_MOL; return T.cauSo({ chuDe: ID, kyNang, mucDo, noiDung: `Cho ${T.soVN(m)} g đá vôi (CaCO₃) tác dụng hết với giấm dư. Thể tích khí CO₂ thu được ở điều kiện chuẩn là:`, e, d: 3, donVi: 'L', nhieu: [[(m / 100) * 22.4, 'SAI_TI_LE_MOL'], [(m / 100) * H.V_MOL * 2, 'SAI_TI_LE_MOL'], [(m / 60) * H.V_MOL, 'SAI_TI_LE_MOL'], [m * H.V_MOL, 'SAI_TI_LE_MOL']], goiY: '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O; n(CO₂) = n(CaCO₃).', giaiThich: `n(CaCO₃) = ${T.soVN(m)}/100 → V(CO₂) = ${T.soVN(e, 3)} L.`, moPhong: MP('CH3COOH', 'CaCO3'), kiemChung: { loai: 'the_tich_co2', duLieu: { m } } }); }
      return cauPU(kyNang, mucDo, 'CH3COOH', T.chon(mucDo === 1 ? ['quy', 'Mg', 'CaCO3'] : ['Cu', 'NaOH', 'CaCO3', 'Mg']));
    }
    return null;
  }
  const NH = T.nganHangKhaiNiem(ID, 'h9-', [
    ['ung_dung', 1, 'Giấm ăn là dung dịch acetic acid có nồng độ khoảng:', '2–5%', [['70%', 'NHAM_UNG_DUNG'], ['40%', 'NHAM_UNG_DUNG'], ['100%', 'NHAM_UNG_DUNG']], 'Giấm chua nhẹ.', 'Giấm ăn chứa 2–5% CH₃COOH.'],
    ['ung_dung', 2, 'Giấm ăn được sản xuất bằng cách:', 'Lên men dung dịch rượu loãng nhờ men giấm', [['Đốt cháy rượu', 'NHAM_UNG_DUNG'], ['Cho rượu tác dụng với Na', 'NHAM_RUOU_ACID'], ['Hoà tan đá vôi vào nước', 'NHAM_UNG_DUNG']], 'Rượu để lâu ngoài không khí bị chua.', 'C₂H₅OH + O₂ → CH₃COOH + H₂O (men giấm).'],
    ['ung_dung', 3, 'Vì sao lạm dụng rượu bia có hại cho sức khoẻ?', 'Ethylic alcohol gây hại gan, thần kinh, dễ gây nghiện và tai nạn', [['Vì rượu bia chứa nhiều acetic acid', 'NHAM_RUOU_ACID'], ['Vì rượu bia làm quỳ tím hoá đỏ', 'NHAM_RUOU_ACID'], ['Vì rượu bia không có năng lượng', 'NHAM_UNG_DUNG']], 'Luật cấm lái xe khi có nồng độ cồn.', 'Cồn tác động lên thần kinh, gan.'],
    ['ung_dung', 2, 'Cồn 70° được dùng nhiều trong y tế để:', 'Sát khuẩn', [['Làm thuốc uống', 'NHAM_UNG_DUNG'], ['Làm giấm', 'NHAM_UNG_DUNG'], ['Làm nhiên liệu cho ô tô', 'NHAM_UNG_DUNG']], 'Rửa tay, lau dụng cụ.', 'Cồn 70° có khả năng sát khuẩn tốt.'],
    ['tinh_chat_acid', 2, 'Nhóm nguyên tử gây nên tính acid của acetic acid là:', '–COOH', [['–OH', 'NHAM_RUOU_ACID'], ['–CH₃', 'NHAM_RUOU_ACID'], ['C=C', 'NHAM_RUOU_ACID']], 'So sánh với ethylic alcohol.', 'Nhóm –COOH (carboxyl).'],
    ['tinh_chat_acid', 3, 'Phản ứng giữa acetic acid và ethylic alcohol (H₂SO₄ đặc, đun nóng) gọi là phản ứng:', 'Ester hoá', [['Trung hoà', 'QUEN_TINH_ACID'], ['Trùng hợp', 'QUEN_TINH_ACID'], ['Lên men', 'NHAM_UNG_DUNG']], 'Sản phẩm có mùi thơm.', 'Tạo ester ethyl acetate.'],
    ['tinh_chat_ruou', 2, 'Ethylic alcohol cháy với ngọn lửa màu xanh, sản phẩm là:', 'CO₂ và H₂O', [['CO và H₂', 'NHAM_RUOU_ACID'], ['CH₃COOH', 'NHAM_RUOU_ACID'], ['C và H₂O', 'NHAM_RUOU_ACID']], 'Giống hydrocarbon.', 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O.']
  ], null);

  const datLai = () => { tt.ls = []; tt.dang = null; vePU(); };
  const THU_THACH = [
    { ma: 'h9-tt1', kyNang: 'do_ruou', mucDo: 2, de: 'Pha đúng 500 mL dung dịch sát khuẩn 70°.', goiY: 'V rượu = 70% × 500.', giaiThich: '350 mL ethylic alcohol + 150 mL nước.',
      batDau() { tt.vr = 100; tt.vn = 100; if (K) { T.datTruot(K, 'h9-vr', 100); T.datTruot(K, 'h9-vn', 100); vePha(); } },
      kiemTra() { const tong = tt.vr + tt.vn; return tong === 500 && Math.abs(doRuou() - 70) < 0.5 ? { dat: true, phanHoi: '500 mL cồn 70°.' } : { dat: false, phanHoi: `${tong} mL, ${T.soVN(doRuou(), 1)}°.` }; }, giaiMau() { tt.vr = 350; tt.vn = 150; } },
    { ma: 'h9-tt2', kyNang: 'tinh_chat_acid', mucDo: 2, de: 'Hai lọ mất nhãn chứa giấm và cồn. Dùng CÙNG MỘT thuốc thử với cả hai lọ để phân biệt chúng.', goiY: 'Thuốc thử nào chỉ phản ứng với chất có tính acid?', giaiThich: 'Quỳ tím, Mg hoặc CaCO₃ chỉ phản ứng/đổi màu với giấm.',
      batDau: datLai, kiemTra() { const v = Object.keys(VOI).find((k) => { const a = tt.ls.find((x) => x.chat === 'CH3COOH' && x.voi === k), b = tt.ls.find((x) => x.chat === 'C2H5OH' && x.voi === k); return a && b && a.co !== b.co; }); return v ? { dat: true, phanHoi: 'Phân biệt được bằng ' + VOI[v].toLowerCase() + '.' } : { dat: false, phanHoi: 'Chưa có thuốc thử nào được thử với cả hai lọ cho kết quả khác nhau.' }; },
      giaiMau() { tt.ls.push({ chat: 'CH3COOH', voi: 'quy', co: true }, { chat: 'C2H5OH', voi: 'quy', co: false }); } },
    { ma: 'h9-tt3', kyNang: 'tinh_chat_acid', mucDo: 3, de: 'Điều chế chất có mùi thơm ethyl acetate.', goiY: 'Phản ứng ester hoá.', giaiThich: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (H₂SO₄ đặc, đun nóng).',
      batDau: datLai, kiemTra() { return tt.ls.some((x) => x.voi === 'ester') ? { dat: true, phanHoi: 'Đã tạo ethyl acetate.' } : { dat: false, phanHoi: 'Chưa tạo được ester.' }; }, giaiMau() { tt.ls.push({ chat: 'CH3COOH', voi: 'ester', co: true }); } }
  ];

  PTN.dangKyChuDe({
    id: ID, phienBan: 1,
    kyNang: [
      { ma: 'do_ruou', ten: 'Độ rượu', moTa: 'Tính độ rượu, pha dung dịch' },
      { ma: 'tinh_chat_ruou', ten: 'Tính chất ethylic alcohol', moTa: 'Phản ứng với Na, cháy; không có tính acid' },
      { ma: 'tinh_chat_acid', ten: 'Tính chất acetic acid', moTa: 'Tính acid, ester hoá' },
      { ma: 'ung_dung', ten: 'Ứng dụng, sức khoẻ', moTa: 'Giấm ăn, cồn sát khuẩn, tác hại rượu bia' }
    ],
    maLoi: [
      { ma: 'SAI_DO_RUOU', ten: 'Tính sai độ rượu', giaiThich: 'Độ rượu = V rượu nguyên chất / V dung dịch × 100.', moPhongGoiY: { moTa: 'Pha rượu', thamSo: { vr: 70, vn: 30 } } },
      { ma: 'NHAM_RUOU_ACID', ten: 'Nhầm tính chất rượu và acid', giaiThich: 'Rượu chỉ phản ứng với Na; acid có đủ tính chất của acid.', moPhongGoiY: { moTa: 'Thử cồn với quỳ tím', thamSo: { chat: 'C2H5OH', voi: 'quy' } } },
      { ma: 'QUEN_TINH_ACID', ten: 'Quên acetic acid có tính acid', giaiThich: 'CH₃COOH làm quỳ hoá đỏ, tác dụng với Mg, CaCO₃, NaOH.', moPhongGoiY: { moTa: 'Thử giấm với đá vôi', thamSo: { chat: 'CH3COOH', voi: 'CaCO3' } } },
      { ma: 'SAI_TI_LE_MOL', ten: 'Tính sai theo phương trình', giaiThich: 'n(CO₂) = n(CaCO₃); V = n × 24,79 L.', moPhongGoiY: { moTa: 'Thử giấm với đá vôi', thamSo: { chat: 'CH3COOH', voi: 'CaCO3' } } },
      { ma: 'NHAM_UNG_DUNG', ten: 'Nhầm ứng dụng', giaiThich: 'Giấm 2–5%; cồn 70° sát khuẩn; giấm điều chế bằng lên men.', moPhongGoiY: { moTa: 'Pha cồn 70°', thamSo: { vr: 350, vn: 150 } } }
    ],
    phamViKienThuc: 'KHTN 9 – Ethylic alcohol C2H5OH: tính chất vật lí, độ rượu, phản ứng với Na, phản ứng cháy, ứng dụng, tác hại của rượu bia. Acetic acid CH3COOH: giấm ăn 2–5%, tính acid (quỳ tím, kim loại trước H, base, muối carbonate), phản ứng ester hoá, điều chế bằng lên men. Khối lượng riêng ethylic alcohol 0,8 g/mL. moPhong.thamSo: {"chat":"CH3COOH","voi":"CaCO3"} (voi: quy, Mg, CaCO3, Na, Cu, NaOH, ester) hoặc {"vr":70,"vn":30}.',
    quyUocKiemChung: 'duLieu là chuỗi JSON. do_ruou: {"vr":40,"vdd":100} → độ. the_tich_ruou: {"do":70,"vdd":500} → mL. khoi_luong_ruou: {"vr":100} → g. the_tich_co2: {"m":10} → L CO₂ (đkc) từ m g CaCO₃. phan_ung: {"chat":"C2H5OH","voi":"Na"} → "co" | "khong" (lựa chọn đúng bắt đầu "Có"/"Không"; không dùng cặp CH3COOH + Na).',
    loaiKiemChung: ['do_ruou', 'the_tich_ruou', 'khoi_luong_ruou', 'the_tich_co2', 'phan_ung'],
    veHoc,
    moPhongTheo(ts) { if (!K || !ts) return; if (ts.vr != null) { tt.vr = Math.min(500, +ts.vr); tt.vn = Math.min(500, +(ts.vn || 0)); T.datTruot(K, 'h9-vr', tt.vr); T.datTruot(K, 'h9-vn', tt.vn); vePha(); } if (ts.chat && PU[ts.chat] && PU[ts.chat][ts.voi]) { tt.chat = ts.chat; tt.voi = ts.voi; K.querySelector('#h9-chat').value = ts.chat; K.querySelector('#h9-voi').value = ts.voi; thu(ts.chat, ts.voi); K.querySelector('#h9-pu').scrollIntoView({ behavior: 'smooth' }); } },
    kiemChung, taoCauHoi, nganHang: NH, thuThach: THU_THACH,
    huyHieu: { ma: 'nha_le_men', ten: 'Nhà lên men' },
    kiemThu() { const pts = Object.values(PU).flatMap((o) => Object.values(o)).map((r) => r[2]).filter(Boolean); return [{ ten: `${pts.length} phương trình đều cân bằng`, dat: pts.every(H.ptCanBang) && H.ptCanBang('C2H5OH + 3O2 -> 2CO2 + 3H2O') && H.ptCanBang('C2H5OH + O2 -> CH3COOH + H2O') }]; }
  });
})();
