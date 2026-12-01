/* =========================================================
   TRANG CÀI ĐẶT
   API key, tên model, khoảng cách gọi, tắt AI, xuất/nhập/xoá hồ sơ, chế độ trình diễn
   ========================================================= */
(function () {
  const T = PTN.tienIch, HS = PTN.hoSo, AI = PTN.ai;
  PTN.caiDat = {};

  PTN.caiDat.ve = (khung) => {
    const cd = AI.caiDat();
    const td = HS.dangTrinhDien();
    khung.innerHTML = `
      <div class="the"><h2>Kết nối AI (Gemini – miễn phí)</h2>
        <ol class="huong-dan"><li>Vào <a href="https://aistudio.google.com" target="_blank" rel="noopener">aistudio.google.com</a> và đăng nhập tài khoản Google.</li>
          <li>Chọn <b>Get API key</b> → <b>Create API key</b>.</li><li>Sao chép key và dán vào ô bên dưới.</li><li>Bấm <b>Lưu</b> rồi <b>Kiểm tra kết nối</b>.</li></ol>
        <label class="o-nhap">API key
          <span class="hang-o"><input type="password" id="cd-key" value="${T.esc(cd.apiKey)}" autocomplete="off" placeholder="Dán API key vào đây"><button class="nut phu nho" id="cd-hien" type="button">Hiện</button></span></label>
        <label class="o-nhap">Tên model <input id="cd-model" value="${T.esc(cd.model)}"><small>Có thể đổi sang model Flash khác đang miễn phí, xem trong Google AI Studio.</small></label>
        <label class="o-nhap">Khoảng cách tối thiểu giữa 2 lần gọi (giây) <input type="number" id="cd-gian" min="0" max="60" value="${cd.khoangCach}"></label>
        <label class="cong-tac"><input type="checkbox" id="cd-tat" ${cd.chiDungCoSan ? 'checked' : ''}> Chỉ dùng câu hỏi có sẵn (không dùng AI)</label>
        <div class="hang-nut"><button class="nut" id="cd-luu">Lưu</button><button class="nut phu" id="cd-thu">Kiểm tra kết nối</button></div>
        <p id="cd-kq" class="goi-y" role="status"></p>
        <p class="canh-bao">⚠ Không chia sẻ API key cho người khác. Không nhập tên thật vào ứng dụng – chỉ dùng biệt danh.</p></div>
      <div class="the"><h2>Hồ sơ học sinh</h2>
        <label class="o-nhap">Biệt danh <span class="hang-o"><input id="cd-ten" value="${T.esc(HS.du.bietDanh)}" maxlength="24"><button class="nut phu nho" id="cd-luu-ten">Lưu</button></span></label>
        <div class="hang-nut"><button class="nut phu" id="cd-xuat">Xuất hồ sơ (file JSON)</button>
          <label class="nut phu">Nhập hồ sơ<input type="file" id="cd-nhap" accept=".json,application/json" hidden></label>
          <button class="nut phu nguy-hiem" id="cd-xoa">Xoá hồ sơ</button></div></div>
      <div class="the"><h2>Chế độ trình diễn</h2>
        <p>Nạp hồ sơ của "Bạn Demo" (đã luyện vài chủ đề, có kỹ năng yếu và lỗi hay mắc rõ ràng) để giám khảo thấy ngay chương trình cá nhân hoá thế nào. Hồ sơ thật được sao lưu và khôi phục khi tắt.</p>
        <div class="hang-nut">${td ? '<button class="nut" id="cd-tat-td">Tắt trình diễn – về hồ sơ thật</button>' : '<button class="nut" id="cd-bat-td">Bật chế độ trình diễn</button>'}</div></div>
      <div class="the"><h2>Dành cho nhà phát triển</h2><div class="hang-nut"><button class="nut phu" id="cd-kiem-thu">Chạy kiểm thử tự động</button></div></div>`;

    const $ = (s) => khung.querySelector(s);
    const layCD = () => ({ apiKey: $('#cd-key').value.trim(), model: $('#cd-model').value.trim() || 'gemini-flash-lite-latest', khoangCach: Math.max(0, Math.min(60, +$('#cd-gian').value || 0)), chiDungCoSan: $('#cd-tat').checked });
    $('#cd-hien').onclick = () => { const o = $('#cd-key'); o.type = o.type === 'password' ? 'text' : 'password'; $('#cd-hien').textContent = o.type === 'password' ? 'Hiện' : 'Ẩn'; };
    $('#cd-luu').onclick = () => { AI.luuCaiDat(layCD()); AI._datLai(); T.thongBao('Đã lưu cài đặt.'); };
    $('#cd-thu').onclick = async () => {
      AI.luuCaiDat(layCD()); AI._datLai();
      if (!AI.sanSang()) { $('#cd-kq').textContent = AI.trangThai() === 'tat' ? 'Em đang bật "Chỉ dùng câu hỏi có sẵn".' : 'Hãy nhập API key trước.'; return; }
      $('#cd-kq').textContent = 'Đang kiểm tra…';
      const kq = await AI.kiemTraKetNoi();
      $('#cd-kq').textContent = kq.chu; $('#cd-kq').className = kq.ok ? 'tot' : 'loi';
    };
    $('#cd-luu-ten').onclick = () => { HS.du.bietDanh = $('#cd-ten').value.trim(); HS.luu(); PTN.capNhatThanhTren(); T.thongBao('Đã lưu biệt danh.'); };
    $('#cd-xuat').onclick = () => HS.xuat();
    $('#cd-nhap').onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { if (HS.nhap(r.result)) { T.thongBao('Đã nhập hồ sơ.'); PTN.capNhatThanhTren(); PTN.caiDat.ve(khung); } else T.thongBao('File hồ sơ không hợp lệ.', 'loi'); };
      r.readAsText(f);
    };
    $('#cd-xoa').onclick = async () => {
      const ok = await T.hopThoai({ tieuDe: 'Xoá toàn bộ hồ sơ?', noiDung: '<p>Mọi điểm, lịch sử, huy hiệu sẽ mất. Em nên <b>Xuất hồ sơ</b> trước nếu muốn giữ lại.</p>', nut: [{ chu: 'Huỷ', giaTri: false }, { chu: 'Xoá', giaTri: true, chinh: true, nguyHiem: true }] });
      if (ok) { HS.xoa(); PTN.capNhatThanhTren(); T.thongBao('Đã xoá hồ sơ.'); location.hash = '#/'; }
    };
    const bat = $('#cd-bat-td'); if (bat) bat.onclick = () => { HS.batTrinhDien(); PTN.capNhatThanhTren(); T.thongBao('Đã bật chế độ trình diễn.'); location.hash = '#/'; };
    const tat = $('#cd-tat-td'); if (tat) tat.onclick = () => { HS.tatTrinhDien(); PTN.capNhatThanhTren(); T.thongBao('Đã về hồ sơ thật.'); PTN.caiDat.ve(khung); };
    $('#cd-kiem-thu').onclick = () => PTN.chayKiemThu(true);
  };
})();
