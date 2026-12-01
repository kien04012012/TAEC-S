/* =========================================================
   KHỞI ĐỘNG & ĐIỀU HƯỚNG
   Đường dẫn dạng hash:  #/   #/chu-de/<id>/hoc   #/chu-de/<id>/luyen-tap   #/tien-bo   #/cai-dat
   ========================================================= */
(function () {
  const T = PTN.tienIch, HS = PTN.hoSo, AI = PTN.ai;
  const trangChuDe = {}; // giữ lại phần tử trang của từng chủ đề để mô phỏng không bị khởi động lại

  /* ---------- API đưa cho module chủ đề ---------- */
  PTN.taoApi = (m) => ({
    ghiHoatDongHoc: (hanhDong, chiTiet) => HS.ghiHoatDongHoc(m.id, hanhDong, chiTiet),
    capNhatKyNang: (ma, dung, mucDo) => HS.capNhatKyNang(m.id, ma, dung, mucDo),
    congDiem: (n) => HS.congDiem(n),
    thongBao: T.thongBao,
    moLuyenTap: () => (location.hash = '#/chu-de/' + m.id + '/luyen-tap'),
    tienIch: T
  });

  /* ---------- Thanh trên cùng ---------- */
  PTN.capNhatThanhTren = () => {
    const h = HS.du; if (!h) return;
    const tt = AI.trangThai();
    const chu = { san_sang: 'AI: sẵn sàng', chua_cai: 'AI: chưa cài đặt', tam_nghi: 'AI: tạm nghỉ – dùng câu có sẵn', tat: 'AI: đã tắt – dùng câu có sẵn' }[tt];
    const el = document.getElementById('thanh-tren-phai');
    if (!el) return;
    el.innerHTML = `${HS.dangTrinhDien() ? '<span class="chip vang">Đang trình diễn</span>' : ''}
      <span class="ten-hs">${T.esc(h.bietDanh || 'Khách')}</span>
      <span class="chip trang" title="Tổng điểm">★ ${h.tongDiem}</span>
      <span class="chip trang" title="Huy hiệu">🏅 ${h.huyHieu.length}</span>
      <a class="chip trang trang-thai-ai" href="#/cai-dat" title="${chu}"><span class="cham ${tt}"></span><span class="an-tren-dt">${chu}</span></a>
      <a class="nut-tren" href="#/tien-bo">Tiến bộ</a>
      <a class="nut-tren" href="#/cai-dat" aria-label="Cài đặt">⚙</a>`;
  };

  /* ---------- Trang chủ ---------- */
  function veTrangChu(khung) {
    const coSan = PTN.danhMuc.filter((d) => PTN.cacChuDe[d.id]);
    // Gợi ý hôm nay: chủ đề đã bắt đầu có kỹ năng yếu nhất
    let goiY = '';
    const daBD = coSan.filter((d) => HS.daBatDau(d.id));
    if (daBD.length) {
      let tot = null;
      daBD.forEach((d) => { const m = PTN.cacChuDe[d.id], c = HS.chuDe(d.id); m.kyNang.forEach((k) => { const tk = c.kyNang[k.ma]; if (!HS.laThanhThao(tk) && (!tot || tk.diem < tot.diem)) tot = { d, k, diem: tk.diem }; }); });
      goiY = tot ? `Em nên luyện <b>${T.esc(tot.k.ten)}</b> (${PTN.tenNgan(tot.d)}: ${T.esc(tot.d.ten)}) – hiện đạt ${tot.diem} điểm. <a class="nut nho" href="#/chu-de/${tot.d.id}/luyen-tap">Luyện ngay</a>`
        : 'Em đã thành thạo các chủ đề đã học. Hãy khám phá chủ đề mới!';
    } else if (coSan[0]) goiY = `Hãy bắt đầu với chủ đề <b>${PTN.tenNgan(coSan[0])}. ${T.esc(coSan[0].ten)}</b>. <a class="nut nho" href="#/chu-de/${coSan[0].id}/hoc">Bắt đầu học</a>`;

    const loc = PTN._locMon || 'tat_ca';
    const theChuDe = (d) => {
        const co = !!PTN.cacChuDe[d.id];
        const pt = co ? HS.phanTram(d.id) : 0;
        return `<${co ? 'a' : 'div'} class="the-chu-de ${co ? '' : 'sap-ra-mat'}" ${co ? `href="#/chu-de/${d.id}/hoc"` : ''} style="--mau:${d.mau}">
          <svg viewBox="0 0 40 40" width="48" height="48" aria-hidden="true">${d.bieuTuong}</svg>
          <div><small>${PTN.tenNgan(d)}</small><h3>${T.esc(d.ten)}</h3><p>${T.esc(d.moTaNgan)}</p>
          ${co ? `<div class="nen-thanh"><div class="muc" style="width:${pt}%;background:${d.mau}"></div></div><small>${HS.hoanThanh(d.id) ? 'Hoàn thành ✓' : HS.daBatDau(d.id) ? 'Thành thạo ' + pt + '%' : 'Chưa bắt đầu'}${co && (PTN.cacChuDe[d.id].thuThach || []).length ? ' · 🧪 ' + PTN.cacChuDe[d.id].thuThach.length + ' thử thách' : ''}</small>` : '<span class="chip">Sắp ra mắt</span>'}</div></${co ? 'a' : 'div'}>`;
    };
    khung.innerHTML = `
      <section class="chao"><h1>Xin chào${HS.du.bietDanh ? ', ' + T.esc(HS.du.bietDanh) : ''}!</h1>
        <p>Phòng thí nghiệm Khoa học tự nhiên 9 ảo: <b>học</b> bằng mô phỏng tự tay thao tác, <b>luyện tập</b> với câu hỏi được chọn riêng theo năng lực của em và <b>thử thách</b> ngay trong mô phỏng.</p></section>
      <div class="the goi-y-hom-nay"><b>Gợi ý hôm nay:</b> ${goiY}</div>
      <div class="nhom-nut loc-mon">${[['tat_ca', 'Tất cả']].concat(Object.entries(PTN.MON).map(([k, v]) => [k, v.ten])).map(([k, t]) => `<button data-loc="${k}" class="${loc === k ? 'chon' : ''}">${t}</button>`).join('')}</div>
      ${Object.entries(PTN.MON).filter(([k]) => loc === 'tat_ca' || loc === k).map(([k, mon]) => {
        const ds = PTN.danhMuc.filter((d) => d.mon === k), coSan2 = ds.filter((d) => PTN.cacChuDe[d.id]).length;
        return `<h2 class="tieu-de-mon" style="color:${mon.mau}">${mon.ten} <small>· ${mon.moTa} · ${coSan2}/${ds.length} chủ đề</small></h2><div class="luoi-chu-de">${ds.map(theChuDe).join('')}</div>`;
      }).join('')}`;
    khung.querySelectorAll('[data-loc]').forEach((b) => (b.onclick = () => { PTN._locMon = b.dataset.loc; veTrangChu(khung); }));
  }

  /* ---------- Trang chủ đề ---------- */
  function layTrangChuDe(m) {
    if (trangChuDe[m.id]) return trangChuDe[m.id];
    const goc = document.createElement('div');
    goc.className = 'trang-chu-de';
    goc.style.setProperty('--mau-chu-de', m.thongTin.mau);
    goc.innerHTML = `<div class="dau-chu-de"><a class="link" href="#/">← Trang chủ</a><h1><small class="mon-nho">${PTN.MON[m.thongTin.mon].ten} · Chủ đề ${m.thongTin.so}</small>${T.esc(m.thongTin.ten)}</h1></div>
      <nav class="tab-chu-de" role="tablist"><a role="tab" data-tab="hoc" href="#/chu-de/${m.id}/hoc">📘 Học</a><a role="tab" data-tab="luyen-tap" href="#/chu-de/${m.id}/luyen-tap">✏️ Luyện tập</a></nav>
      <div class="vung-hoc"></div><div class="vung-luyen"></div>`;
    const vungHoc = goc.querySelector('.vung-hoc');
    try { m.veHoc(vungHoc, PTN.taoApi(m)); }
    catch (e) { console.error('[Chủ đề ' + m.id + '] lỗi khi vẽ phần Học:', e); vungHoc.innerHTML = '<div class="the">Phần Học của chủ đề này đang bảo trì.</div>'; }
    m._khungThuThachMP = document.createElement('div'); vungHoc.appendChild(m._khungThuThachMP); PTN.thuThach.veDanhSach(m);
    return (trangChuDe[m.id] = goc);
  }

  function veChuDe(khung, m, tab) {
    const goc = layTrangChuDe(m);
    khung.innerHTML = ''; khung.appendChild(goc);
    goc.querySelectorAll('.tab-chu-de a').forEach((a) => { a.classList.toggle('chon', a.dataset.tab === tab); a.setAttribute('aria-selected', a.dataset.tab === tab); });
    const vh = goc.querySelector('.vung-hoc'), vl = goc.querySelector('.vung-luyen');
    vh.hidden = tab !== 'hoc'; vl.hidden = tab === 'hoc';
    if (tab === 'hoc') { if (m.khiHien) try { m.khiHien(); } catch (e) { console.error(e); } PTN.thuThach.veDanhSach(m); }
    else { try { PTN.luyenTap.ve(vl, m); } catch (e) { console.error(e); vl.innerHTML = '<div class="the">Phần luyện tập gặp lỗi.</div>'; } }
    capNhatNutQuayLai(m, tab);
    PTN.thuThach.capNhat(m, tab);
  }
  PTN.damBaoHoc = layTrangChuDe;

  // Nút nổi "Quay lại câu đang làm" khi học sinh rời buổi luyện tập để xem mô phỏng
  function capNhatNutQuayLai(m, tab) {
    let n = document.getElementById('nut-quay-lai');
    const b = PTN.luyenTap.buoiHienTai();
    const can = m && tab === 'hoc' && b && b.m === m && !b.daXong && !PTN.thuThach.dangLam();
    if (!can) { if (n) n.remove(); return; }
    if (!n) { n = document.createElement('a'); n.id = 'nut-quay-lai'; n.className = 'nut nut-noi'; document.body.appendChild(n); }
    n.href = '#/chu-de/' + m.id + '/luyen-tap'; n.textContent = '← Quay lại câu đang làm';
  }

  // Mở tab Học của chủ đề và đặt mô phỏng theo tham số
  PTN.xemMoPhong = (m, thamSo) => {
    if (!m) return;
    const ts = T.docJSON(thamSo, {});
    PTN._sauKhiVe = () => {
      try { m.moPhongTheo(ts || {}); } catch (e) { console.error(e); }
      const goc = trangChuDe[m.id];
      const k = goc && (goc.querySelector('.khung-mo-phong') || goc.querySelector('.vung-hoc'));
      if (k) { k.scrollIntoView({ behavior: 'smooth', block: 'start' }); T.nhay(k); }
    };
    const dich = '#/chu-de/' + m.id + '/hoc';
    if (location.hash === dich) dieuHuong(); else location.hash = dich;
  };

  /* ---------- Bộ định tuyến ---------- */
  function dieuHuong() {
    const khung = document.getElementById('noi-dung');
    const p = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    let m = null, tab = null;
    if (p[0] === 'chu-de' && PTN.cacChuDe[p[1]]) { m = PTN.cacChuDe[p[1]]; tab = p[2] === 'luyen-tap' ? 'luyen-tap' : 'hoc'; veChuDe(khung, m, tab); }
    else if (p[0] === 'tien-bo') PTN.tienBo.ve(khung, p[1]);
    else if (p[0] === 'cai-dat') PTN.caiDat.ve(khung);
    else veTrangChu(khung);
    if (!m) { capNhatNutQuayLai(null); PTN.thuThach.capNhat(null, null); }
    PTN.capNhatThanhTren();
    document.querySelectorAll('.nut-tren').forEach((a) => a.classList.toggle('chon', location.hash.startsWith(a.getAttribute('href'))));
    if (PTN._sauKhiVe) { const f = PTN._sauKhiVe; PTN._sauKhiVe = null; setTimeout(f, 60); }
    else window.scrollTo(0, 0);
  }
  PTN.dieuHuong = dieuHuong;

  /* ---------- Lời chào lần đầu ---------- */
  async function chaoLanDau() {
    if (HS.du.bietDanh) return;
    let ten = '';
    const nen = T.hopThoai({
      tieuDe: 'Chào mừng em đến Phòng thí nghiệm KHTN 9 ảo!',
      noiDung: `<ol><li><b>Học</b>: tự tay thao tác mô phỏng để hiểu bài.</li><li><b>Luyện tập</b>: câu hỏi được chọn riêng theo điểm mạnh, điểm yếu của em.</li><li><b>Thử thách</b>: tự thao tác mô phỏng để đạt mục tiêu, máy tự chấm.</li><li><b>Tiến bộ</b>: xem em đã giỏi lên thế nào.</li></ol>
        <label class="o-nhap">Biệt danh của em (không cần tên thật): <input id="hd-ten" maxlength="24" placeholder="Ví dụ: Mèo Xanh"></label>`,
      nut: [{ chu: 'Bắt đầu', giaTri: true, chinh: true }]
    });
    const o = document.getElementById('hd-ten');
    if (o) { o.focus(); o.oninput = () => (ten = o.value); o.onkeydown = (e) => { if (e.key === 'Enter') T._hopThoaiHienTai.querySelector('.hang-nut button').click(); }; }
    await nen;
    HS.du.bietDanh = (ten || '').trim() || 'Nhà khoa học nhí';
    HS.luu(); dieuHuong();
  }

  /* ---------- Khởi động ---------- */
  function khoiDong() {
    HS.tai();
    // Kiểm chứng ngân hàng câu hỏi của mọi chủ đề (báo lỗi cho lập trình viên)
    Object.values(PTN.cacChuDe).forEach((m) => {
      m.nganHang.forEach((c, i) => { const r = PTN.kiemTraCauHoi(c, m); if (!r.hopLe) console.error(`[Chủ đề ${m.id}] câu dự phòng ${c.ma || '#' + i} không hợp lệ: ${r.lyDo}`); });
    });
    window.addEventListener('hashchange', dieuHuong);
    dieuHuong();
    chaoLanDau();
    if (/[?&]kiemthu=1/.test(location.search)) setTimeout(() => PTN.chayKiemThu(true), 300);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', khoiDong); else khoiDong();
})();
