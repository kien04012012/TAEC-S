/* =========================================================
   TRANG "TIẾN BỘ CỦA EM"
   Biểu đồ SVG tự vẽ: thanh kỹ năng, radar, đường tỉ lệ đúng theo buổi
   ========================================================= */
(function () {
  const T = PTN.tienIch, HS = PTN.hoSo;
  const TB = (PTN.tienBo = {});

  // Biểu đồ thanh ngang các kỹ năng (vạch mốc 40, 70, 85)
  TB.bieuDoThanh = (m, hsCD) => {
    const cao = 34, rongNhan = 190, rongThanh = 380, W = rongNhan + rongThanh + 150;
    const H = m.kyNang.length * cao + 30;
    const x = (d) => rongNhan + (d / 100) * rongThanh;
    let s = `<svg class="bd" viewBox="0 0 ${W} ${H}" role="img" aria-label="Điểm thành thạo các kỹ năng">`;
    [40, 70, 85].forEach((v) => (s += `<line x1="${x(v)}" x2="${x(v)}" y1="0" y2="${H - 22}" stroke="#b0bec5" stroke-dasharray="4 4"/><text x="${x(v)}" y="${H - 6}" font-size="11" text-anchor="middle" fill="#78909c">${v}</text>`));
    m.kyNang.forEach((k, i) => {
      const tk = hsCD.kyNang[k.ma], y = i * cao + 6;
      s += `<text x="${rongNhan - 8}" y="${y + 17}" font-size="13" text-anchor="end" fill="#263238">${T.esc(k.ten)}</text>
        <rect x="${rongNhan}" y="${y + 4}" width="${rongThanh}" height="18" rx="9" fill="#eceff1"/>
        <rect x="${rongNhan}" y="${y + 4}" width="${Math.max(4, (tk.diem / 100) * rongThanh)}" height="18" rx="9" fill="${HS.mauMuc(tk.diem)}"/>
        <text x="${x(100) + 8}" y="${y + 17}" font-size="12" fill="#37474f">${tk.diem} · ${HS.nhanMuc(tk.diem, tk)}</text>`;
    });
    return s + '</svg>';
  };

  // Biểu đồ radar
  TB.bieuDoRadar = (m, hsCD) => {
    const n = m.kyNang.length, R = 120, cx = 200, cy = 160;
    const diem = (i, r) => { const g = -Math.PI / 2 + (2 * Math.PI * i) / n; return [cx + r * Math.cos(g), cy + r * Math.sin(g)]; };
    let s = `<svg class="bd" viewBox="0 0 400 330" role="img" aria-label="Biểu đồ radar kỹ năng">`;
    [25, 50, 75, 100].forEach((v) => (s += `<polygon points="${m.kyNang.map((_, i) => diem(i, (R * v) / 100).join(',')).join(' ')}" fill="none" stroke="#cfd8dc"/>`));
    m.kyNang.forEach((k, i) => { const [x, y] = diem(i, R + 22); s += `<line x1="${cx}" y1="${cy}" x2="${diem(i, R)[0]}" y2="${diem(i, R)[1]}" stroke="#eceff1"/><text x="${x}" y="${y}" font-size="11" text-anchor="middle" fill="#37474f">${T.esc(k.ten.length > 18 ? k.ten.slice(0, 17) + '…' : k.ten)}</text>`; });
    s += `<polygon points="${m.kyNang.map((k, i) => diem(i, (R * hsCD.kyNang[k.ma].diem) / 100).join(',')).join(' ')}" fill="rgba(46,125,50,.25)" stroke="#2e7d32" stroke-width="2"/>`;
    return s + '</svg>';
  };

  // Biểu đồ đường tỉ lệ đúng theo buổi
  TB.bieuDoDuong = (cacBuoi) => {
    const ds = cacBuoi.slice(-10);
    if (ds.length < 2) return '<p class="goi-y">Cần ít nhất 2 buổi luyện tập để vẽ biểu đồ.</p>';
    const W = 520, H = 200, L = 40, B = 30;
    const x = (i) => L + (i * (W - L - 20)) / (ds.length - 1), y = (p) => H - B - (p * (H - B - 15)) / 100;
    let s = `<svg class="bd" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tỉ lệ đúng theo buổi">`;
    [0, 50, 100].forEach((v) => (s += `<line x1="${L}" x2="${W - 10}" y1="${y(v)}" y2="${y(v)}" stroke="#eceff1"/><text x="${L - 6}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="#78909c">${v}%</text>`));
    const pts = ds.map((b, i) => [x(i), y((b.soDung / b.soCau) * 100)]);
    s += `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#1565c0" stroke-width="2.5"/>`;
    pts.forEach((p, i) => (s += `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#1565c0"><title>${ds[i].ngay}: ${ds[i].soDung}/${ds[i].soCau}</title></circle><text x="${p[0]}" y="${H - 10}" font-size="10" text-anchor="middle" fill="#78909c">B${i + 1}</text>`));
    return s + '</svg>';
  };

  TB.ve = (khung, chuDeChon) => {
    const h = HS.du;
    const coSan = PTN.danhMuc.filter((d) => PTN.cacChuDe[d.id]);
    const id = chuDeChon && PTN.cacChuDe[chuDeChon] ? chuDeChon : (coSan.find((d) => HS.daBatDau(d.id)) || coSan[0] || {}).id;
    const m = PTN.cacChuDe[id];
    const hsCD = m ? HS.chuDe(id) : null;
    // Lỗi hay gặp toàn bộ
    const tatCaLoi = [];
    Object.keys(h.chuDe).forEach((cid) => { const mm = PTN.cacChuDe[cid]; if (!mm) return; Object.entries(h.chuDe[cid].loiSai || {}).forEach(([ma, n]) => tatCaLoi.push({ m: mm, loi: PTN.timLoi(mm, ma), n })); });
    tatCaLoi.sort((a, b) => b.n - a.n);
    const dsHH = HS.dsHuyHieu();
    const tk = h.thongKeAI;

    khung.innerHTML = `
      <div class="the"><h2>Bản đồ học tập của ${T.esc(h.bietDanh || 'em')}</h2>
        <div class="luoi-ban-do">${PTN.danhMuc.map((d) => {
          const co = !!PTN.cacChuDe[d.id];
          const pt = co ? HS.phanTram(d.id) : 0;
          const tt = !co ? 'Sắp ra mắt' : HS.hoanThanh(d.id) ? 'Hoàn thành ✓' : HS.daBatDau(d.id) ? 'Đang học' : 'Chưa bắt đầu';
          return `<a class="o-ban-do ${co ? '' : 'mo'} ${d.id === id ? 'chon' : ''}" ${co ? `href="#/tien-bo/${d.id}"` : ''} style="--mau:${d.mau}"><b>${PTN.tenNgan(d)}. ${T.esc(d.ten)}</b><div class="nen-thanh"><div class="muc" style="width:${pt}%;background:${d.mau}"></div></div><small>${tt}${co ? ' · ' + pt + '%' : ''}</small></a>`;
        }).join('')}</div></div>
      ${m ? `<div class="the"><div class="hang-tieu-de"><h2>${PTN.tenNgan(m.thongTin)}. ${T.esc(m.thongTin.ten)}</h2>
          <div class="nhom-nut nho"><button class="chon" data-bd="thanh">Thanh</button><button data-bd="radar">Radar</button></div></div>
          <div id="tb-bd">${TB.bieuDoThanh(m, hsCD)}</div>
          <h3>Tỉ lệ đúng theo buổi</h3>${TB.bieuDoDuong(hsCD.cacBuoi)}
          <div class="hang-nut"><a class="nut" href="#/chu-de/${m.id}/luyen-tap">Luyện tập chủ đề này</a></div></div>` : ''}
      <div class="the"><h2>Lỗi em hay gặp</h2>${tatCaLoi.length ? tatCaLoi.slice(0, 3).map((x) => `<div class="o-loi"><b>${T.esc(x.loi.ten)}</b> <span class="chip">${x.n} lần · ${PTN.tenNgan(x.m.thongTin)}</span><p>${T.esc(x.loi.giaiThich)}</p>${x.loi.moPhongGoiY ? `<button class="link" data-mp="${x.m.id}" data-ts='${T.esc(JSON.stringify(x.loi.moPhongGoiY.thamSo))}'>▶ ${T.esc(x.loi.moPhongGoiY.moTa)}</button>` : ''}</div>`).join('') : '<p class="goi-y">Chưa có lỗi nào được ghi nhận.</p>'}</div>
      <div class="the"><h2>Huy hiệu</h2><div class="luoi-huy-hieu">${dsHH.map((b) => `<div class="huy-hieu ${h.huyHieu.includes(b.ma) ? 'dat' : ''}"><svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><path d="M20 3 L25 14 L37 15 L28 23 L31 35 L20 29 L9 35 L12 23 L3 15 L15 14Z" fill="${h.huyHieu.includes(b.ma) ? '#ffb300' : '#cfd8dc'}"/></svg><b>${T.esc(b.ten)}</b><small>${T.esc(b.dk)}${h.huyHieu.includes(b.ma) ? ' ✓' : ''}</small></div>`).join('')}</div></div>
      <div class="the"><h2>20 câu gần nhất</h2>${h.lichSu.length ? `<div class="cuon"><table class="bang"><thead><tr><th>Thời gian</th><th>Chủ đề</th><th>Kỹ năng</th><th>Mức</th><th>Kết quả</th><th>Nguồn</th></tr></thead><tbody>${h.lichSu.slice(-20).reverse().map((x) => { const mm = PTN.cacChuDe[x.chuDe]; return `<tr><td>${T.esc(x.thoiGian.replace('T', ' ').slice(0, 16))}</td><td>${mm ? PTN.tenNgan(mm.thongTin) : '?'}</td><td>${T.esc(mm ? PTN.tenKyNang(mm, x.kyNang) : x.kyNang)}</td><td>${HS.TEN_MUC[x.mucDo] || ''}</td><td>${x.dung ? '✓ Đúng' : '✗ Sai'}</td><td>${{ ai: 'AI', du_phong: 'Có sẵn', dau_vao: 'Đầu vào', thu_thach: 'Bài tương tác', thu_thach_mp: '🧪 Thử thách MP' }[x.nguon] || x.nguon}</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="goi-y">Chưa có câu nào.</p>'}</div>
      <div class="the"><h2>Thống kê AI</h2><div class="luoi-so">
        <div><b>${tk.soLanGoi}</b><small>lần gọi AI</small></div><div><b>${tk.soCauTao}</b><small>câu AI tạo</small></div>
        <div><b>${tk.soCauBiLoai}</b><small>câu bị loại khi kiểm chứng</small></div><div><b>${tk.soLanDungDuPhong}</b><small>lần dùng câu có sẵn</small></div></div>
        <p class="goi-y">Mỗi câu AI tạo đều được chương trình tự tính lại đáp án. Câu sai hoặc có 2 đáp án đúng sẽ bị loại trước khi đến tay học sinh.</p></div>`;

    khung.querySelectorAll('[data-bd]').forEach((b) => (b.onclick = () => {
      khung.querySelectorAll('[data-bd]').forEach((x) => x.classList.toggle('chon', x === b));
      khung.querySelector('#tb-bd').innerHTML = b.dataset.bd === 'radar' ? TB.bieuDoRadar(m, hsCD) : TB.bieuDoThanh(m, hsCD);
    }));
    khung.querySelectorAll('[data-mp]').forEach((b) => (b.onclick = () => PTN.xemMoPhong(PTN.cacChuDe[b.dataset.mp], b.dataset.ts)));
  };
})();
