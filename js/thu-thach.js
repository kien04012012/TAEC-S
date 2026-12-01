/* =========================================================
   THỬ THÁCH TRONG MÔ PHỎNG
   Học sinh phải THAO TÁC mô phỏng để đạt mục tiêu; máy đọc trạng thái mô phỏng và tự chấm.
   Mỗi chủ đề khai báo trong PTN.dangKyChuDe({ thuThach: [...] }):
     { ma, kyNang, mucDo, de, goiY, giaiThich,
       batDau()  -> đặt mô phỏng về trạng thái xuất phát,
       kiemTra() -> { dat: true/false, phanHoi: 'nhận xét' },
       giaiMau() -> (dùng cho kiểm thử) đặt mô phỏng về một lời giải đúng }
   ========================================================= */
(function () {
  const T = PTN.tienIch, HS = PTN.hoSo;
  const TT = (PTN.thuThach = {});
  let dang = null; // thử thách đang làm: { m, tt, soLan, dungGoiY, hienGoiY, phanHoi, khiXong }

  TT.ds = (m) => (m && m.thuThach) || [];
  TT.daDat = (ma) => !!(HS.du.thuThachDat || {})[ma];
  TT.dangLam = () => dang;

  // Bắt đầu một thử thách: mở tab Học của chủ đề, đặt trạng thái xuất phát, hiện thanh nhiệm vụ
  TT.bat = (m, tt, khiXong) => {
    dang = { m, tt, soLan: 0, dungGoiY: false, hienGoiY: false, phanHoi: '', khiXong };
    PTN._sauKhiVe = () => {
      try { tt.batDau && tt.batDau(); } catch (e) { console.error(e); }
      veThanh();
      const k = document.querySelector('.trang-chu-de .khung-mo-phong');
      if (k) { k.scrollIntoView({ behavior: 'smooth', block: 'start' }); T.nhay(k); }
    };
    const dich = '#/chu-de/' + m.id + '/hoc';
    if (location.hash === dich) PTN.dieuHuong(); else location.hash = dich;
  };

  function veThanh() {
    let el = document.getElementById('thanh-thu-thach');
    if (!dang) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'thanh-thu-thach'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Thử thách mô phỏng'); document.body.appendChild(el); }
    el.hidden = false;
    const d = dang;
    el.innerHTML = `<div class="tt-noi">
      <div class="tt-de"><span class="chip muc${d.tt.mucDo}">🧪 Thử thách · ${HS.TEN_MUC[d.tt.mucDo]}</span> ${T.esc(d.tt.de)}</div>
      ${d.hienGoiY ? `<div class="goi-y-cau">💡 ${T.esc(d.tt.goiY)}</div>` : ''}
      ${d.phanHoi ? `<div class="tt-ph loi" role="status">${d.phanHoi}</div>` : ''}
      <div class="hang-nut nho"><button class="nut" id="tt-kt">✔ Kiểm tra</button>${d.hienGoiY ? '' : '<button class="nut phu nho" id="tt-gy">💡 Gợi ý</button>'}
        <button class="nut phu nho" id="tt-lai">↺ Làm lại</button><button class="nut phu nho" id="tt-thoat">${d.khiXong ? 'Bỏ qua' : 'Thoát'}</button>
        <small class="goi-y">Số lần kiểm tra: ${d.soLan}</small></div></div>`;
    el.querySelector('#tt-kt').onclick = kiemTra;
    const gy = el.querySelector('#tt-gy'); if (gy) gy.onclick = () => { d.hienGoiY = true; d.dungGoiY = true; veThanh(); };
    el.querySelector('#tt-lai').onclick = () => { try { d.tt.batDau && d.tt.batDau(); } catch (e) { console.error(e); } d.phanHoi = ''; veThanh(); };
    el.querySelector('#tt-thoat').onclick = () => (d.khiXong ? ketThuc(false, 'Em đã bỏ qua thử thách này.') : thoat());
  }

  function kiemTra() {
    const d = dang; if (!d) return;
    let r;
    try { r = d.tt.kiemTra() || { dat: false, phanHoi: '' }; } catch (e) { console.error(e); r = { dat: false, phanHoi: 'Chưa kiểm tra được trạng thái mô phỏng.' }; }
    d.soLan++;
    if (r.dat) return ketThuc(true, r.phanHoi || 'Chính xác!');
    d.phanHoi = '✗ ' + T.esc(r.phanHoi || 'Chưa đạt mục tiêu, em thử lại nhé.');
    veThanh();
  }

  function ketThuc(dung, phanHoi) {
    const d = dang; if (!d) return;
    HS.du.thuThachDat = HS.du.thuThachDat || {};
    if (dung) HS.du.thuThachDat[d.tt.ma] = true;
    // Thử thách đạt ngay lần đầu, không gợi ý: tính như trả lời đúng; làm nhiều lần: vẫn đúng nhưng như dùng gợi ý
    HS.ghiKetQua(d.m.id, { kyNang: d.tt.kyNang, mucDo: d.tt.mucDo, noiDung: 'Thử thách mô phỏng: ' + d.tt.de, maLoiTheoLuaChon: [] },
      { dung, maLoi: null, dungGoiY: d.dungGoiY || d.soLan > 2, nguon: 'thu_thach_mp' });
    if (dung) T.thongBao('🎉 Hoàn thành thử thách! ' + (d.soLan === 1 ? 'Đúng ngay lần đầu.' : `Sau ${d.soLan} lần thử.`));
    const kq = { dung, soLan: d.soLan, phanHoi, dungGoiY: d.dungGoiY };
    const cb = d.khiXong, m = d.m;
    dang = null; veThanh();
    if (cb) cb(kq); else TT.veDanhSach(m);
  }
  function thoat() { const m = dang && dang.m; dang = null; veThanh(); if (m) TT.veDanhSach(m); }

  // Ẩn/hiện thanh nhiệm vụ khi chuyển trang
  TT.capNhat = (m, tab) => {
    const el = document.getElementById('thanh-thu-thach');
    if (!dang) { if (el) el.remove(); return; }
    const hien = m === dang.m && tab === 'hoc';
    if (el) el.hidden = !hien; else if (hien) veThanh();
  };

  // Danh sách thử thách ở cuối tab Học
  TT.veDanhSach = (m) => {
    const khung = m && m._khungThuThachMP; if (!khung) return;
    const ds = TT.ds(m); if (!ds.length) { khung.innerHTML = ''; return; }
    const dat = ds.filter((t) => TT.daDat(t.ma)).length;
    khung.innerHTML = `<div class="the"><h2>🧪 Thử thách trong mô phỏng <small class="goi-y">(${dat}/${ds.length} đã hoàn thành)</small></h2>
      <p class="goi-y">Không có đáp án để chọn – em phải tự thao tác mô phỏng để đạt mục tiêu, máy sẽ kiểm tra.</p>
      <div class="ds-thu-thach">${ds.map((t, i) => `<div class="o-thu-thach ${TT.daDat(t.ma) ? 'dat' : ''}"><div><span class="chip muc${t.mucDo}">${HS.TEN_MUC[t.mucDo]}</span> ${TT.daDat(t.ma) ? '<b class="tot">✓ Đã đạt</b>' : ''}<p>${T.esc(t.de)}</p></div><button class="nut nho" data-tt="${i}">${TT.daDat(t.ma) ? 'Làm lại' : 'Làm thử thách'}</button></div>`).join('')}</div></div>`;
    khung.querySelectorAll('[data-tt]').forEach((b) => (b.onclick = () => TT.bat(m, ds[+b.dataset.tt], null)));
  };

  // Chọn thử thách cho buổi luyện tập: ưu tiên kỹ năng yếu nhất, chưa đạt, chưa dùng trong buổi
  TT.chonChoBuoi = (m, daDung) => {
    const hsCD = HS.chuDe(m.id);
    const ds = TT.ds(m).filter((t) => !daDung.has(t.ma) && hsCD.kyNang[t.kyNang]);
    if (!ds.length) return null;
    ds.sort((a, b) => (TT.daDat(a.ma) - TT.daDat(b.ma)) || hsCD.kyNang[a.kyNang].diem - hsCD.kyNang[b.kyNang].diem);
    return ds[0];
  };
})();
