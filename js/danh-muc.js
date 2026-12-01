/* =========================================================
   DANH MỤC CHỦ ĐỀ
   Trang chủ dùng danh mục này để hiện 10 thẻ, kể cả chủ đề chưa làm ("Sắp ra mắt").
   Muốn thêm chủ đề 11, 12…: thêm một dòng vào đây rồi tạo file trong thư mục chu-de/.
   ========================================================= */
// Ba phân môn của Khoa học tự nhiên 9
PTN.MON = {
  sinh: { ten: 'Sinh học', mau: '#2e7d32', moTa: 'Di truyền và tiến hoá' },
  ly: { ten: 'Vật lý', mau: '#1565c0', moTa: 'Năng lượng cơ học, ánh sáng, điện, điện từ' },
  hoa: { ten: 'Hoá học', mau: '#6a1b9a', moTa: 'Kim loại, chất hữu cơ, nhiên liệu' }
};
// Tên ngắn của chủ đề, ví dụ "Vật lý 3"
PTN.tenNgan = (d) => (PTN.MON[d.mon] ? PTN.MON[d.mon].ten : '') + ' ' + d.so;

PTN.danhMuc = [
  { mon: 'sinh', so: 1, id: 'mendel-mot-cap', ten: 'Lai một cặp tính trạng', moTaNgan: 'Thí nghiệm của Mendel với đậu Hà Lan, định luật phân li.', mau: '#2e7d32',
    bieuTuong: '<circle cx="16" cy="18" r="9" fill="#f4c430"/><circle cx="30" cy="22" r="7" fill="#7cb342"/>' },
  { mon: 'sinh', so: 2, id: 'mendel-hai-cap', ten: 'Lai hai cặp tính trạng', moTaNgan: 'Phân li độc lập, tỉ lệ 9 : 3 : 3 : 1, biến dị tổ hợp.', mau: '#558b2f',
    bieuTuong: '<rect x="6" y="6" width="12" height="12" rx="3" fill="#f4c430"/><rect x="20" y="6" width="12" height="12" rx="3" fill="#cddc39"/><rect x="6" y="20" width="12" height="12" rx="3" fill="#8bc34a"/><rect x="20" y="20" width="12" height="12" rx="3" fill="#558b2f"/>' },
  { mon: 'sinh', so: 3, id: 'cau-truc-adn', ten: 'Nucleic acid, DNA và gene', moTaNgan: 'Cấu trúc xoắn kép, nguyên tắc bổ sung A–T, G–C.', mau: '#1565c0',
    bieuTuong: '<path d="M10 4 C30 12 10 26 30 36 M30 4 C10 12 30 26 10 36" stroke="#1565c0" stroke-width="3" fill="none"/><path d="M14 10h12M12 20h16M14 30h12" stroke="#90caf9" stroke-width="3"/>' },
  { mon: 'sinh', so: 4, id: 'tai-ban-phien-ma', ten: 'Tái bản DNA và phiên mã', moTaNgan: 'Nhân đôi bán bảo toàn, tổng hợp RNA từ mạch khuôn.', mau: '#00838f',
    bieuTuong: '<path d="M6 20 L18 20 M18 20 L34 8 M18 20 L34 32" stroke="#00838f" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="18" cy="20" r="4" fill="#ffb300"/>' },
  { mon: 'sinh', so: 5, id: 'dich-ma', ten: 'Dịch mã: từ gene đến protein', moTaNgan: 'Codon, ribosome, tRNA và chuỗi amino acid.', mau: '#6a1b9a',
    bieuTuong: '<rect x="4" y="22" width="32" height="6" rx="3" fill="#ce93d8"/><ellipse cx="20" cy="18" rx="10" ry="8" fill="#6a1b9a"/><circle cx="8" cy="8" r="4" fill="#ffb300"/><circle cx="16" cy="6" r="4" fill="#ef5350"/>' },
  { mon: 'sinh', so: 6, id: 'dot-bien-gene', ten: 'Đột biến gene', moTaNgan: 'Mất, thêm, thay thế một cặp nucleotide và hậu quả.', mau: '#c62828',
    bieuTuong: '<path d="M4 20h32" stroke="#ef9a9a" stroke-width="6"/><rect x="16" y="13" width="8" height="14" rx="2" fill="#c62828"/><path d="M28 6 l4 4 m0 -4 l-4 4" stroke="#c62828" stroke-width="2"/>' },
  { mon: 'sinh', so: 7, id: 'nhiem-sac-the', ten: 'Nhiễm sắc thể và giới tính', moTaNgan: 'Bộ NST 2n, n; cơ chế xác định giới tính XX – XY.', mau: '#ad1457',
    bieuTuong: '<path d="M10 6 L18 34 M18 6 L10 34" stroke="#ad1457" stroke-width="5" stroke-linecap="round"/><path d="M24 8 L30 20 L36 8 M30 20 L30 34" stroke="#1565c0" stroke-width="5" stroke-linecap="round" fill="none"/>' },
  { mon: 'sinh', so: 8, id: 'nguyen-phan-giam-phan', ten: 'Nguyên phân và giảm phân', moTaNgan: 'Các kì phân bào, số NST thay đổi ra sao.', mau: '#ef6c00',
    bieuTuong: '<circle cx="12" cy="20" r="10" fill="none" stroke="#ef6c00" stroke-width="3"/><circle cx="28" cy="20" r="10" fill="none" stroke="#ef6c00" stroke-width="3"/><path d="M9 16v8M15 16v8M25 16v8M31 16v8" stroke="#5d4037" stroke-width="3"/>' },
  { mon: 'sinh', so: 9, id: 'dot-bien-nst', ten: 'Đột biến nhiễm sắc thể', moTaNgan: 'Mất, lặp, đảo, chuyển đoạn; lệch bội và đa bội.', mau: '#4527a0',
    bieuTuong: '<rect x="4" y="15" width="7" height="10" fill="#7e57c2"/><rect x="12" y="15" width="7" height="10" fill="#b39ddb"/><rect x="20" y="15" width="7" height="10" fill="#7e57c2"/><rect x="28" y="15" width="7" height="10" fill="#ffca28"/>' },
  { mon: 'sinh', so: 10, id: 'chon-loc-tu-nhien', ten: 'Tiến hoá và chọn lọc tự nhiên', moTaNgan: 'Bướm sâu đo, chọn lọc tự nhiên và nhân tạo.', mau: '#5d4037',
    bieuTuong: '<path d="M20 20 C10 6 2 14 8 22 C2 30 12 34 20 22 C28 34 38 30 32 22 C38 14 30 6 20 20Z" fill="#5d4037"/><path d="M20 12v18" stroke="#fff" stroke-width="2"/>' },
  // ---------- VẬT LÝ ----------
  { mon: 'ly', so: 1, id: 'ly-co-nang', ten: 'Động năng, thế năng, cơ năng', moTaNgan: 'Con lắc, vật rơi: chuyển hoá và bảo toàn cơ năng.', mau: '#1565c0',
    bieuTuong: '<line x1="20" y1="4" x2="30" y2="26" stroke="#1565c0" stroke-width="3"/><circle cx="30" cy="28" r="6" fill="#ffb300"/><path d="M6 36h28" stroke="#90a4ae" stroke-width="3"/>' },
  { mon: 'ly', so: 2, id: 'ly-cong-cong-suat', ten: 'Công và công suất', moTaNgan: 'A = F·s, P = A/t – ai làm việc "khoẻ" hơn?', mau: '#0277bd',
    bieuTuong: '<rect x="6" y="18" width="14" height="12" fill="#8d6e63"/><path d="M20 24h14M28 18l6 6-6 6" stroke="#0277bd" stroke-width="3" fill="none"/>' },
  { mon: 'ly', so: 3, id: 'ly-khuc-xa', ten: 'Khúc xạ ánh sáng', moTaNgan: 'Tia sáng gãy khúc khi đi qua mặt phân cách, chiết suất.', mau: '#00838f',
    bieuTuong: '<rect x="2" y="20" width="36" height="18" fill="#b3e5fc"/><path d="M6 4 L20 20 L28 36" stroke="#ff7043" stroke-width="3" fill="none"/>' },
  { mon: 'ly', so: 4, id: 'ly-phan-xa-toan-phan', ten: 'Phản xạ toàn phần', moTaNgan: 'Góc tới hạn, cáp quang.', mau: '#006064',
    bieuTuong: '<rect x="2" y="4" width="36" height="18" fill="#b3e5fc"/><path d="M4 20 L20 6 L36 20" stroke="#ff7043" stroke-width="3" fill="none"/>' },
  { mon: 'ly', so: 5, id: 'ly-lang-kinh', ten: 'Lăng kính, tán sắc ánh sáng', moTaNgan: 'Ánh sáng trắng tách thành dải màu, màu sắc vật.', mau: '#5e35b1',
    bieuTuong: '<path d="M20 4 L36 34 H4 Z" fill="#e1f5fe" stroke="#5e35b1" stroke-width="2"/><path d="M24 20 L38 14 M24 20 L38 20 M24 20 L38 26" stroke="#e53935" stroke-width="2"/>' },
  { mon: 'ly', so: 6, id: 'ly-thau-kinh', ten: 'Thấu kính và sự tạo ảnh', moTaNgan: 'Thấu kính hội tụ, phân kì, kính lúp.', mau: '#283593',
    bieuTuong: '<ellipse cx="20" cy="20" rx="6" ry="17" fill="#bbdefb" stroke="#283593" stroke-width="2"/><path d="M2 12 L20 12 L38 28" stroke="#ff7043" stroke-width="2" fill="none"/>' },
  { mon: 'ly', so: 7, id: 'ly-dinh-luat-ohm', ten: 'Điện trở – định luật Ohm', moTaNgan: 'I = U/R, điện trở của dây dẫn.', mau: '#ef6c00',
    bieuTuong: '<path d="M2 20h8l3-6 4 12 4-12 4 12 3-6h10" stroke="#ef6c00" stroke-width="3" fill="none"/>' },
  { mon: 'ly', so: 8, id: 'ly-mach-noi-tiep-song-song', ten: 'Đoạn mạch nối tiếp, song song', moTaNgan: 'Điện trở tương đương, cường độ, hiệu điện thế.', mau: '#e65100',
    bieuTuong: '<rect x="4" y="8" width="12" height="6" fill="#ef6c00"/><rect x="24" y="8" width="12" height="6" fill="#ef6c00"/><rect x="14" y="26" width="12" height="6" fill="#ef6c00"/><path d="M2 11h2M16 11h8M36 11h2M2 11v18h12M26 29h12V11" stroke="#555" stroke-width="2" fill="none"/>' },
  { mon: 'ly', so: 9, id: 'ly-cong-suat-dien', ten: 'Năng lượng và công suất điện', moTaNgan: 'P = U·I, tiền điện, tiết kiệm điện.', mau: '#f9a825',
    bieuTuong: '<circle cx="20" cy="16" r="10" fill="#fff59d" stroke="#f9a825" stroke-width="2"/><rect x="15" y="26" width="10" height="8" fill="#90a4ae"/>' },
  { mon: 'ly', so: 10, id: 'ly-cam-ung-dien-tu', ten: 'Cảm ứng điện từ, dòng điện xoay chiều', moTaNgan: 'Nam châm, cuộn dây, máy phát điện.', mau: '#455a64',
    bieuTuong: '<rect x="4" y="14" width="10" height="12" fill="#e53935"/><rect x="14" y="14" width="10" height="12" fill="#1e88e5"/><path d="M26 10 q6 10 0 20 M30 10 q6 10 0 20" stroke="#ff8f00" stroke-width="3" fill="none"/>' },
  // ---------- HOÁ HỌC ----------
  { mon: 'hoa', so: 1, id: 'hoa-tinh-chat-kim-loai', ten: 'Tính chất chung của kim loại', moTaNgan: 'Tác dụng với oxygen, acid, dung dịch muối.', mau: '#6a1b9a',
    bieuTuong: '<rect x="6" y="10" width="28" height="20" rx="3" fill="#b0bec5"/><path d="M10 14 L30 26" stroke="#fff" stroke-width="3"/>' },
  { mon: 'hoa', so: 2, id: 'hoa-day-hoat-dong', ten: 'Dãy hoạt động hoá học', moTaNgan: 'Kim loại nào đẩy được kim loại nào?', mau: '#8e24aa',
    bieuTuong: '<rect x="2" y="16" width="7" height="8" fill="#ab47bc"/><rect x="11" y="16" width="7" height="8" fill="#ba68c8"/><rect x="20" y="16" width="7" height="8" fill="#ce93d8"/><rect x="29" y="16" width="7" height="8" fill="#e1bee7"/>' },
  { mon: 'hoa', so: 3, id: 'hoa-tach-kim-loai', ten: 'Tách kim loại, hợp kim', moTaNgan: 'Luyện gang, nhiệt luyện, điện phân, hợp kim.', mau: '#4a148c',
    bieuTuong: '<path d="M10 6h20l-4 28H14z" fill="#ff7043"/><rect x="12" y="30" width="16" height="6" fill="#616161"/>' },
  { mon: 'hoa', so: 4, id: 'hoa-kim-loai-phi-kim', ten: 'Kim loại và phi kim', moTaNgan: 'Khác nhau về tính chất vật lí, hoá học.', mau: '#7b1fa2',
    bieuTuong: '<rect x="4" y="10" width="14" height="20" fill="#90a4ae"/><circle cx="29" cy="20" r="8" fill="#fdd835"/>' },
  { mon: 'hoa', so: 5, id: 'hoa-chat-huu-co', ten: 'Chất hữu cơ, công thức phân tử', moTaNgan: 'Công thức phân tử, cấu tạo, khối lượng phân tử.', mau: '#00695c',
    bieuTuong: '<circle cx="20" cy="20" r="6" fill="#424242"/><circle cx="8" cy="10" r="4" fill="#eee" stroke="#999"/><circle cx="32" cy="10" r="4" fill="#eee" stroke="#999"/><circle cx="8" cy="30" r="4" fill="#eee" stroke="#999"/><circle cx="32" cy="30" r="4" fill="#eee" stroke="#999"/>' },
  { mon: 'hoa', so: 6, id: 'hoa-alkane', ten: 'Alkane, phản ứng cháy', moTaNgan: 'Methane, công thức CnH2n+2, phản ứng cháy.', mau: '#1b5e20',
    bieuTuong: '<path d="M20 4 C30 16 30 26 20 36 C10 26 10 16 20 4Z" fill="#42a5f5"/><path d="M20 16 C25 24 24 30 20 34 C16 30 15 24 20 16Z" fill="#fff59d"/>' },
  { mon: 'hoa', so: 7, id: 'hoa-alkene', ten: 'Alkene, phản ứng cộng', moTaNgan: 'Ethylene, liên kết đôi, làm mất màu nước bromine.', mau: '#2e7d32',
    bieuTuong: '<circle cx="12" cy="20" r="6" fill="#424242"/><circle cx="28" cy="20" r="6" fill="#424242"/><path d="M17 17h6M17 23h6" stroke="#424242" stroke-width="2"/>' },
  { mon: 'hoa', so: 8, id: 'hoa-nhien-lieu', ten: 'Nhiên liệu và năng lượng', moTaNgan: 'Đốt cháy nhiên liệu, nhiệt lượng, khí thải.', mau: '#bf360c',
    bieuTuong: '<rect x="12" y="14" width="16" height="22" rx="3" fill="#ff7043"/><path d="M20 2 C26 8 24 12 20 14 C16 12 14 8 20 2Z" fill="#ffca28"/>' },
  { mon: 'hoa', so: 9, id: 'hoa-ruou-giam', ten: 'Ethylic alcohol, acetic acid', moTaNgan: 'Độ rượu, giấm ăn, phản ứng ester hoá.', mau: '#ad1457',
    bieuTuong: '<path d="M12 6h16v8l-3 22H15l-3-22z" fill="#f8bbd0" stroke="#ad1457" stroke-width="2"/>' },
  { mon: 'hoa', so: 10, id: 'hoa-hop-chat-tu-nhien', ten: 'Lipid, carbohydrate, protein, polymer', moTaNgan: 'Chất béo, đường, tinh bột, protein, chất dẻo.', mau: '#33691e',
    bieuTuong: '<circle cx="10" cy="20" r="5" fill="#8bc34a"/><circle cx="20" cy="20" r="5" fill="#8bc34a"/><circle cx="30" cy="20" r="5" fill="#8bc34a"/><path d="M15 20h0M25 20h0" stroke="#33691e" stroke-width="3"/>' }
];
