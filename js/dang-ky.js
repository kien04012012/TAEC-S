/* =========================================================
   ĐĂNG KÝ CHỦ ĐỀ
   Mỗi file trong thư mục chu-de/ gọi PTN.dangKyChuDe({...}) đúng một lần.
   Hàm này kiểm tra module có đủ các trường bắt buộc của "hợp đồng chủ đề".
   ========================================================= */
PTN.cacChuDe = {};

PTN.dangKyChuDe = function (m) {
  const loi = [];
  const batBuoc = ['id', 'kyNang', 'maLoi', 'phamViKienThuc', 'quyUocKiemChung', 'veHoc', 'moPhongTheo', 'kiemChung', 'nganHang', 'kiemThu'];
  batBuoc.forEach((k) => { if (m[k] === undefined) loi.push('thiếu trường ' + k); });
  const muc = PTN.danhMuc.find((d) => d.id === m.id);
  if (!muc) loi.push('id "' + m.id + '" không có trong danh mục');
  if (m.kyNang && (m.kyNang.length < 3 || m.kyNang.length > 9)) loi.push('nên có 5–8 kỹ năng');
  (m.thuThach || []).forEach((t) => { if (!t.ma || !t.de || typeof t.kiemTra !== 'function' || !m.kyNang.some((k) => k.ma === t.kyNang)) loi.push('thử thách ' + (t.ma || '?') + ' thiếu trường hoặc sai kỹ năng'); });
  if (loi.length) { console.error('[Chủ đề ' + m.id + '] không đăng ký được:', loi.join('; ')); return; }
  m.thongTin = muc;
  m.loaiKiemChung = m.loaiKiemChung || ['khong'];
  if (!m.loaiKiemChung.includes('khong')) m.loaiKiemChung.push('khong');
  m.huyHieu = m.huyHieu || { ma: 'chuyen_gia_' + m.id, ten: 'Chuyên gia ' + muc.ten.toLowerCase() };
  PTN.cacChuDe[m.id] = m;
};

// Lấy tên kỹ năng / tên lỗi để hiển thị
PTN.tenKyNang = (m, ma) => (m.kyNang.find((k) => k.ma === ma) || { ten: ma }).ten;
PTN.timLoi = (m, ma) => m.maLoi.find((l) => l.ma === ma) || { ma, ten: ma, giaiThich: '' };
