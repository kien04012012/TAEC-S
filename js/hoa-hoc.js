/* =========================================================
   TIỆN ÍCH HOÁ HỌC – dùng chung cho 10 chủ đề Hoá
   Phân tích công thức, khối lượng mol, kiểm tra cân bằng phương trình,
   dãy hoạt động hoá học và bảng phản ứng của kim loại.
   ========================================================= */
(function () {
  const H = (PTN.hoa = {});
  // Khối lượng nguyên tử (amu) theo SGK
  H.NTK = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65, Br: 80, Ag: 108, Ba: 137, Pb: 207, Au: 197, I: 127, P: 31 };
  const CHI_SO = '₀₁₂₃₄₅₆₇₈₉';
  // "H2SO4" -> "H₂SO₄" (chỉ đổi chỉ số đứng sau kí hiệu hoặc dấu ngoặc)
  H.ct = (f) => String(f).replace(/([A-Za-z)])(\d+)/g, (_, a, so) => a + so.split('').map((c) => CHI_SO[+c]).join(''));
  // Đưa về dạng chuẩn: chỉ số thường, bỏ khoảng trắng
  H.chuan = (f) => String(f).replace(/[₀-₉]/g, (c) => CHI_SO.indexOf(c)).replace(/\s+/g, '');
  // Phân tích công thức -> { nguyên tố: số nguyên tử }. Hỗ trợ ngoặc: Al2(SO4)3
  H.phanTich = (f) => {
    const s = H.chuan(f), tk = s.match(/[A-Z][a-z]?|\d+|\(|\)/g) || [];
    if (tk.join('') !== s) throw new Error('Công thức lạ: ' + f);
    const ngan = [{}];
    for (let i = 0; i < tk.length; i++) {
      const t = tk[i], so = /^\d+$/.test(tk[i + 1] || '') ? +tk[i + 1] : 1;
      if (t === '(') ngan.push({});
      else if (t === ')') { const g = ngan.pop(); Object.entries(g).forEach(([e, n]) => { ngan[ngan.length - 1][e] = (ngan[ngan.length - 1][e] || 0) + n * so; }); if (/^\d+$/.test(tk[i + 1] || '')) i++; }
      else if (/^[A-Z]/.test(t)) { if (!(t in H.NTK)) throw new Error('Nguyên tố lạ: ' + t); ngan[ngan.length - 1][t] = (ngan[ngan.length - 1][t] || 0) + so; if (/^\d+$/.test(tk[i + 1] || '')) i++; }
      else throw new Error('Công thức lạ: ' + f);
    }
    if (ngan.length !== 1) throw new Error('Thiếu ngoặc: ' + f);
    return ngan[0];
  };
  // Khối lượng mol phân tử
  H.M = (f) => Object.entries(H.phanTich(f)).reduce((t, [e, n]) => t + H.NTK[e] * n, 0);
  // Tách phương trình "2Al + 6HCl -> 2AlCl3 + 3H2" thành [[hệ số, công thức], ...] hai vế
  H.tachPT = (pt) => pt.split(/->|→/).map((ve) => ve.split('+').map((x) => { const m = H.chuan(x).match(/^(\d*)(.+)$/); return [m[1] ? +m[1] : 1, m[2]]; }));
  const demVe = (ve) => { const d = {}; ve.forEach(([k, f]) => Object.entries(H.phanTich(f)).forEach(([e, n]) => { d[e] = (d[e] || 0) + k * n; })); return d; };
  // Phương trình đã cân bằng chưa (bảo toàn số nguyên tử từng nguyên tố)
  H.canBang = (trai, phai) => { const a = demVe(trai), b = demVe(phai); const ks = new Set([...Object.keys(a), ...Object.keys(b)]); return [...ks].every((e) => a[e] === b[e]); };
  H.ptCanBang = (pt) => { const [t, p] = H.tachPT(pt); return H.canBang(t, p); };
  // Tìm bộ hệ số nguyên nhỏ nhất (thử lần lượt, tối đa 'max') – đủ cho phương trình lớp 9
  H.timHeSo = (cacChatTrai, cacChatPhai, max = 12) => {
    const ds = [...cacChatTrai, ...cacChatPhai], n = ds.length, k = new Array(n).fill(1);
    let tot = null;
    const thu = (i) => {
      if (tot) return;
      if (i === n) { if (H.canBang(cacChatTrai.map((f, j) => [k[j], f]), cacChatPhai.map((f, j) => [k[j + cacChatTrai.length], f]))) tot = k.slice(); return; }
      for (let v = 1; v <= max && !tot; v++) { k[i] = v; thu(i + 1); }
    };
    thu(0);
    return tot;
  };
  // Viết phương trình đẹp: "2Al + 6HCl → 2AlCl₃ + 3H₂"
  H.hienPT = (pt) => H.tachPT(pt).map((ve) => ve.map(([k, f]) => (k > 1 ? k : '') + H.ct(f)).join(' + ')).join(' → ');
  // Khớp lựa chọn chứa công thức f (so theo từng "từ" công thức, không so chuỗi con)
  H.tuCT = (s) => String(s).replace(/[₀-₉]/g, (c) => CHI_SO.indexOf(c)).match(/[A-Z][A-Za-z0-9()]*/g) || [];
  H.khopCT = (f) => (s) => H.tuCT(s).includes(H.chuan(f));
  // Thể tích mol khí ở điều kiện chuẩn (25 °C, 1 bar)
  H.V_MOL = 24.79;

  /* ---------- Dãy hoạt động hoá học (SGK KHTN 9) ---------- */
  H.DAY = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au'];
  H.TEN = { K: 'potassium', Na: 'sodium', Ca: 'calcium', Mg: 'magnesium', Al: 'aluminium', Zn: 'zinc', Fe: 'iron', Pb: 'lead', H: 'hydrogen', Cu: 'copper', Ag: 'silver', Au: 'gold' };
  H.TEN_VN = { K: 'kali', Na: 'natri', Ca: 'canxi', Mg: 'magie', Al: 'nhôm', Zn: 'kẽm', Fe: 'sắt', Pb: 'chì', Cu: 'đồng', Ag: 'bạc', Au: 'vàng' };
  H.truoc = (a, b) => H.DAY.indexOf(a) < H.DAY.indexOf(b);
  H.tacDungNuoc = (kl) => ['K', 'Na', 'Ca'].includes(kl);
  H.tacDungAcid = (kl) => H.truoc(kl, 'H');
  // Kim loại kl đẩy được kim loại klMuoi ra khỏi dung dịch muối (trừ K, Na, Ca vì phản ứng với nước trước)
  H.dayMuoi = (kl, klMuoi) => !H.tacDungNuoc(kl) && kl !== klMuoi && H.truoc(kl, klMuoi);

  /* ---------- Bảng phản ứng kim loại (chủ đề Hoá 1, 2) ----------
     null = không phản ứng; 'nguy' = không làm thí nghiệm (kim loại kiềm + acid/muối) */
  H.PU = {
    O2: { K: '4K + O2 -> 2K2O', Na: '4Na + O2 -> 2Na2O', Mg: '2Mg + O2 -> 2MgO', Al: '4Al + 3O2 -> 2Al2O3', Zn: '2Zn + O2 -> 2ZnO', Fe: '3Fe + 2O2 -> Fe3O4', Cu: '2Cu + O2 -> 2CuO', Ag: null, Au: null },
    H2O: { K: '2K + 2H2O -> 2KOH + H2', Na: '2Na + 2H2O -> 2NaOH + H2', Mg: null, Al: null, Zn: null, Fe: null, Cu: null, Ag: null, Au: null },
    HCl: { K: 'nguy', Na: 'nguy', Mg: 'Mg + 2HCl -> MgCl2 + H2', Al: '2Al + 6HCl -> 2AlCl3 + 3H2', Zn: 'Zn + 2HCl -> ZnCl2 + H2', Fe: 'Fe + 2HCl -> FeCl2 + H2', Cu: null, Ag: null, Au: null },
    H2SO4: { K: 'nguy', Na: 'nguy', Mg: 'Mg + H2SO4 -> MgSO4 + H2', Al: '2Al + 3H2SO4 -> Al2(SO4)3 + 3H2', Zn: 'Zn + H2SO4 -> ZnSO4 + H2', Fe: 'Fe + H2SO4 -> FeSO4 + H2', Cu: null, Ag: null, Au: null },
    CuSO4: { K: 'nguy', Na: 'nguy', Mg: 'Mg + CuSO4 -> MgSO4 + Cu', Al: '2Al + 3CuSO4 -> Al2(SO4)3 + 3Cu', Zn: 'Zn + CuSO4 -> ZnSO4 + Cu', Fe: 'Fe + CuSO4 -> FeSO4 + Cu', Cu: null, Ag: null, Au: null },
    AgNO3: { K: 'nguy', Na: 'nguy', Mg: 'Mg + 2AgNO3 -> Mg(NO3)2 + 2Ag', Al: 'Al + 3AgNO3 -> Al(NO3)3 + 3Ag', Zn: 'Zn + 2AgNO3 -> Zn(NO3)2 + 2Ag', Fe: 'Fe + 2AgNO3 -> Fe(NO3)2 + 2Ag', Cu: 'Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag', Ag: null, Au: null }
  };
  H.TEN_CHAT = { O2: 'đốt trong oxygen', H2O: 'nước', HCl: 'dung dịch HCl', H2SO4: 'dung dịch H₂SO₄ loãng', CuSO4: 'dung dịch CuSO₄', AgNO3: 'dung dịch AgNO₃' };
  H.KL = ['K', 'Na', 'Mg', 'Al', 'Zn', 'Fe', 'Cu', 'Ag', 'Au'];
  // Hiện tượng quan sát được
  H.hienTuong = (kl, chat) => {
    const pt = H.PU[chat][kl];
    if (pt === 'nguy') return 'Không làm thí nghiệm này: kim loại kiềm phản ứng mãnh liệt với nước trong dung dịch, rất nguy hiểm.';
    if (!pt) return 'Không có hiện tượng gì – không xảy ra phản ứng.';
    return { O2: 'Kim loại cháy (hoặc nóng đỏ), tạo oxide.', H2O: 'Kim loại chạy trên mặt nước, có khí H₂ thoát ra, dung dịch làm quỳ tím hoá xanh.', HCl: 'Kim loại tan dần, có bọt khí H₂ thoát ra.', H2SO4: 'Kim loại tan dần, có bọt khí H₂ thoát ra.', CuSO4: 'Có lớp đồng màu đỏ bám vào kim loại, màu xanh của dung dịch nhạt dần.', AgNO3: 'Có lớp bạc màu xám trắng bám vào kim loại' + (kl === 'Cu' ? ', dung dịch chuyển sang màu xanh.' : '.') }[chat];
  };
  // Sản phẩm chính (muối/oxide/base) – chất đầu tiên ở vế phải
  H.sanPham = (kl, chat) => { const pt = H.PU[chat][kl]; return pt && pt !== 'nguy' ? H.tachPT(pt)[1][0][1] : null; };
  // Số mol H2 sinh ra từ 1 mol kim loại
  H.molH2 = (kl, chat) => { const pt = H.PU[chat] && H.PU[chat][kl]; if (!pt || pt === 'nguy') return 0; const [t, p] = H.tachPT(pt); const h = p.find(([, f]) => f === 'H2'); const k = t.find(([, f]) => f === kl); return h ? h[0] / k[0] : 0; };
})();
