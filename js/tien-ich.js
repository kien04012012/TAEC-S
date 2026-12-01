/* =========================================================
   TIỆN ÍCH DÙNG CHUNG
   Mọi hàm gắn vào PTN.tienIch để các file khác (kể cả file chủ đề) dùng lại.
   ========================================================= */
window.PTN = window.PTN || {};
(function () {
  const T = (PTN.tienIch = {});

  /* ---------- Chuỗi & số ---------- */
  // Thoát ký tự HTML (dùng khi hiển thị chữ do AI viết)
  T.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  T.ucln = (a, b) => (b ? T.ucln(b, a % b) : Math.abs(a));
  // Rút gọn một dãy số theo ước chung lớn nhất: [2,4,2] -> [1,2,1]
  T.rutGon = (ds) => { const g = ds.reduce((t, x) => T.ucln(t, x), 0) || 1; return ds.map((x) => x / g); };
  T.ngauNhien = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); // số nguyên trong [a, b]
  T.chon = (ds) => ds[Math.floor(Math.random() * ds.length)];
  T.xaoTron = (ds) => { const k = ds.slice(); for (let i = k.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [k[i], k[j]] = [k[j], k[i]]; } return k; };
  // Băm chuỗi ngắn (djb2) để nhận ra câu hỏi đã gặp
  T.bam = (s) => { let h = 5381; s = String(s).toLowerCase().replace(/\s+/g, ''); for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
  T.bayGio = () => { const d = new Date(), p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`; };
  T.homNay = () => T.bayGio().slice(0, 10);
  // Lấy tất cả các số trong một chuỗi: "khoảng 200 hạt (25%)" -> ["200","25"]
  T.cacSo = (s) => (String(s).replace(/(\d)[.\s](?=\d{3}\b)/g, '$1').match(/\d+(?:[.,]\d+)?/g) || []).map((x) => x.replace(',', '.'));
  T.docJSON = (s, macDinh) => { if (s && typeof s === 'object') return s; try { return JSON.parse(s); } catch (e) { return macDinh; } };

  /* ---------- Lưu trữ an toàn ---------- */
  const boNhoTam = {};
  T.luuTru = {
    doc(khoa, macDinh) { try { const v = localStorage.getItem(khoa); return v == null ? macDinh : JSON.parse(v); } catch (e) { return khoa in boNhoTam ? boNhoTam[khoa] : macDinh; } },
    ghi(khoa, giaTri) { boNhoTam[khoa] = giaTri; try { localStorage.setItem(khoa, JSON.stringify(giaTri)); } catch (e) { /* dùng bộ nhớ tạm */ } },
    xoa(khoa) { delete boNhoTam[khoa]; try { localStorage.removeItem(khoa); } catch (e) {} }
  };

  /* ---------- Giao diện nhỏ ---------- */
  // Thông báo nổi ở cuối màn hình
  T.thongBao = (chu, loai) => {
    let t = document.getElementById('thong-bao');
    if (!t) { t = document.createElement('div'); t.id = 'thong-bao'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.className = 'thong-bao hien ' + (loai || '');
    t.textContent = chu;
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('hien'), 3200);
  };

  // Hộp thoại tự làm (thay cho alert/confirm). Trả về Promise với giá trị của nút được bấm.
  T.hopThoai = ({ tieuDe, noiDung, nut }) => new Promise((xong) => {
    const nen = document.createElement('div');
    nen.className = 'nen-hop-thoai';
    nen.innerHTML = `<div class="hop-thoai" role="dialog" aria-modal="true" aria-label="${T.esc(tieuDe)}">
      <h3>${T.esc(tieuDe)}</h3><div class="noi-dung-hop">${noiDung || ''}</div>
      <div class="hang-nut">${(nut || [{ chu: 'Đóng', giaTri: true, chinh: true }]).map((n, i) => `<button class="nut ${n.chinh ? '' : 'phu'} ${n.nguyHiem ? 'nguy-hiem' : ''}" data-i="${i}">${T.esc(n.chu)}</button>`).join('')}</div></div>`;
    document.body.appendChild(nen);
    const dsNut = nut || [{ giaTri: true }];
    const dong = (v) => { nen.remove(); document.removeEventListener('keydown', phim); xong(v); };
    const phim = (e) => { if (e.key === 'Escape') dong(null); };
    document.addEventListener('keydown', phim);
    nen.querySelectorAll('.hang-nut button').forEach((b) => (b.onclick = () => dong(dsNut[+b.dataset.i].giaTri)));
    nen.onclick = (e) => { if (e.target === nen) dong(null); };
    const dau = nen.querySelector('.hang-nut button:last-child'); if (dau) dau.focus();
    T._hopThoaiHienTai = nen;
  });

  // Làm khung nhấp nháy để học sinh chú ý
  T.nhay = (el) => { if (!el) return; el.classList.remove('nhay'); void el.offsetWidth; el.classList.add('nhay'); };

  // Thanh phần trăm
  T.thanh = (nhan, phanTram, mau) => `<div class="thanh"><div class="nhan-thanh"><span>${nhan}</span><span>${Math.round(phanTram * 10) / 10}%</span></div>
    <div class="nen-thanh"><div class="muc" style="width:${phanTram}%;background:${mau}"></div></div></div>`;

  // Vẽ hạt đậu SVG. mau: mã màu; nhan: true = hạt nhăn
  T.hatDau = (mau, co = 60, nhan = false) => {
    const id = 'g' + Math.random().toString(36).slice(2, 8);
    const hinh = nhan
      ? `<path d="M30 6 C40 7 47 12 52 20 C56 28 55 36 52 43 C47 51 40 55 30 54 C21 55 12 50 8 42 C5 35 6 27 9 20 C14 11 21 6 30 6Z" fill="url(#${id})" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/>
         <path d="M18 22 Q24 28 20 36 M30 14 Q34 24 30 32 Q27 40 33 47 M42 22 Q37 30 42 38" stroke="rgba(0,0,0,.22)" stroke-width="2" fill="none" stroke-linecap="round"/>`
      : `<circle cx="30" cy="30" r="25" fill="url(#${id})" stroke="rgba(0,0,0,.15)" stroke-width="1.5"/>
         <path d="M22 18 Q30 14 38 18" stroke="rgba(255,255,255,.7)" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return `<svg width="${co}" height="${co}" viewBox="0 0 60 60" aria-hidden="true"><defs><radialGradient id="${id}" cx="35%" cy="35%" r="70%">
      <stop offset="0%" stop-color="#fff" stop-opacity=".75"/><stop offset="35%" stop-color="${mau}"/><stop offset="100%" stop-color="${mau}"/></radialGradient></defs>${hinh}</svg>`;
  };

  /* ---------- Hỗ trợ soạn & kiểm chứng câu hỏi ---------- */
  // Tạo câu hỏi trắc nghiệm từ đáp án đúng + danh sách đáp án sai [[chữ, mãLỗi], ...]
  // Tự đặt đáp án đúng ở vị trí ngẫu nhiên, loại đáp án trùng.
  T.taoCau = ({ chuDe, kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, moPhong, kiemChung, ma }) => {
    const daCo = new Set([String(dung).trim()]);
    const dsSai = [];
    for (const [chu, loi] of sai) { const k = String(chu).trim(); if (!daCo.has(k) && dsSai.length < 3) { daCo.add(k); dsSai.push([k, loi]); } }
    if (dsSai.length < 3) return null; // không đủ đáp án nhiễu
    const viTri = T.ngauNhien(0, 3);
    const luaChon = [], maLoi = [];
    let j = 0;
    for (let i = 0; i < 4; i++) {
      if (i === viTri) { luaChon.push(String(dung)); maLoi.push(null); }
      else { luaChon.push(dsSai[j][0]); maLoi.push(dsSai[j][1]); j++; }
    }
    return {
      ma: ma || null, chuDe, kyNang, mucDo, noiDung, luaChon, dapAnDung: viTri, maLoiTheoLuaChon: maLoi,
      goiY: goiY || '', giaiThich: giaiThich || '',
      moPhong: moPhong ? { moTa: moPhong.moTa, thamSo: typeof moPhong.thamSo === 'string' ? moPhong.thamSo : JSON.stringify(moPhong.thamSo) } : null,
      kiemChung: kiemChung ? { loai: kiemChung.loai, duLieu: typeof kiemChung.duLieu === 'string' ? kiemChung.duLieu : JSON.stringify(kiemChung.duLieu || {}), giaTri: String(kiemChung.giaTri == null ? '' : kiemChung.giaTri) }
                            : { loai: 'khong', duLieu: '{}', giaTri: '' }
    };
  };

  // Kiểm tra: lựa chọn đúng phải "khớp" với đáp án tính được, và KHÔNG lựa chọn sai nào khớp.
  // khop(chuLuaChon) -> true/false
  T.kiemLuaChon = (cau, khop, tenGiaTri) => {
    if (!khop(cau.luaChon[cau.dapAnDung])) return { hopLe: false, lyDo: `Lựa chọn đúng không thể hiện đáp án tính được (${tenGiaTri})` };
    for (let i = 0; i < 4; i++) if (i !== cau.dapAnDung && khop(cau.luaChon[i])) return { hopLe: false, lyDo: `Lựa chọn sai số ${i + 1} cũng đúng (${tenGiaTri}) – câu có 2 đáp án đúng` };
    return { hopLe: true, lyDo: '' };
  };
  // Khớp theo số: chuỗi có chứa số mongDoi
  T.khopSo = (mongDoi) => (chu) => T.cacSo(chu).some((x) => Math.abs(parseFloat(x) - parseFloat(mongDoi)) < 1e-9);
  // Khớp theo chuỗi sau khi chuẩn hoá
  T.khopChuoi = (mongDoi, chuanHoa) => (chu) => chuanHoa(chu).includes(chuanHoa(mongDoi));
  /* ---------- Hỗ trợ các chủ đề có tính toán (Vật lý, Hoá học) ---------- */
  // Viết số kiểu Việt Nam: 2.5 -> "2,5"; làm tròn d chữ số thập phân
  T.soVN = (x, d = 2) => { const r = Math.round(x * 10 ** d) / 10 ** d; return String(r).replace('.', ','); };
  // Khớp gần đúng (sai số tương đối 1%) – dùng cho kết quả có làm tròn
  T.khopSoGan = (e, tol = 0.011) => (chu) => T.cacSo(chu).some((x) => Math.abs(parseFloat(x) - e) <= Math.max(1e-6, Math.abs(e) * tol));
  // Kiểm chứng câu hỏi tính số: giaTri phải gần đáp án tính lại; lựa chọn đúng chứa số đó, lựa chọn sai thì không
  T.kiemSo = (cau, e, ten) => {
    if (!isFinite(e)) return { hopLe: false, lyDo: 'Dữ liệu không tính được' };
    const gt = parseFloat(String(cau.kiemChung.giaTri).replace(',', '.'));
    if (!(Math.abs(gt - e) <= Math.max(1e-6, Math.abs(e) * 0.011))) return { hopLe: false, lyDo: `Đáp án đúng là ${T.soVN(e, 3)}${ten ? ' ' + ten : ''}, AI ghi ${cau.kiemChung.giaTri}` };
    return T.kiemLuaChon(cau, T.khopSoGan(e), T.soVN(e, 3));
  };
  // Tạo câu hỏi tính số: e = đáp án; nhieu = [[giá trị sai, mã lỗi], ...]
  T.cauSo = (o) => {
    let d = o.d == null ? 2 : o.d; while (d < 5 && o.e && Math.abs(Math.round(o.e * 10 ** d) / 10 ** d - o.e) > Math.abs(o.e) * 0.005) d++; const dv = o.donVi ? ' ' + o.donVi : '';
    const gan = (a, b) => Math.abs(a - b) <= Math.max(1e-6, Math.abs(b) * 0.02);
    const sai = [];
    (o.nhieu || []).forEach(([v, ma]) => { if (isFinite(v) && v > 0 && !gan(v, o.e) && !sai.some(([x]) => gan(x, v))) sai.push([v, ma]); });
    return T.taoCau(Object.assign({}, o, { dung: T.soVN(o.e, d) + dv, sai: T.xaoTron(sai).map(([v, ma]) => [T.soVN(v, d) + dv, ma]), kiemChung: o.kiemChung ? Object.assign({ giaTri: String(Math.round(o.e * 1e6) / 1e6) }, o.kiemChung) : null }));
  };
  // Thanh trượt có nhãn: trả về HTML; gắn sự kiện bằng T.ganTruot
  T.thanhTruot = (id, nhan, min, max, buoc, gt, donVi) => `<label class="thanh-truot"><span>${nhan}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${buoc}" value="${gt}" aria-label="${nhan}"><b><span id="${id}-gt">${String(gt).replace('.', ',')}</span> ${donVi || ''}</b></label>`;
  T.ganTruot = (khung, id, khiDoi) => { const o = khung.querySelector('#' + id); o.oninput = () => { khung.querySelector('#' + id + '-gt').textContent = String(o.value).replace('.', ','); khiDoi(+o.value); }; };
  T.datTruot = (khung, id, gt) => { const o = khung.querySelector('#' + id); if (!o) return; o.value = gt; khung.querySelector('#' + id + '-gt').textContent = String(gt).replace('.', ','); };
  // Bảng số liệu nhỏ: [[nhãn, giá trị], ...]
  T.bangSo = (ds) => '<div class="bang-so">' + ds.map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('') + '</div>';
  // Tạo nhanh câu khái niệm cho ngân hàng
  T.nganHangKhaiNiem = (chuDe, tienTo, ds, moPhong) => ds.map(([kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich], i) => Object.assign(T.taoCau({ chuDe, kyNang, mucDo, noiDung, dung, sai, goiY, giaiThich, moPhong: moPhong || null }), { ma: tienTo + (i + 1) }));

  T.boKhoangTrang = (s) => String(s).replace(/×/g, 'x').replace(/[–—]/g, '-').replace(/\s+/g, '');
})();
