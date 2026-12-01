/* =========================================================
   BỘ MÁY LUYỆN TẬP CÁ NHÂN HOÁ (dùng chung cho mọi chủ đề)
   1. Code chọn kỹ năng + mức độ dựa trên hồ sơ (KHÔNG để AI quyết định)
   2. Nhờ Gemini soạn câu theo "kế hoạch lô" 5 câu
   3. Kiểm chứng từng câu (lớp chung + lớp riêng của chủ đề), câu sai bị loại
   4. Không có AI -> dùng ngân hàng câu có sẵn / bộ sinh câu của chủ đề
   ========================================================= */
(function () {
  const T = PTN.tienIch, HS = PTN.hoSo, AI = PTN.ai;
  const LT = (PTN.luyenTap = {});
  const SO_CAU_MOI_BUOI = 10;

  /* =========================================================
     PHẦN 1: KIỂM CHỨNG CÂU HỎI
     ========================================================= */
  // Chuẩn hoá câu (AI hoặc ngân hàng) về đúng định dạng chung
  LT.chuanHoaCau = (c, m) => {
    if (!c || typeof c !== 'object') return c;
    const k = Object.assign({}, c);
    k.chuDe = m.id;
    k.mucDo = parseInt(k.mucDo, 10);
    k.dapAnDung = parseInt(k.dapAnDung, 10);
    if (Array.isArray(k.luaChon)) k.luaChon = k.luaChon.map((x) => String(x).trim());
    if (Array.isArray(k.maLoiTheoLuaChon)) k.maLoiTheoLuaChon = k.maLoiTheoLuaChon.map((x) => (x == null || x === '' || x === 'null' ? null : String(x).trim()));
    if (k.moPhong && typeof k.moPhong.thamSo === 'object') k.moPhong = { moTa: k.moPhong.moTa, thamSo: JSON.stringify(k.moPhong.thamSo) };
    if (k.moPhong && !k.moPhong.thamSo) k.moPhong = null;
    if (!k.kiemChung) k.kiemChung = { loai: 'khong', duLieu: '{}', giaTri: '' };
    if (typeof k.kiemChung.duLieu === 'object') k.kiemChung = Object.assign({}, k.kiemChung, { duLieu: JSON.stringify(k.kiemChung.duLieu) });
    return k;
  };

  // Kiểm chứng: trả về {hopLe, lyDo}. keHoach = {kyNang, mucDo} (tuỳ chọn)
  PTN.kiemTraCauHoi = (cauGoc, m, keHoach) => {
    const sai = (lyDo) => ({ hopLe: false, lyDo });
    if (!cauGoc || typeof cauGoc !== 'object') return sai('Không phải câu hỏi');
    const cau = LT.chuanHoaCau(cauGoc, m);
    for (const k of ['kyNang', 'noiDung', 'goiY', 'giaiThich']) if (typeof cau[k] !== 'string' || !cau[k].trim()) return sai('Thiếu trường ' + k);
    if (cau.noiDung.length > 400 || cau.noiDung.length < 8) return sai('Độ dài câu hỏi không hợp lý');
    if (!m.kyNang.some((x) => x.ma === cau.kyNang)) return sai('Kỹ năng không thuộc chủ đề: ' + cau.kyNang);
    if (![1, 2, 3].includes(cau.mucDo)) return sai('Mức độ phải là 1, 2 hoặc 3');
    if (!Array.isArray(cau.luaChon) || cau.luaChon.length !== 4) return sai('Phải có đúng 4 lựa chọn');
    if (cau.luaChon.some((x) => !x)) return sai('Có lựa chọn rỗng');
    if (new Set(cau.luaChon.map((x) => T.boKhoangTrang(x))).size !== 4) return sai('Có lựa chọn trùng nhau');
    if (!(cau.dapAnDung >= 0 && cau.dapAnDung <= 3)) return sai('dapAnDung phải từ 0 đến 3');
    if (!Array.isArray(cau.maLoiTheoLuaChon) || cau.maLoiTheoLuaChon.length !== 4) return sai('maLoiTheoLuaChon phải có 4 phần tử');
    const dsLoi = m.maLoi.map((l) => l.ma);
    for (let i = 0; i < 4; i++) {
      const l = cau.maLoiTheoLuaChon[i];
      if (i === cau.dapAnDung && l !== null) return sai('Đáp án đúng không được có mã lỗi');
      if (i !== cau.dapAnDung && !dsLoi.includes(l)) return sai('Đáp án sai thiếu mã lỗi hợp lệ: ' + l);
    }
    if (keHoach) {
      if (keHoach.kyNang !== cau.kyNang) return sai('Không đúng kỹ năng trong kế hoạch');
      if (Math.abs(keHoach.mucDo - cau.mucDo) > 1) return sai('Lệch mức độ quá nhiều so với kế hoạch');
    }
    if (cau.moPhong && T.docJSON(cau.moPhong.thamSo, undefined) === undefined) return sai('Tham số mô phỏng không đọc được');
    const kc = cau.kiemChung;
    if (!kc || !m.loaiKiemChung.includes(kc.loai)) return sai('Loại kiểm chứng không hợp lệ: ' + (kc && kc.loai));
    const duLieu = T.docJSON(kc.duLieu, undefined);
    if (duLieu === undefined || duLieu === null || typeof duLieu !== 'object') return sai('Dữ liệu kiểm chứng không đọc được');
    if (kc.loai !== 'khong') {
      let kq;
      try { kq = m.kiemChung(cau, duLieu); } catch (e) { kq = sai('Lỗi khi tính lại đáp án: ' + e.message); }
      if (!kq || !kq.hopLe) return sai((kq && kq.lyDo) || 'Không qua kiểm chứng');
    }
    return { hopLe: true, lyDo: '' };
  };

  /* =========================================================
     PHẦN 2: CHỌN KỸ NĂNG & LẬP KẾ HOẠCH (hàm thuần)
     ========================================================= */
  // Sắp kỹ năng chưa thành thạo theo điểm tăng dần (bằng điểm: kỹ năng lâu chưa luyện trước)
  LT.sapXepYeu = (hsCD, dsMa) => dsMa
    .map((ma) => ({ ma, tk: hsCD.kyNang[ma] }))
    .sort((a, b) => a.tk.diem - b.tk.diem || String(a.tk.lanCuoi || '').localeCompare(String(b.tk.lanCuoi || '')));

  // Chọn 1 kỹ năng: 70% kỹ năng yếu nhất, 30% ôn kỹ năng đã thành thạo. Không quá 3 lần liên tiếp.
  LT.chonKyNang = (hsCD, dsMa, ganDay = [], ngauNhien = Math.random) => {
    const tatCa = LT.sapXepYeu(hsCD, dsMa);
    const chua = tatCa.filter((x) => !HS.laThanhThao(x.tk));
    const da = tatCa.filter((x) => HS.laThanhThao(x.tk));
    let thuTu;
    if (!chua.length) thuTu = T.xaoTron(da);
    else if (ngauNhien() < 0.7) thuTu = chua.concat(da);
    else thuTu = (da.length ? [da[Math.floor(ngauNhien() * da.length)]] : []).concat(chua.slice(1), chua.slice(0, 1));
    const ba = ganDay.slice(-3);
    const bi = ba.length === 3 && ba.every((x) => x === ba[0]) ? ba[0] : null;
    const kq = thuTu.find((x) => x.ma !== bi) || thuTu[0];
    return kq.ma;
  };

  // Kế hoạch lô 5 câu: 3 câu kỹ năng yếu nhất, 1 câu yếu thứ hai, 1 câu ôn tập
  LT.lapKeHoachLo = (hsCD, dsMa, ganDay = []) => {
    const tatCa = LT.sapXepYeu(hsCD, dsMa);
    const chua = tatCa.filter((x) => !HS.laThanhThao(x.tk));
    const da = tatCa.filter((x) => HS.laThanhThao(x.tk));
    const nguon = chua.length ? chua : T.xaoTron(tatCa);
    let y1 = nguon[0], y2 = nguon[1] || nguon[0];
    // không để kỹ năng yếu nhất bị chọn quá 3 lần liên tiếp tính cả các câu vừa làm
    const ba = ganDay.slice(-3);
    if (ba.length === 3 && ba.every((x) => x === y1.ma) && nguon[1]) [y1, y2] = [nguon[1], nguon[0]];
    const on = da.length ? T.chon(da) : (nguon[2] || nguon[nguon.length - 1]);
    const muc = (x) => HS.chonMucDo(x.tk);
    return [
      { kyNang: y1.ma, mucDo: muc(y1), onTap: false },
      { kyNang: y2.ma, mucDo: muc(y2), onTap: false },
      { kyNang: y1.ma, mucDo: muc(y1), onTap: false },
      { kyNang: on.ma, mucDo: muc(on), onTap: HS.laThanhThao(on.tk) },
      { kyNang: y1.ma, mucDo: Math.min(3, muc(y1) + (y1.tk.chuoiDung >= 1 ? 1 : 0)), onTap: false }
    ];
  };

  /* =========================================================
     PHẦN 3: NGUỒN CÂU HỎI
     ========================================================= */
  // Câu dự phòng: ngân hàng -> bộ sinh câu của chủ đề -> lệch mức ±1 -> bất kỳ
  LT.layCauDuPhong = (m, kyNang, mucDo, daDungTrongBuoi = new Set()) => {
    const hopLe = (c) => c && PTN.kiemTraCauHoi(c, m).hopLe;
    const chuaHoi = (c) => !HS.daHoi(T.bam(c.noiDung)) && !daDungTrongBuoi.has(T.bam(c.noiDung));
    const nh = m.nganHang.map((c) => LT.chuanHoaCau(c, m));
    const thu = [
      () => T.xaoTron(nh.filter((c) => c.kyNang === kyNang && c.mucDo === mucDo && chuaHoi(c)))[0],
      () => { if (!m.taoCauHoi) return null; for (let i = 0; i < 6; i++) { const c = LT.chuanHoaCau(m.taoCauHoi(kyNang, mucDo), m); if (hopLe(c) && chuaHoi(c)) return c; } return null; },
      () => T.xaoTron(nh.filter((c) => c.kyNang === kyNang && Math.abs(c.mucDo - mucDo) === 1 && chuaHoi(c)))[0],
      () => { if (!m.taoCauHoi) return null; for (let i = 0; i < 4; i++) { const c = LT.chuanHoaCau(m.taoCauHoi(kyNang, mucDo), m); if (hopLe(c) && !daDungTrongBuoi.has(T.bam(c.noiDung))) return c; } return null; },
      () => T.xaoTron(nh.filter((c) => c.kyNang === kyNang && !daDungTrongBuoi.has(T.bam(c.noiDung))))[0],
      () => T.xaoTron(nh.filter((c) => !daDungTrongBuoi.has(T.bam(c.noiDung))))[0],
      () => T.chon(nh)
    ];
    for (const f of thu) { const c = f(); if (c) return Object.assign({}, c, { nguon: 'du_phong' }); }
    return null;
  };

  // Lời dặn hệ thống gửi Gemini
  LT.HE_THONG_CHUNG = `Bạn là giáo viên Khoa học tự nhiên THCS ở Việt Nam, soạn câu hỏi cho học sinh lớp 9 theo chương trình Khoa học tự nhiên 9 (GDPT 2018).
Chỉ dùng kiến thức trong PHẠM VI CHỦ ĐỀ bên dưới, không vượt chương trình lớp 9. Thuật ngữ đúng sách giáo khoa.
YÊU CẦU CHẤT LƯỢNG:
- Câu hỏi tiếng Việt rõ ràng, tối đa 60 từ, đúng kiến thức, chỉ có DUY NHẤT một đáp án đúng.
- 4 lựa chọn độ dài tương đương; đáp án sai là nhầm lẫn học sinh hay mắc thật sự; vị trí đáp án đúng thay đổi.
- Mỗi đáp án sai gắn đúng 1 mã lỗi trong danh sách mã lỗi của chủ đề; đáp án đúng có mã lỗi null.
- Mức 1 Nhận biết: nhớ, nhận ra. Mức 2 Thông hiểu: giải thích, suy luận một bước. Mức 3 Vận dụng: tình huống thực tế, nhiều bước, có số liệu.
- goiY không lộ đáp án. giaiThich tối đa 50 từ.
- Văn phong thân thiện, khích lệ.
- Điền kiemChung đúng QUY ƯỚC KIỂM CHỨNG của chủ đề; câu không tính được thì loai="khong", duLieu="{}", giaTri="".
- moPhong: nếu câu liên quan tới một trạng thái mô phỏng thì điền theo hướng dẫn trong phạm vi chủ đề, không thì để null.
- Chỉ trả về JSON đúng schema.`;

  LT.heThong = (m) => `${LT.HE_THONG_CHUNG}
PHÂN MÔN: ${PTN.MON[m.thongTin.mon].ten}.
PHẠM VI CHỦ ĐỀ "${m.thongTin.ten}": ${m.phamViKienThuc}
DANH SÁCH KỸ NĂNG: ${m.kyNang.map((k) => k.ma + ' (' + k.ten + ': ' + k.moTa + ')').join('; ')}
DANH SÁCH MÃ LỖI: ${m.maLoi.map((l) => l.ma + ' (' + l.ten + ')').join('; ')}
QUY ƯỚC KIỂM CHỨNG: ${m.quyUocKiemChung}`;

  LT.schemaCauHoi = (m) => ({
    type: 'OBJECT',
    properties: {
      cauHoi: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            kyNang: { type: 'STRING', enum: m.kyNang.map((k) => k.ma) },
            mucDo: { type: 'INTEGER' },
            noiDung: { type: 'STRING' },
            luaChon: { type: 'ARRAY', items: { type: 'STRING' } },
            dapAnDung: { type: 'INTEGER' },
            maLoiTheoLuaChon: { type: 'ARRAY', items: { type: 'STRING', nullable: true } },
            goiY: { type: 'STRING' },
            giaiThich: { type: 'STRING' },
            moPhong: { type: 'OBJECT', nullable: true, properties: { moTa: { type: 'STRING' }, thamSo: { type: 'STRING' } } },
            kiemChung: { type: 'OBJECT', properties: { loai: { type: 'STRING', enum: m.loaiKiemChung }, duLieu: { type: 'STRING' }, giaTri: { type: 'STRING' } }, required: ['loai', 'duLieu', 'giaTri'] }
          },
          required: ['kyNang', 'mucDo', 'noiDung', 'luaChon', 'dapAnDung', 'maLoiTheoLuaChon', 'goiY', 'giaiThich', 'kiemChung']
        }
      }
    },
    required: ['cauHoi']
  });

  LT.taoYeuCauLo = (m, keHoach, hsCD) => {
    const loi = Object.entries(hsCD.loiSai).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const ganDay = HS.du.lichSu.filter((x) => x.chuDe === m.id).slice(-10).map((x) => '- ' + x.tomTat);
    return `Soạn ${keHoach.length} câu trắc nghiệm theo đúng thứ tự kế hoạch:
${keHoach.map((k, i) => `${i + 1}. kyNang=${k.kyNang}, mucDo=${k.mucDo}${k.onTap ? ' (ôn tập)' : ''}`).join('\n')}
${loi.length ? 'Học sinh hay mắc: ' + loi.map(([ma, n]) => `${ma} – ${PTN.timLoi(m, ma).ten} (${n} lần)`).join('; ') + '. Hãy cố ý đưa các lỗi này vào đáp án nhiễu để kiểm tra em đã hiểu chưa.' : 'Học sinh chưa có lỗi lặp lại.'}
${ganDay.length ? 'Tránh lặp các câu đã hỏi gần đây:\n' + ganDay.join('\n') : ''}
Đa dạng hình thức: hỏi trực tiếp, tình huống thí nghiệm, đọc kết quả, chọn phát biểu đúng.`;
  };

  // Xin 1 lô câu từ AI, kiểm chứng, ghép vào đúng vị trí kế hoạch. Chỗ trống -> câu dự phòng.
  LT.xinLo = async (m, keHoach, daDung) => {
    const hsCD = HS.chuDe(m.id);
    const tk = HS.du.thongKeAI;
    const ketQua = new Array(keHoach.length).fill(null);
    if (AI.sanSang()) {
      try {
        const tl = await AI.goi({ heThong: LT.heThong(m), yeuCau: LT.taoYeuCauLo(m, keHoach, hsCD), schema: LT.schemaCauHoi(m), nhietDo: 0.8 });
        const ds = Array.isArray(tl && tl.cauHoi) ? tl.cauHoi : [];
        tk.soCauTao += ds.length;
        ds.forEach((cGoc) => {
          const c = LT.chuanHoaCau(cGoc, m);
          const viTri = keHoach.findIndex((k, i) => !ketQua[i] && k.kyNang === c.kyNang && Math.abs(k.mucDo - c.mucDo) <= 1);
          const kq = viTri < 0 ? { hopLe: false, lyDo: 'Không khớp kế hoạch' } : PTN.kiemTraCauHoi(c, m, keHoach[viTri]);
          const trung = HS.daHoi(T.bam(c.noiDung)) || daDung.has(T.bam(c.noiDung));
          if (kq.hopLe && !trung) ketQua[viTri] = Object.assign(c, { nguon: 'ai' });
          else { tk.soCauBiLoai++; console.warn('[Kiểm chứng] Loại câu AI:', trung ? 'Trùng câu đã hỏi' : kq.lyDo, c); }
        });
      } catch (e) {
        console.warn('[Luyện tập] Không lấy được câu từ AI:', e.thongDiep || e.message);
        if (e.thongDiep) T.thongBao(e.thongDiep + ' Chuyển sang câu hỏi có sẵn.');
      }
    }
    keHoach.forEach((k, i) => {
      if (!ketQua[i]) { ketQua[i] = LT.layCauDuPhong(m, k.kyNang, k.mucDo, daDung); tk.soLanDungDuPhong++; }
      if (ketQua[i]) daDung.add(T.bam(ketQua[i].noiDung));
    });
    HS.luu();
    return ketQua.filter(Boolean);
  };

  /* =========================================================
     PHẦN 4: BUỔI LUYỆN TẬP (giao diện)
     ========================================================= */
  let buoi = null; // trạng thái buổi đang làm (giữ khi chuyển sang tab Học xem mô phỏng)
  LT.buoiHienTai = () => buoi;

  LT.ve = (khung, m) => {
    LT._khung = khung; LT._m = m;
    if (buoi && buoi.m === m && !buoi.daXong) return veCau();
    if (buoi && buoi.m === m && buoi.daXong && buoi.manHinhCuoi) { khung.innerHTML = buoi.manHinhCuoi; ganNutCuoi(); return; }
    veManHinhDau();
  };

  function veManHinhDau() {
    const m = LT._m, khung = LT._khung, hsCD = HS.chuDe(m.id);
    const tt = AI.trangThai();
    const ghiChuAI = { san_sang: 'Câu hỏi sẽ do AI soạn riêng cho em và được kiểm chứng trước khi hiện ra.', chua_cai: 'AI chưa được cài đặt – em sẽ luyện bằng câu hỏi có sẵn. (Vào Cài đặt để nhập API key.)', tam_nghi: 'AI đang tạm nghỉ – em sẽ luyện bằng câu hỏi có sẵn.', tat: 'Đang dùng câu hỏi có sẵn (đã tắt AI trong Cài đặt).' }[tt];
    let html;
    if (!hsCD.daKiemTraDauVao) {
      html = `<div class="the"><h2>Kiểm tra đầu vào</h2>
        <p>Trước khi luyện tập, em làm ${m.kyNang.length} câu ngắn (mỗi kỹ năng 1 câu) để chương trình biết em đang mạnh, yếu ở đâu. Không tính điểm thi đua, cứ làm thoải mái nhé!</p>
        <button class="nut" id="lt-dau-vao">Bắt đầu kiểm tra đầu vào</button></div>`;
    } else {
      const yeu = LT.sapXepYeu(hsCD, m.kyNang.map((k) => k.ma)).slice(0, 2).map((x) => PTN.tenKyNang(m, x.ma));
      html = `<div class="the"><h2>Luyện tập cá nhân hoá</h2>
        <p>Mỗi buổi gồm ${SO_CAU_MOI_BUOI} câu. Chương trình ưu tiên kỹ năng em còn yếu: <b>${yeu.map(T.esc).join('</b>, <b>')}</b>, và thỉnh thoảng cho em ôn lại kỹ năng đã vững.</p>
        <p class="goi-y"><span class="cham ${tt}"></span>${ghiChuAI}</p>
        <div class="luoi-ky-nang">${m.kyNang.map((k) => { const tk = hsCD.kyNang[k.ma]; return `<div class="o-ky-nang" title="${T.esc(k.moTa)}"><div class="nhan-thanh"><span>${T.esc(k.ten)}</span><span>${tk.diem}</span></div><div class="nen-thanh"><div class="muc" style="width:${tk.diem}%;background:${HS.mauMuc(tk.diem)}"></div></div><small>${HS.nhanMuc(tk.diem, tk)}</small></div>`; }).join('')}</div>
        <div class="hang-nut"><button class="nut" id="lt-bat-dau">Bắt đầu buổi luyện tập</button><a class="nut phu" href="#/tien-bo/${m.id}">Xem tiến bộ chi tiết</a></div></div>`;
    }
    khung.innerHTML = html + '<div id="lt-thu-thach"></div>';
    const b1 = khung.querySelector('#lt-dau-vao'); if (b1) b1.onclick = () => batDau(true);
    const b2 = khung.querySelector('#lt-bat-dau'); if (b2) b2.onclick = () => batDau(false);
    if (m.thuThachThem) {
      const tt2 = khung.querySelector('#lt-thu-thach');
      if (!m._khungThuThach) {
        m._khungThuThach = document.createElement('div');
        try { m.thuThachThem(m._khungThuThach, PTN.taoApi(m)); } catch (e) { console.error(e); m._khungThuThach.innerHTML = '<div class="the">Thử thách đang bảo trì.</div>'; }
      }
      tt2.innerHTML = '<h2 class="tieu-de-muc">Thử thách thêm</h2>'; tt2.appendChild(m._khungThuThach);
    }
  }

  async function batDau(laDauVao) {
    const m = LT._m, hsCD = HS.chuDe(m.id);
    buoi = { m, laDauVao, hangDoi: [], cauSo: 0, soDung: 0, tong: laDauVao ? m.kyNang.length : SO_CAU_MOI_BUOI, ganDay: [], daDung: new Set(), loiTrongBuoi: {}, diemTruoc: {}, cau: null, daXong: false, dangNap: null, daDungTT: new Set() };
    m.kyNang.forEach((k) => (buoi.diemTruoc[k.ma] = hsCD.kyNang[k.ma].diem));
    if (laDauVao) {
      m.kyNang.forEach((k) => { const c = LT.layCauDuPhong(m, k.ma, 2, buoi.daDung); if (c) { buoi.daDung.add(T.bam(c.noiDung)); buoi.hangDoi.push(c); } });
      buoi.tong = buoi.hangDoi.length;
    }
    await sangCauMoi();
  }

  function napThem() {
    if (buoi.dangNap) return buoi.dangNap;
    const b = buoi, m = b.m;
    const keHoach = LT.lapKeHoachLo(HS.chuDe(m.id), m.kyNang.map((k) => k.ma), b.ganDay);
    b.dangNap = LT.xinLo(m, keHoach, b.daDung).then((ds) => { b.hangDoi.push(...ds); b.dangNap = null; }).catch((e) => { console.error(e); b.dangNap = null; });
    return b.dangNap;
  }

  async function sangCauMoi() {
    const b = buoi;
    if (b.cauSo >= b.tong) return ketThuc();
    // Câu thứ 4 và thứ 8 của buổi là "thử thách trong mô phỏng" (nếu chủ đề có)
    if (!b.laDauVao && (b.cauSo === 3 || b.cauSo === 7)) {
      const tt = PTN.thuThach.chonChoBuoi(b.m, b.daDungTT);
      if (tt) { b.cauSo++; b.daDungTT.add(tt.ma); b.cau = { laThuThach: true, tt, daChon: null, kq: null }; return veCau(); }
    }
    if (!b.hangDoi.length) {
      LT._khung.innerHTML = `<div class="the trung-tam"><div class="xoay"></div><p>${AI.sanSang() ? 'AI đang soạn câu hỏi riêng cho em…' : 'Đang chuẩn bị câu hỏi…'}</p></div>`;
      await napThem();
      if (b !== buoi) return;
      if (!b.hangDoi.length) { LT._khung.innerHTML = '<div class="the">Không lấy được câu hỏi. Hãy thử lại.</div>'; return; }
    }
    const goc = b.hangDoi.shift();
    b.cauSo++;
    b.cau = { goc, thuTu: T.xaoTron([0, 1, 2, 3]), daChon: null, dungGoiY: false, giaiThichAI: null, dangGiaiThich: false };
    HS.ghiDaHoi(T.bam(goc.noiDung)); b.daDung.add(T.bam(goc.noiDung));
    if (!b.laDauVao && b.hangDoi.length <= 2 && b.cauSo + b.hangDoi.length < b.tong) napThem(); // tải trước
    veCau();
  }

  function veCau() {
    if (buoi.cau && buoi.cau.laThuThach) return veThuThach();
    const b = buoi, m = b.m, c = b.cau, g = c.goc, khung = LT._khung;
    const daTL = c.daChon !== null;
    const dung = daTL && c.daChon === g.dapAnDung;
    const nhanNguon = g.nguon === 'ai' ? '<span class="chip ai">Câu do AI tạo · đã kiểm chứng</span>' : '<span class="chip">Câu có sẵn</span>';
    let phanHoi = '';
    if (daTL) {
      phanHoi = `<div class="phan-hoi ${dung ? 'dung' : 'sai'}" role="status"><b>${dung ? '✓ Chính xác!' : '✗ Chưa đúng.'}</b> ${T.esc(g.giaiThich)}</div>`;
      if (!dung) {
        const loi = PTN.timLoi(m, g.maLoiTheoLuaChon[c.daChon]);
        phanHoi += `<div class="the-ai" id="lt-ai-giai">${c.giaiThichAI ? `<b>Thầy/cô AI giải thích riêng cho em:</b><p>${T.esc(c.giaiThichAI.loiGiai)}</p>${c.giaiThichAI.meoNho ? `<p class="meo">Mẹo nhớ: ${T.esc(c.giaiThichAI.meoNho)}</p>` : ''}`
          : c.dangGiaiThich ? '<span class="xoay nho"></span> AI đang viết lời giải thích riêng cho em…'
          : `<b>Có thể em đã nhầm: ${T.esc(loi.ten)}.</b> ${T.esc(loi.giaiThich)}`}</div>`;
      }
      if (g.moPhong) phanHoi += `<button class="link" id="lt-xem-mp">▶ Xem lại mô phỏng: ${T.esc(g.moPhong.moTa || '')}</button>`;
    }
    khung.innerHTML = `<div class="the cau-hoi">
      <div class="dau-cau"><b>${b.laDauVao ? 'Kiểm tra đầu vào – ' : ''}Câu ${b.cauSo}/${b.tong}</b>
        <div class="tien-do"><div style="width:${((b.cauSo - (daTL ? 0 : 1)) / b.tong) * 100}%"></div></div></div>
      <div class="hang-chip"><span class="chip">${T.esc(PTN.tenKyNang(m, g.kyNang))}</span><span class="chip muc${g.mucDo}">${HS.TEN_MUC[g.mucDo]}</span>${nhanNguon}</div>
      <p class="noi-dung-cau">${T.esc(g.noiDung)}</p>
      <div class="lua-chon">${c.thuTu.map((goc, i) => {
        let lop = '';
        if (daTL && goc === g.dapAnDung) lop = 'dung';
        else if (daTL && goc === c.daChon) lop = 'sai';
        return `<button data-goc="${goc}" class="${lop}" ${daTL ? 'disabled' : ''}><span class="kt">${'ABCD'[i]}</span> ${T.esc(g.luaChon[goc])}${lop === 'dung' ? ' ✓' : lop === 'sai' ? ' ✗' : ''}</button>`;
      }).join('')}</div>
      ${!daTL ? `<div class="hang-nut"><button class="nut phu nho" id="lt-goi-y" ${c.dungGoiY ? 'disabled' : ''}>💡 Gợi ý</button></div>${c.dungGoiY ? `<div class="goi-y-cau">${T.esc(g.goiY)}</div>` : ''}` : ''}
      ${phanHoi}
      ${daTL ? `<div class="hang-nut"><button class="nut" id="lt-tiep">${b.cauSo >= b.tong ? 'Xem kết quả' : 'Câu tiếp theo →'}</button></div>` : ''}
      <div class="hang-nut nho"><button class="link" id="lt-dung">Dừng buổi luyện tập</button></div>
    </div>`;
    khung.querySelectorAll('.lua-chon button').forEach((nut) => (nut.onclick = () => traLoi(+nut.dataset.goc)));
    const gy = khung.querySelector('#lt-goi-y'); if (gy) gy.onclick = () => { c.dungGoiY = true; veCau(); };
    const tiep = khung.querySelector('#lt-tiep'); if (tiep) { tiep.onclick = sangCauMoi; tiep.focus(); }
    const mp = khung.querySelector('#lt-xem-mp'); if (mp) mp.onclick = () => PTN.xemMoPhong(m, g.moPhong.thamSo);
    khung.querySelector('#lt-dung').onclick = async () => {
      const v = await T.hopThoai({ tieuDe: 'Dừng buổi luyện tập?', noiDung: '<p>Các câu em đã làm vẫn được lưu vào hồ sơ.</p>', nut: [{ chu: 'Làm tiếp', giaTri: false }, { chu: 'Dừng', giaTri: true, chinh: true }] });
      if (v) { buoi = null; veManHinhDau(); }
    };
  }

  // Giao diện câu "thử thách trong mô phỏng" trong buổi luyện tập
  function veThuThach() {
    const b = buoi, m = b.m, c = b.cau, tt = c.tt, khung = LT._khung;
    const xong = c.kq !== null;
    khung.innerHTML = `<div class="the cau-hoi">
      <div class="dau-cau"><b>Câu ${b.cauSo}/${b.tong}</b><div class="tien-do"><div style="width:${((b.cauSo - (xong ? 0 : 1)) / b.tong) * 100}%"></div></div></div>
      <div class="hang-chip"><span class="chip">${T.esc(PTN.tenKyNang(m, tt.kyNang))}</span><span class="chip muc${tt.mucDo}">${HS.TEN_MUC[tt.mucDo]}</span><span class="chip vang">🧪 Thử thách trong mô phỏng</span></div>
      <p class="noi-dung-cau">${T.esc(tt.de)}</p>
      <p class="goi-y">Câu này không có đáp án để chọn: em mở mô phỏng, tự thao tác để đạt mục tiêu rồi bấm "Kiểm tra".</p>
      ${xong ? `<div class="phan-hoi ${c.kq.dung ? 'dung' : 'sai'}"><b>${c.kq.dung ? '✓ Hoàn thành' + (c.kq.soLan > 1 ? ` sau ${c.kq.soLan} lần thử` : ' ngay lần đầu') + '!' : '✗ Chưa hoàn thành.'}</b> ${T.esc(tt.giaiThich || '')}</div>
        <div class="hang-nut"><button class="nut" id="lt-tiep">${b.cauSo >= b.tong ? 'Xem kết quả' : 'Câu tiếp theo →'}</button></div>`
      : '<div class="hang-nut"><button class="nut" id="lt-mo-tt">▶ Mở mô phỏng để làm thử thách</button></div>'}
      <div class="hang-nut nho"><button class="link" id="lt-dung">Dừng buổi luyện tập</button></div></div>`;
    const mo = khung.querySelector('#lt-mo-tt');
    if (mo) mo.onclick = () => PTN.thuThach.bat(m, tt, (kq) => {
      c.kq = kq; c.daChon = kq.dung;
      if (kq.dung) b.soDung++;
      b.ganDay.push(tt.kyNang);
      location.hash = '#/chu-de/' + m.id + '/luyen-tap';
    });
    const tiep = khung.querySelector('#lt-tiep'); if (tiep) { tiep.onclick = sangCauMoi; tiep.focus(); }
    khung.querySelector('#lt-dung').onclick = async () => {
      const v = await T.hopThoai({ tieuDe: 'Dừng buổi luyện tập?', noiDung: '<p>Các câu em đã làm vẫn được lưu vào hồ sơ.</p>', nut: [{ chu: 'Làm tiếp', giaTri: false }, { chu: 'Dừng', giaTri: true, chinh: true }] });
      if (v) { buoi = null; veManHinhDau(); }
    };
  }

  function traLoi(goc) {
    const b = buoi, m = b.m, c = b.cau, g = c.goc;
    if (c.daChon !== null) return;
    c.daChon = goc;
    const dung = goc === g.dapAnDung;
    const maLoi = dung ? null : g.maLoiTheoLuaChon[goc];
    if (dung) b.soDung++; else if (maLoi) b.loiTrongBuoi[maLoi] = (b.loiTrongBuoi[maLoi] || 0) + 1;
    b.ganDay.push(g.kyNang);
    if (b.laDauVao) {
      const hsCD = HS.chuDe(m.id), tk = hsCD.kyNang[g.kyNang];
      tk.diem = dung ? 50 : 25; tk.soCau++; if (dung) tk.soDung++; tk.lanCuoi = T.bayGio();
      if (maLoi) hsCD.loiSai[maLoi] = (hsCD.loiSai[maLoi] || 0) + 1;
      HS.du.lichSu.push({ thoiGian: T.bayGio(), chuDe: m.id, kyNang: g.kyNang, mucDo: g.mucDo, dung, loiSai: maLoi, nguon: 'dau_vao', dungGoiY: c.dungGoiY, tomTat: g.noiDung.slice(0, 80) });
      HS.luu();
    } else {
      HS.ghiKetQua(m.id, g, { dung, maLoi, dungGoiY: c.dungGoiY, nguon: g.nguon });
    }
    if (!dung && AI.sanSang()) {
      c.dangGiaiThich = true;
      goiGiaiThich(m, g, goc).then((kq) => { c.giaiThichAI = kq; }).catch(() => {}).then(() => { c.dangGiaiThich = false; if (buoi === b && b.cau === c && LT._khung && LT._khung.isConnected) veCau(); });
    }
    veCau();
  }

  function goiGiaiThich(m, g, chon) {
    const ma = g.maLoiTheoLuaChon[chon], loi = PTN.timLoi(m, ma);
    const soLan = HS.chuDe(m.id).loiSai[ma] || 1;
    return AI.goi({
      heThong: `Bạn là giáo viên ${PTN.MON[m.thongTin.mon].ten} lớp 9 ở Việt Nam, giải thích nhẹ nhàng, chính xác, theo chương trình KHTN 9. Phạm vi: ${m.phamViKienThuc}`,
      yeuCau: `Câu hỏi: ${g.noiDung}
Các lựa chọn: ${g.luaChon.map((x, i) => 'ABCD'[i] + '. ' + x).join(' | ')}
Em chọn: ${g.luaChon[chon]}
Đáp án đúng: ${g.luaChon[g.dapAnDung]}
Lỗi có thể em mắc: ${loi.ten} (${loi.giaiThich}) – em đã mắc lỗi này ${soLan} lần.
Viết lời giải thích tối đa 80 từ cho học sinh lớp 9: (1) nhẹ nhàng chỉ ra chỗ hiểu nhầm, (2) giải thích đúng từng bước, (3) một mẹo ghi nhớ ngắn. ${soLan >= 2 ? 'Vì em mắc lỗi này nhiều lần, hãy dùng một ví dụ khác với câu hỏi.' : ''} Xưng "em".`,
      schema: { type: 'OBJECT', properties: { loiGiai: { type: 'STRING' }, meoNho: { type: 'STRING' } }, required: ['loiGiai', 'meoNho'] },
      nhietDo: 0.5
    });
  }

  /* ---------- Kết thúc buổi ---------- */
  async function ketThuc() {
    const b = buoi, m = b.m, hsCD = HS.chuDe(m.id);
    b.daXong = true;
    if (b.laDauVao) { hsCD.daKiemTraDauVao = true; HS.kiemTraHuyHieu(); HS.luu(); }
    else HS.ghiBuoi(m.id, b.tong, b.soDung);
    const doi = m.kyNang.map((k) => ({ ma: k.ma, ten: k.ten, truoc: b.diemTruoc[k.ma], sau: hsCD.kyNang[k.ma].diem })).filter((x) => x.truoc !== x.sau);
    const loi = Object.entries(b.loiTrongBuoi).sort((a, c) => c[1] - a[1]);
    let tieuDe, moTa;
    if (b.laDauVao) {
      const manh = m.kyNang.filter((k) => hsCD.kyNang[k.ma].diem >= 50).map((k) => k.ten);
      const yeu = m.kyNang.filter((k) => hsCD.kyNang[k.ma].diem < 50).map((k) => k.ten);
      tieuDe = 'Kết quả kiểm tra đầu vào';
      moTa = `<p>Em đúng <b>${b.soDung}/${b.tong}</b> câu.</p><div class="hai-cot-deu"><div class="o-manh"><b>Điểm mạnh</b><ul>${manh.map((x) => '<li>' + T.esc(x) + '</li>').join('') || '<li>Chưa có – không sao, mình cùng luyện nhé!</li>'}</ul></div><div class="o-yeu"><b>Cần luyện thêm</b><ul>${yeu.map((x) => '<li>' + T.esc(x) + '</li>').join('') || '<li>Không có – em giỏi quá!</li>'}</ul></div></div>`;
    } else {
      tieuDe = 'Tổng kết buổi luyện tập';
      moTa = `<p class="diem-lon">${b.soDung}/${b.tong} <small>câu đúng</small></p>
        <h3>Kỹ năng thay đổi</h3><ul class="ds-doi">${doi.map((x) => `<li>${T.esc(x.ten)}: ${x.truoc} → <b>${x.sau}</b> <span class="${x.sau > x.truoc ? 'tang' : 'giam'}">${x.sau > x.truoc ? '↑ +' : '↓ '}${x.sau - x.truoc}</span></li>`).join('') || '<li>Không đổi</li>'}</ul>
        ${loi.length ? `<h3>Lỗi em mắc trong buổi</h3><ul>${loi.map(([ma, n]) => `<li>${T.esc(PTN.timLoi(m, ma).ten)} (${n} lần)</li>`).join('')}</ul>` : '<p>Không mắc lỗi nào. Tuyệt vời!</p>'}
        <div class="the-ai" id="lt-nhan-xet"><span class="xoay nho"></span> Đang viết nhận xét…</div>`;
    }
    b.manHinhCuoi = `<div class="the"><h2>${tieuDe}</h2>${moTa}<div class="hang-nut"><button class="nut" id="lt-luyen-tiep">${b.laDauVao ? 'Bắt đầu luyện tập' : 'Luyện tiếp'}</button><a class="nut phu" href="#/tien-bo/${m.id}">Xem tiến bộ</a></div></div>`;
    LT._khung.innerHTML = b.manHinhCuoi; ganNutCuoi();
    if (!b.laDauVao) {
      const nx = await nhanXetCuoiBuoi(m, b, doi, loi);
      const html = `<b>${nx.nguon === "ai" ? "Nhận xét của thầy/cô AI" : "Nhận xét"}:</b><p>${T.esc(nx.nhanXet)}</p>${nx.moPhong ? `<button class="link" id="lt-mp-goi-y">▶ Xem mô phỏng gợi ý: ${T.esc(nx.moPhong.moTa)}</button>` : ''}`;
      b.manHinhCuoi = b.manHinhCuoi.replace('<span class="xoay nho"></span> Đang viết nhận xét…', html);
      if (buoi === b && LT._khung.isConnected && LT._m === m) { LT._khung.innerHTML = b.manHinhCuoi; ganNutCuoi(); }
      b._mpGoiY = nx.moPhong;
    }
  }

  function ganNutCuoi() {
    const b = buoi;
    const n = LT._khung.querySelector('#lt-luyen-tiep'); if (n) n.onclick = () => { buoi = null; batDau(false); };
    const mp = LT._khung.querySelector('#lt-mp-goi-y'); if (mp && b && b._mpGoiY) mp.onclick = () => PTN.xemMoPhong(b.m, b._mpGoiY.thamSo);
  }

  async function nhanXetCuoiBuoi(m, b, doi, loi) {
    const hsCD = HS.chuDe(m.id);
    const yeuNhat = LT.sapXepYeu(hsCD, m.kyNang.map((k) => k.ma))[0];
    // Nhận xét theo quy tắc (khi không có AI)
    const tangNhat = doi.slice().sort((a, c) => (c.sau - c.truoc) - (a.sau - a.truoc))[0];
    const loiNhieu = loi[0] ? PTN.timLoi(m, loi[0][0]) : null;
    const quyTac = {
      nguon: 'quy_tac',
      nhanXet: `Em đúng ${b.soDung}/${b.tong} câu. ${tangNhat && tangNhat.sau > tangNhat.truoc ? `Kỹ năng "${tangNhat.ten}" tiến bộ rõ nhất (+${tangNhat.sau - tangNhat.truoc}). ` : ''}${loiNhieu ? `Em hay mắc lỗi "${loiNhieu.ten}": ${loiNhieu.giaiThich} ` : ''}Buổi sau em nên luyện thêm "${PTN.tenKyNang(m, yeuNhat.ma)}".`,
      moPhong: loiNhieu && loiNhieu.moPhongGoiY ? { moTa: loiNhieu.moPhongGoiY.moTa, thamSo: JSON.stringify(loiNhieu.moPhongGoiY.thamSo) } : null
    };
    if (!AI.sanSang()) return quyTac;
    try {
      const hoatDong = HS.du.lichSuHoc.filter((x) => x.chuDe === m.id).slice(-8).map((x) => x.hanhDong + ': ' + x.chiTiet).join('; ');
      const tl = await AI.goi({
        heThong: `Bạn là giáo viên ${PTN.MON[m.thongTin.mon].ten} lớp 9 ở Việt Nam, nhận xét ngắn gọn, khích lệ. Phạm vi: ${m.phamViKienThuc}`,
        yeuCau: `Chủ đề: ${m.thongTin.ten}. Kết quả buổi: đúng ${b.soDung}/${b.tong}.
Điểm kỹ năng (trước → sau): ${m.kyNang.map((k) => `${k.ten}: ${b.diemTruoc[k.ma]} → ${hsCD.kyNang[k.ma].diem}`).join('; ')}.
Lỗi trong buổi: ${loi.map(([ma, n]) => PTN.timLoi(m, ma).ten + ' (' + n + ')').join('; ') || 'không có'}.
Hoạt động ở phần Học: ${hoatDong || 'chưa có'}.
Các mô phỏng có thể gợi ý (moTa | thamSo): ${m.maLoi.filter((l) => l.moPhongGoiY).map((l) => l.moPhongGoiY.moTa + ' | ' + JSON.stringify(l.moPhongGoiY.thamSo)).join(' ; ')}
Viết nhận xét tối đa 100 từ, xưng "em": 1 điều em làm tốt, 1–2 điều cần cải thiện, gợi ý mô phỏng nên xem lại và kỹ năng nên luyện buổi sau. Giọng khích lệ. moPhongNenXem chọn từ danh sách trên (thamSo giữ nguyên chuỗi JSON) hoặc null.`,
        schema: { type: 'OBJECT', properties: { nhanXet: { type: 'STRING' }, moPhongNenXem: { type: 'OBJECT', nullable: true, properties: { moTa: { type: 'STRING' }, thamSo: { type: 'STRING' } } }, kyNangBuoiSau: { type: 'STRING' } }, required: ['nhanXet'] },
        nhietDo: 0.6
      });
      if (!tl || !tl.nhanXet) return quyTac;
      const mp = tl.moPhongNenXem && tl.moPhongNenXem.thamSo && T.docJSON(tl.moPhongNenXem.thamSo, null) ? tl.moPhongNenXem : quyTac.moPhong;
      return { nguon: 'ai', nhanXet: tl.nhanXet, moPhong: mp };
    } catch (e) { return quyTac; }
  }
})();
