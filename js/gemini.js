/* =========================================================
   KẾT NỐI GEMINI API (gói miễn phí)
   - API key và tên model do người dùng nhập ở trang Cài đặt (khoá riêng 'caiDatAI')
   - Hàng đợi: mỗi lúc 1 yêu cầu, cách nhau tối thiểu N giây
   - Lỗi 429 (hết lượt) -> tạm nghỉ, chương trình tự dùng câu hỏi có sẵn
   ========================================================= */
(function () {
  const T = PTN.tienIch;
  const AI = (PTN.ai = {});
  const KHOA = 'caiDatAI';
  const MAC_DINH = { apiKey: '', model: 'gemini-flash-lite-latest', khoangCach: 8, chiDungCoSan: false };

  AI.caiDat = () => Object.assign({}, MAC_DINH, T.luuTru.doc(KHOA, {}));
  AI.luuCaiDat = (cd) => { T.luuTru.ghi(KHOA, Object.assign(AI.caiDat(), cd)); AI.baoDoi(); };

  // Trạng thái nội bộ
  let lanGoiCuoi = 0, tamNghiDen = 0, dem429 = 0, ngay429 = '', tatHetBuoi = false;
  let hangDoi = Promise.resolve();

  // 'san_sang' | 'chua_cai' | 'tam_nghi' | 'tat'
  AI.trangThai = () => {
    const cd = AI.caiDat();
    if (cd.chiDungCoSan) return 'tat';
    if (!cd.apiKey || !cd.model) return 'chua_cai';
    if (tatHetBuoi || Date.now() < tamNghiDen) return 'tam_nghi';
    return 'san_sang';
  };
  AI.sanSang = () => AI.trangThai() === 'san_sang';
  AI.baoDoi = () => PTN.capNhatThanhTren && PTN.capNhatThanhTren();

  // Lỗi có thông điệp thân thiện cho học sinh
  function LoiAI(thongDiep, ma) { this.thongDiep = thongDiep; this.ma = ma; this.message = thongDiep; }

  const cho = (ms) => new Promise((r) => setTimeout(r, ms));

  // Bóc JSON từ chữ AI trả về (có thể bị bọc trong ```json ... ```)
  AI.bocJSON = (chu) => {
    let s = String(chu || '').trim();
    const m = s.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (m) s = m[1].trim();
    return JSON.parse(s);
  };

  async function goiMotLan({ heThong, yeuCau, schema, nhietDo }) {
    const cd = AI.caiDat();
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(cd.model) + ':generateContent';
    const than = {
      contents: [{ role: 'user', parts: [{ text: yeuCau }] }],
      generationConfig: { temperature: nhietDo == null ? 0.8 : nhietDo, responseMimeType: 'application/json' }
    };
    if (heThong) than.systemInstruction = { parts: [{ text: heThong }] };
    if (schema) than.generationConfig.responseSchema = schema;
    const huy = new AbortController();
    const hen = setTimeout(() => huy.abort(), 25000);
    let tl;
    try {
      tl = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': cd.apiKey }, body: JSON.stringify(than), signal: huy.signal });
    } catch (e) {
      throw new LoiAI(e.name === 'AbortError' ? 'AI trả lời quá lâu.' : 'Không kết nối được mạng.', 'mang');
    } finally { clearTimeout(hen); }
    if (!tl.ok) {
      let chiTiet = ''; try { chiTiet = JSON.stringify((await tl.json()).error || {}); } catch (e) {}
      console.warn('[Gemini] Lỗi HTTP', tl.status, chiTiet.slice(0, 300));
      if (tl.status === 429) throw new LoiAI('AI đang nghỉ vì hết lượt miễn phí.', 429);
      if (tl.status === 401 || tl.status === 403) throw new LoiAI('API key không hợp lệ.', 403);
      if (tl.status === 404) throw new LoiAI('Không tìm thấy model, hãy đổi tên model trong Cài đặt.', 404);
      if (tl.status === 400) throw new LoiAI('Tên model hoặc yêu cầu chưa đúng, kiểm tra Cài đặt.', 400);
      throw new LoiAI('Máy chủ AI đang bận.', 'may_chu');
    }
    const json = await tl.json();
    const chu = json && json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts && json.candidates[0].content.parts.map((p) => p.text || '').join('');
    if (!chu) throw new LoiAI('AI không trả về nội dung.', 'rong');
    try { return AI.bocJSON(chu); } catch (e) { throw new LoiAI('AI trả về sai định dạng.', 'dinh_dang'); }
  }

  // Hàm gọi chung, có hàng đợi, giãn cách, thử lại 1 lần với lỗi mạng/máy chủ
  AI.goi = (tham) => {
    const viec = hangDoi.then(async () => {
      if (!AI.sanSang()) throw new LoiAI('AI chưa sẵn sàng.', 'chua_san_sang');
      const gian = AI.caiDat().khoangCach * 1000 - (Date.now() - lanGoiCuoi);
      if (gian > 0) await cho(gian);
      PTN.hoSo.du.thongKeAI.soLanGoi++;
      lanGoiCuoi = Date.now();
      try {
        return await goiMotLan(tham);
      } catch (e) {
        if (e.ma === 429) {
          const hn = T.homNay(); if (ngay429 !== hn) { ngay429 = hn; dem429 = 0; }
          dem429++; tamNghiDen = Date.now() + 60000; if (dem429 >= 3) tatHetBuoi = true;
          AI.baoDoi(); setTimeout(AI.baoDoi, 61000);
          throw e;
        }
        if (e.ma === 'mang' || e.ma === 'may_chu') {
          await cho(3000); lanGoiCuoi = Date.now();
          return await goiMotLan(tham);
        }
        throw e;
      }
    });
    hangDoi = viec.catch(() => {}); // lỗi của việc này không làm hỏng việc sau
    return viec;
  };

  AI.kiemTraKetNoi = async () => {
    try {
      const kq = await AI.goi({ yeuCau: 'Trả về JSON {"ok": true}', schema: { type: 'OBJECT', properties: { ok: { type: 'BOOLEAN' } }, required: ['ok'] }, nhietDo: 0 });
      return kq && kq.ok ? { ok: true, chu: 'Kết nối thành công! AI đã sẵn sàng.' } : { ok: false, chu: 'AI trả lời nhưng không đúng định dạng.' };
    } catch (e) { return { ok: false, chu: e.thongDiep || 'Không kết nối được.' }; }
  };

  // Dùng trong kiểm thử: đặt lại trạng thái tạm nghỉ
  AI._datLai = () => { tamNghiDen = 0; tatHetBuoi = false; dem429 = 0; lanGoiCuoi = 0; };
})();
