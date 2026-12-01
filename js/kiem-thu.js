/* =========================================================
   KIỂM THỬ TỰ ĐỘNG
   Gọi PTN.chayKiemThu() trong Console, hoặc mở trang với ?kiemthu=1,
   hoặc bấm nút trong Cài đặt.
   ========================================================= */
(function () {
  const T = PTN.tienIch, HS = PTN.hoSo, LT = PTN.luyenTap;

  PTN.chayKiemThu = (hienHopThoai) => {
    const kq = [];
    const thu = (nhom, ten, ham) => { let dat = false, ghiChu = ''; try { const r = ham(); dat = r === true || (r && r.dat); ghiChu = (r && r.ghiChu) || ''; } catch (e) { ghiChu = 'Lỗi: ' + e.message; } kq.push({ nhom, ten, dat, ghiChu }); };

    /* ---------- Khung ---------- */
    thu('Khung', 'capNhatDiem: đúng mức 1/2/3 cộng 8/12/16', () => [1, 2, 3].every((m, i) => { const tk = HS.taoKyNangMoi(); return HS.capNhatDiem(tk, { dung: true, mucDo: m }) === [8, 12, 16][i]; }));
    thu('Khung', 'capNhatDiem: sai mức 1/2/3 trừ 10/8/6', () => [1, 2, 3].every((m, i) => { const tk = HS.taoKyNangMoi(); return HS.capNhatDiem(tk, { dung: false, mucDo: m }) === [-10, -8, -6][i]; }));
    thu('Khung', 'capNhatDiem: dùng gợi ý thì chia đôi (làm tròn lên)', () => { const tk = HS.taoKyNangMoi(); return HS.capNhatDiem(tk, { dung: true, mucDo: 1, dungGoiY: true }) === 4; });
    thu('Khung', 'capNhatDiem: kẹp trong 0–100', () => { const a = Object.assign(HS.taoKyNangMoi(), { diem: 95 }); HS.capNhatDiem(a, { dung: true, mucDo: 3 }); const b = Object.assign(HS.taoKyNangMoi(), { diem: 3 }); HS.capNhatDiem(b, { dung: false, mucDo: 1 }); return a.diem === 100 && b.diem === 0; });
    thu('Khung', 'chonMucDo: ngưỡng 40/70', () => HS.chonMucDo({ diem: 39, chuoiDung: 0, chuoiSai: 0 }) === 1 && HS.chonMucDo({ diem: 40, chuoiDung: 0, chuoiSai: 0 }) === 2 && HS.chonMucDo({ diem: 70, chuoiDung: 0, chuoiSai: 0 }) === 2 && HS.chonMucDo({ diem: 71, chuoiDung: 0, chuoiSai: 0 }) === 3);
    thu('Khung', 'chonMucDo: sai 2 câu liền hạ mức, đúng 3 câu liền nâng mức', () => HS.chonMucDo({ diem: 60, chuoiDung: 0, chuoiSai: 2 }) === 1 && HS.chonMucDo({ diem: 60, chuoiDung: 3, chuoiSai: 0 }) === 3 && HS.chonMucDo({ diem: 10, chuoiDung: 0, chuoiSai: 5 }) === 1);
    thu('Khung', 'chonKyNang: không chọn 1 kỹ năng quá 3 lần liên tiếp (1000 lần)', () => {
      const ds = ['a', 'b', 'c'], hs = { kyNang: { a: { diem: 10, soCau: 0 }, b: { diem: 50, soCau: 0 }, c: { diem: 90, soCau: 9 } } };
      const gan = []; let maxLien = 0, lien = 0;
      for (let i = 0; i < 1000; i++) { const k = LT.chonKyNang(hs, ds, gan); lien = gan.length && gan[gan.length - 1] === k ? lien + 1 : 1; maxLien = Math.max(maxLien, lien); gan.push(k); }
      return { dat: maxLien <= 3, ghiChu: 'chuỗi dài nhất ' + maxLien };
    });
    thu('Khung', 'chonKyNang: ưu tiên kỹ năng yếu nhất (~70%)', () => {
      const ds = ['a', 'b', 'c'], hs = { kyNang: { a: { diem: 10, soCau: 0 }, b: { diem: 50, soCau: 0 }, c: { diem: 90, soCau: 9 } } };
      let dem = 0; for (let i = 0; i < 2000; i++) if (LT.chonKyNang(hs, ds, []) === 'a') dem++;
      return { dat: dem > 1200 && dem < 1600, ghiChu: (dem / 20).toFixed(1) + '%' };
    });
    thu('Khung', 'lapKeHoachLo: 5 câu, 3 câu kỹ năng yếu nhất', () => {
      const hs = { kyNang: { a: { diem: 10, soCau: 0, chuoiDung: 0, chuoiSai: 0 }, b: { diem: 50, soCau: 0, chuoiDung: 0, chuoiSai: 0 }, c: { diem: 90, soCau: 9, chuoiDung: 0, chuoiSai: 0 } } };
      const kh = LT.lapKeHoachLo(hs, ['a', 'b', 'c']);
      return kh.length === 5 && kh.filter((x) => x.kyNang === 'a').length === 3 && kh.some((x) => x.onTap && x.kyNang === 'c');
    });
    // Lớp kiểm chứng chung (dùng chủ đề đầu tiên có sẵn)
    const m0 = Object.values(PTN.cacChuDe)[0];
    if (m0) {
      const mau = () => { const c = LT.chuanHoaCau(m0.nganHang.find((x) => PTN.kiemTraCauHoi(x, m0).hopLe), m0); return JSON.parse(JSON.stringify(c)); };
      thu('Khung', 'Kiểm chứng chung: câu đúng định dạng hợp lệ', () => PTN.kiemTraCauHoi(mau(), m0).hopLe);
      thu('Khung', 'Kiểm chứng chung: thiếu lựa chọn bị loại', () => { const c = mau(); c.luaChon.pop(); return !PTN.kiemTraCauHoi(c, m0).hopLe; });
      thu('Khung', 'Kiểm chứng chung: lựa chọn trùng bị loại', () => { const c = mau(); c.luaChon[(c.dapAnDung + 1) % 4] = c.luaChon[c.dapAnDung]; return !PTN.kiemTraCauHoi(c, m0).hopLe; });
      thu('Khung', 'Kiểm chứng chung: mã lỗi lạ bị loại', () => { const c = mau(); c.maLoiTheoLuaChon[(c.dapAnDung + 1) % 4] = 'LOI_LA'; return !PTN.kiemTraCauHoi(c, m0).hopLe; });
      thu('Khung', 'Kiểm chứng chung: dapAnDung ngoài 0–3 bị loại', () => { const c = mau(); c.dapAnDung = 5; return !PTN.kiemTraCauHoi(c, m0).hopLe; });
      thu('Khung', 'Kiểm chứng chung: sai kỹ năng so với kế hoạch bị loại', () => { const c = mau(); const khac = m0.kyNang.find((k) => k.ma !== c.kyNang).ma; return !PTN.kiemTraCauHoi(c, m0, { kyNang: khac, mucDo: c.mucDo }).hopLe; });
    }
    thu('Khung', 'Xuất/nhập hồ sơ giữ nguyên dữ liệu', () => {
      const cu = HS.du; const thuHS = HS.taoMoi(); thuHS.bietDanh = 'Thử'; thuHS.tongDiem = 7; thuHS.chuDe.x = { daKiemTraDauVao: true, kyNang: {}, loiSai: { A: 2 }, cacBuoi: [] };
      const chuoi = JSON.stringify(thuHS); const ok = HS.hopLe(JSON.parse(chuoi)) && JSON.parse(chuoi).chuDe.x.loiSai.A === 2;
      HS.du = cu; return ok && !HS.hopLe({ abc: 1 });
    });
    thu('Khung', 'Di trú hồ sơ: chủ đề thêm kỹ năng mới tự có điểm 30', () => {
      if (!m0) return true; const cu = HS.du; HS.du = HS.taoMoi(); HS.du.chuDe[m0.id] = { daKiemTraDauVao: true, kyNang: {}, loiSai: {}, cacBuoi: [] };
      const c = HS.chuDe(m0.id); const ok = m0.kyNang.every((k) => c.kyNang[k.ma] && c.kyNang[k.ma].diem === 30); HS.du = cu; return ok;
    });
    thu('Khung', 'Bóc JSON từ ```json ... ```', () => PTN.ai.bocJSON('```json\n{"a":1}\n```').a === 1);

    /* ---------- Từng chủ đề ---------- */
    Object.values(PTN.cacChuDe).forEach((m) => {
      const nhom = PTN.tenNgan(m.thongTin);
      let saiNH = [];
      m.nganHang.forEach((c, i) => { const r = PTN.kiemTraCauHoi(c, m); if (!r.hopLe) saiNH.push((c.ma || '#' + i) + ': ' + r.lyDo); });
      kq.push({ nhom, ten: `Ngân hàng ${m.nganHang.length} câu đều qua kiểm chứng`, dat: !saiNH.length, ghiChu: saiNH.slice(0, 3).join(' | ') });
      if (m.taoCauHoi) {
        let tong = 0, loi = [];
        m.kyNang.forEach((k) => [1, 2, 3].forEach((md) => { for (let i = 0; i < 4; i++) { const c = m.taoCauHoi(k.ma, md); if (!c) continue; tong++; const r = PTN.kiemTraCauHoi(c, m); if (!r.hopLe) loi.push(k.ma + '/' + md + ': ' + r.lyDo); } }));
        kq.push({ nhom, ten: `Bộ sinh câu: ${tong} câu thử đều hợp lệ`, dat: !loi.length, ghiChu: loi.slice(0, 3).join(' | ') });
      }
      const coCau = m.kyNang.filter((k) => [1, 2, 3].every((md) => LT.layCauDuPhong(m, k.ma, md)));
      kq.push({ nhom, ten: 'Mọi kỹ năng đều có câu dự phòng', dat: coCau.length === m.kyNang.length, ghiChu: '' });
      // Thử thách mô phỏng: trạng thái xuất phát chưa đạt, lời giải mẫu thì đạt
      if ((m.thuThach || []).length) {
        let loiTT = [];
        try { PTN.damBaoHoc(m); } catch (e) { loiTT.push('không vẽ được phần Học'); }
        m.thuThach.forEach((t) => {
          try {
            t.batDau && t.batDau();
            if (t.kiemTra().dat) loiTT.push(t.ma + ': chưa làm đã đạt');
            if (t.giaiMau) { t.giaiMau(); if (!t.kiemTra().dat) loiTT.push(t.ma + ': lời giải mẫu không đạt'); }
            t.batDau && t.batDau();
          } catch (e) { loiTT.push(t.ma + ': ' + e.message); }
        });
        kq.push({ nhom, ten: `${m.thuThach.length} thử thách mô phỏng chấm đúng`, dat: !loiTT.length, ghiChu: loiTT.slice(0, 3).join(' | ') });
      }
      try { m.kiemThu().forEach((x) => kq.push({ nhom, ten: x.ten, dat: !!x.dat, ghiChu: x.ghiChu || '' })); } catch (e) { kq.push({ nhom, ten: 'kiemThu()', dat: false, ghiChu: e.message }); }
    });

    const soDat = kq.filter((x) => x.dat).length;
    console.log(`%cKIỂM THỬ: ${soDat}/${kq.length} ĐẠT`, 'font-weight:bold;color:' + (soDat === kq.length ? 'green' : 'red'));
    console.table(kq.map((x) => ({ Nhóm: x.nhom, 'Trường hợp': x.ten, 'Kết quả': x.dat ? 'ĐẠT' : 'KHÔNG ĐẠT', 'Ghi chú': x.ghiChu })));
    if (hienHopThoai) {
      T.hopThoai({ tieuDe: `Kiểm thử: ${soDat}/${kq.length} đạt`, noiDung: `<div class="cuon cao"><table class="bang"><thead><tr><th>Nhóm</th><th>Trường hợp</th><th>Kết quả</th></tr></thead><tbody>${kq.map((x) => `<tr><td>${T.esc(x.nhom)}</td><td>${T.esc(x.ten)}${x.ghiChu ? `<br><small>${T.esc(x.ghiChu)}</small>` : ''}</td><td class="${x.dat ? 'tot' : 'loi'}">${x.dat ? 'ĐẠT' : 'KHÔNG ĐẠT'}</td></tr>`).join('')}</tbody></table></div>` });
    }
    return { soDat, tong: kq.length, ketQua: kq };
  };
})();
