/* =========================================================
   HỒ SƠ NĂNG LỰC HỌC SINH (learner model)
   - Lưu trong localStorage, khoá 'hoSoPTN9'
   - Điểm thành thạo từng kỹ năng 0–100, mức độ câu hỏi, lỗi sai hay gặp, huy hiệu
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const KHOA = 'hoSoPTN9', KHOA_SAO_LUU = 'hoSoPTN9_saoLuu';
  const HS = (PTN.hoSo = {});

  /* ---------- Quy tắc tính điểm (hàm thuần, dễ kiểm thử) ---------- */
  HS.DIEM_DAU = 30;
  HS.BANG_DIEM = { 1: { dung: 8, sai: -10 }, 2: { dung: 12, sai: -8 }, 3: { dung: 16, sai: -6 } };

  HS.taoKyNangMoi = () => ({ diem: HS.DIEM_DAU, soCau: 0, soDung: 0, chuoiDung: 0, chuoiSai: 0, lanCuoi: null });

  // Cập nhật điểm 1 kỹ năng sau 1 câu. tk = trạng thái kỹ năng. Trả về số điểm thay đổi.
  HS.capNhatDiem = (tk, { dung, mucDo, dungGoiY }) => {
    const bang = HS.BANG_DIEM[mucDo] || HS.BANG_DIEM[2];
    let doi = dung ? bang.dung : bang.sai;
    if (dung && dungGoiY) doi = Math.ceil(doi / 2);
    const cu = tk.diem;
    tk.diem = Math.max(0, Math.min(100, tk.diem + doi));
    tk.soCau++; if (dung) tk.soDung++;
    tk.chuoiDung = dung ? tk.chuoiDung + 1 : 0;
    tk.chuoiSai = dung ? 0 : tk.chuoiSai + 1;
    tk.lanCuoi = T.bayGio();
    return tk.diem - cu;
  };

  // Chọn mức độ câu hỏi theo điểm và chuỗi đúng/sai
  HS.chonMucDo = (tk) => {
    let m = tk.diem < 40 ? 1 : tk.diem <= 70 ? 2 : 3;
    if (tk.chuoiSai >= 2) m -= 1;
    else if (tk.chuoiDung >= 3) m += 1;
    return Math.max(1, Math.min(3, m));
  };
  HS.laThanhThao = (tk) => tk.diem >= 85 && tk.soCau >= 5;
  HS.nhanMuc = (diem, tk) => (tk && HS.laThanhThao(tk) ? 'Thành thạo ✓' : diem < 40 ? 'Cần luyện' : diem <= 70 ? 'Đang tiến bộ' : 'Vững');
  HS.mauMuc = (diem) => (diem < 40 ? '#ef6c00' : diem <= 70 ? '#f9a825' : '#2e7d32');
  HS.TEN_MUC = { 1: 'Nhận biết', 2: 'Thông hiểu', 3: 'Vận dụng' };

  /* ---------- Hồ sơ ---------- */
  HS.taoMoi = () => ({
    phienBan: 1, bietDanh: '', tongDiem: 0, huyHieu: [], chuoiDungToanCuc: 0, suaSai: false,
    chuDe: {}, lichSu: [], lichSuHoc: [], cacCauDaHoi: [],
    thongKeAI: { soLanGoi: 0, soCauTao: 0, soCauBiLoai: 0, soLanDungDuPhong: 0 }
  });

  HS.du = null; // dữ liệu hồ sơ đang dùng
  HS.tai = () => {
    const d = T.luuTru.doc(KHOA, null);
    HS.du = d && typeof d === 'object' ? Object.assign(HS.taoMoi(), d) : HS.taoMoi();
    HS.du.thongKeAI = Object.assign(HS.taoMoi().thongKeAI, HS.du.thongKeAI || {});
    return HS.du;
  };
  HS.luu = () => T.luuTru.ghi(KHOA, HS.du);
  HS.dangTrinhDien = () => !!T.luuTru.doc(KHOA_SAO_LUU, null);

  // Bảo đảm hồ sơ có mục cho chủ đề, có đủ mọi kỹ năng (di trú khi chủ đề thêm kỹ năng mới)
  HS.chuDe = (id) => {
    const m = PTN.cacChuDe[id];
    let c = HS.du.chuDe[id];
    if (!c) c = HS.du.chuDe[id] = { daKiemTraDauVao: false, kyNang: {}, loiSai: {}, cacBuoi: [] };
    if (m) m.kyNang.forEach((k) => { if (!c.kyNang[k.ma]) c.kyNang[k.ma] = HS.taoKyNangMoi(); });
    return c;
  };
  HS.daBatDau = (id) => { const c = HS.du.chuDe[id]; return !!c && (c.daKiemTraDauVao || Object.values(c.kyNang).some((k) => k.soCau > 0)); };
  HS.phanTram = (id) => { const m = PTN.cacChuDe[id]; if (!m || !HS.daBatDau(id)) return 0; const c = HS.chuDe(id); return Math.round(m.kyNang.reduce((t, k) => t + c.kyNang[k.ma].diem, 0) / m.kyNang.length); };
  HS.hoanThanh = (id) => { const m = PTN.cacChuDe[id]; if (!m) return false; const c = HS.chuDe(id); return m.kyNang.every((k) => HS.laThanhThao(c.kyNang[k.ma])); };

  HS.congDiem = (n) => { HS.du.tongDiem += n; HS.kiemTraHuyHieu(); HS.luu(); PTN.capNhatThanhTren && PTN.capNhatThanhTren(); };

  // Ghi kết quả 1 câu trả lời. Trả về {doi: điểm kỹ năng thay đổi}
  HS.ghiKetQua = (chuDeId, cau, { dung, maLoi, dungGoiY, nguon }) => {
    const c = HS.chuDe(chuDeId);
    const tk = c.kyNang[cau.kyNang] || (c.kyNang[cau.kyNang] = HS.taoKyNangMoi());
    // "Sửa sai": trả lời đúng một câu có đáp án nhiễu nhắm vào lỗi em từng mắc >= 2 lần
    if (dung && (cau.maLoiTheoLuaChon || []).some((l) => l && (c.loiSai[l] || 0) >= 2)) HS.du.suaSai = true;
    const doi = HS.capNhatDiem(tk, { dung, mucDo: cau.mucDo, dungGoiY });
    if (!dung && maLoi) c.loiSai[maLoi] = (c.loiSai[maLoi] || 0) + 1;
    HS.du.chuoiDungToanCuc = dung ? (HS.du.chuoiDungToanCuc || 0) + 1 : 0;
    HS.du.lichSu.push({ thoiGian: T.bayGio(), chuDe: chuDeId, kyNang: cau.kyNang, mucDo: cau.mucDo, dung, loiSai: dung ? null : maLoi || null, nguon, dungGoiY: !!dungGoiY, tomTat: String(cau.noiDung).slice(0, 80) });
    if (HS.du.lichSu.length > 300) HS.du.lichSu.splice(0, HS.du.lichSu.length - 300);
    if (dung) HS.du.tongDiem += dungGoiY ? 1 : cau.mucDo;
    HS.kiemTraHuyHieu(); HS.luu();
    PTN.capNhatThanhTren && PTN.capNhatThanhTren();
    return { doi };
  };

  // Dùng cho bài tập tương tác của chủ đề (thử thách thêm)
  HS.capNhatKyNang = (chuDeId, maKyNang, dung, mucDo) =>
    HS.ghiKetQua(chuDeId, { kyNang: maKyNang, mucDo: mucDo || 2, noiDung: 'Thử thách tương tác', maLoiTheoLuaChon: [] }, { dung, maLoi: null, dungGoiY: false, nguon: 'thu_thach' });

  HS.ghiHoatDongHoc = (chuDeId, hanhDong, chiTiet) => {
    HS.du.lichSuHoc.push({ thoiGian: T.bayGio(), chuDe: chuDeId, hanhDong, chiTiet: String(chiTiet || '').slice(0, 80) });
    if (HS.du.lichSuHoc.length > 200) HS.du.lichSuHoc.splice(0, HS.du.lichSuHoc.length - 200);
    HS.luu();
  };
  HS.daHoi = (bam) => HS.du.cacCauDaHoi.includes(bam);
  HS.ghiDaHoi = (bam) => { HS.du.cacCauDaHoi.push(bam); if (HS.du.cacCauDaHoi.length > 500) HS.du.cacCauDaHoi.splice(0, HS.du.cacCauDaHoi.length - 500); };
  HS.ghiBuoi = (chuDeId, soCau, soDung) => { const c = HS.chuDe(chuDeId); c.cacBuoi.push({ ngay: T.homNay(), soCau, soDung }); if (c.cacBuoi.length > 30) c.cacBuoi.shift(); HS.luu(); };

  /* ---------- Huy hiệu ---------- */
  HS.dsHuyHieu = () => {
    const ds = [
      { ma: 'tap_su', ten: 'Nhà khoa học tập sự', dk: 'Đạt 10 điểm', dat: (h) => h.tongDiem >= 10 },
      { ma: 'nghien_cuu', ten: 'Nhà nghiên cứu', dk: 'Đạt 50 điểm', dat: (h) => h.tongDiem >= 50 },
      { ma: 'giao_su', ten: 'Giáo sư nhí', dk: 'Đạt 150 điểm', dat: (h) => h.tongDiem >= 150 },
      { ma: 'chuoi_5', ten: 'Chuỗi 5 câu đúng', dk: 'Đúng 5 câu liên tiếp', dat: (h) => (h.chuoiDungToanCuc || 0) >= 5 },
      { ma: 'sua_sai', ten: 'Biết sửa sai', dk: 'Đúng một câu nhắm vào lỗi em từng mắc từ 2 lần', dat: (h) => !!h.suaSai },
      { ma: 'dau_vao', ten: 'Khởi hành', dk: 'Hoàn thành bài kiểm tra đầu vào đầu tiên', dat: (h) => Object.values(h.chuDe).some((c) => c.daKiemTraDauVao) },
      { ma: 'kham_pha_3', ten: 'Nhà thám hiểm', dk: 'Khám phá 3 chủ đề', dat: (h) => new Set(h.lichSuHoc.map((x) => x.chuDe).concat(h.lichSu.map((x) => x.chuDe))).size >= 3 },
      { ma: 'hoan_thanh_1', ten: 'Về đích', dk: 'Hoàn thành 1 chủ đề', dat: () => Object.keys(PTN.cacChuDe).some(HS.hoanThanh) },
      { ma: 'thu_thach_5', ten: 'Nhà thực nghiệm', dk: 'Hoàn thành 5 thử thách trong mô phỏng', dat: (h) => Object.keys(h.thuThachDat || {}).length >= 5 },
      { ma: 'ba_mon', ten: 'Nhà khoa học tự nhiên', dk: 'Luyện tập ở cả 3 phân môn Sinh, Lý, Hoá', dat: (h) => new Set(h.lichSu.map((x) => (PTN.danhMuc.find((d) => d.id === x.chuDe) || {}).mon).filter(Boolean)).size >= 3 },
      { ma: 'hoan_thanh_het', ten: 'Bậc thầy KHTN 9', dk: 'Hoàn thành tất cả chủ đề đã có', dat: () => Object.keys(PTN.cacChuDe).length > 0 && Object.keys(PTN.cacChuDe).every(HS.hoanThanh) }
    ];
    Object.values(PTN.cacChuDe).forEach((m) => ds.push({ ma: m.huyHieu.ma, ten: m.huyHieu.ten, dk: 'Thành thạo mọi kỹ năng của chủ đề ' + PTN.tenNgan(m.thongTin), dat: () => HS.hoanThanh(m.id) }));
    return ds;
  };
  HS.kiemTraHuyHieu = () => {
    HS.dsHuyHieu().forEach((b) => {
      if (!HS.du.huyHieu.includes(b.ma) && b.dat(HS.du)) { HS.du.huyHieu.push(b.ma); setTimeout(() => T.thongBao('Em vừa nhận huy hiệu: ' + b.ten, 'vang'), 400); }
    });
  };

  /* ---------- Xuất / nhập / xoá ---------- */
  HS.xuat = () => {
    const blob = new Blob([JSON.stringify(HS.du, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'ho-so-' + (HS.du.bietDanh || 'hoc-sinh') + '-' + T.homNay() + '.json';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
  HS.hopLe = (d) => d && typeof d === 'object' && typeof d.chuDe === 'object' && Array.isArray(d.lichSu) && typeof d.tongDiem === 'number';
  HS.nhap = (chuoi) => {
    const d = T.docJSON(chuoi, null);
    if (!HS.hopLe(d)) return false;
    HS.du = Object.assign(HS.taoMoi(), d); HS.luu(); return true;
  };
  HS.xoa = () => { HS.du = HS.taoMoi(); HS.luu(); };

  /* ---------- Chế độ trình diễn (cho giám khảo) ---------- */
  HS.batTrinhDien = () => {
    if (!HS.dangTrinhDien()) T.luuTru.ghi(KHOA_SAO_LUU, HS.du);
    HS.du = HS.taoHoSoMau(); HS.luu();
  };
  HS.tatTrinhDien = () => {
    const sl = T.luuTru.doc(KHOA_SAO_LUU, null);
    HS.du = sl ? Object.assign(HS.taoMoi(), sl) : HS.taoMoi();
    T.luuTru.xoa(KHOA_SAO_LUU); HS.luu();
  };
  // Hồ sơ mẫu: học sinh "Bạn Demo" mạnh/yếu rõ rệt để thấy cá nhân hoá
  HS.taoHoSoMau = () => {
    const h = HS.taoMoi();
    h.bietDanh = 'Bạn Demo'; h.tongDiem = 42; h.huyHieu = ['tap_su', 'dau_vao', 'ba_mon']; h.thuThachDat = { 'l7-tt1': true, 'h2-tt3': true };
    const mau = {
      'mendel-mot-cap': { diem: { thuat_ngu: 88, kg_kh: 90, giao_tu: 35, punnett: 62, ti_le_kg: 28, ti_le_kh: 55, lai_phan_tich: 45, bai_toan_nguoc: 20 }, loi: { NHAM_TI_LE: 4, GIAO_TU_2_ALEN: 3, SAI_LAI_PHAN_TICH: 1 } },
      'nguyen-phan-giam-phan': { diem: {}, loi: { NHAM_KEP_DON: 3, NHAM_KET_QUA: 2 } },
      'cau-truc-adn': { diem: {}, loi: { QUEN_CHIA_2: 2 } },
      'ly-dinh-luat-ohm': { diem: {}, loi: { NHAN_THAY_CHIA: 3 } },
      'ly-khuc-xa': { diem: {}, loi: {} },
      'hoa-day-hoat-dong': { diem: {}, loi: { QUEN_KL_KIEM: 3, NHAM_THU_TU: 2 } },
      'hoa-alkane': { diem: {}, loi: { SAI_CAN_BANG: 3 } }
    };
    Object.keys(mau).forEach((id) => { const m = PTN.cacChuDe[id]; if (m) Object.keys(mau[id].loi).forEach((ma) => { if (!m.maLoi.some((x) => x.ma === ma)) delete mau[id].loi[ma]; }); });
    Object.keys(mau).forEach((id) => {
      const m = PTN.cacChuDe[id]; if (!m) return;
      const c = (h.chuDe[id] = { daKiemTraDauVao: true, kyNang: {}, loiSai: mau[id].loi, cacBuoi: [] });
      m.kyNang.forEach((k, i) => {
        const d = mau[id].diem[k.ma] != null ? mau[id].diem[k.ma] : [72, 30, 55, 40, 65, 25, 50, 35][i % 8];
        const so = d > 80 ? 7 : 4;
        c.kyNang[k.ma] = { diem: d, soCau: so, soDung: Math.round((so * d) / 100), chuoiDung: 0, chuoiSai: d < 30 ? 1 : 0, lanCuoi: '2026-11-28T20:00:00' };
      });
      const ti = [0.5, 0.55, 0.6, 0.7, 0.75];
      ti.forEach((x, i) => c.cacBuoi.push({ ngay: '2026-11-' + (20 + i * 2), soCau: 10, soDung: Math.round(10 * x) }));
      m.kyNang.forEach((k) => h.lichSu.push({ thoiGian: '2026-11-28T20:05:00', chuDe: id, kyNang: k.ma, mucDo: 1, dung: c.kyNang[k.ma].diem > 50, loiSai: null, nguon: 'du_phong', dungGoiY: false, tomTat: 'Câu luyện tập mẫu' }));
      h.lichSuHoc.push({ thoiGian: '2026-11-28T19:50:00', chuDe: id, hanhDong: 'xem_mo_phong', chiTiet: 'Mô phỏng mẫu' });
    });
    return h;
  };
})();
