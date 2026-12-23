# Hán Ngữ HSK — Bánh Bao

Bản cập nhật nội dung dựa trên ứng dụng React/Vite hiện tại.

## Nội dung bổ sung trong bản này
- Giữ lại 3 bài HSK 1 ban đầu và bài xem trước HSK 2.
- Thêm HSK 1 bài 4–5: gia đình, ăn uống.
- Thêm HSK 2 bài 2–4: sinh hoạt hằng ngày, mua sắm, phương tiện đi lại.
- Thêm cấp độ HSK 3 với 3 bài: du lịch, sức khỏe, ngày lễ Trung Quốc.
- Mỗi bài mới có từ vựng, ngữ pháp, hội thoại, mini-game, đoạn đọc, pinyin, bản dịch, nghe giọng đọc trình duyệt và góc văn hóa.
- Từ vựng mới có thêm nghĩa tiếng Anh nhỏ bên dưới nghĩa tiếng Việt.
- Giữ nguyên localStorage keys và ID các bài cũ để không làm mất tiến độ đã lưu.

## Cập nhật trên GitHub
1. Giải nén file ZIP.
2. Mở repository GitHub của website.
3. Chọn **Add file → Upload files**.
4. Kéo các file/thư mục trong ZIP lên, giữ nguyên cấu trúc: `index.html`, `netlify.toml`, `package.json`, `vite.config.js`, `src/App.jsx`, `src/extraLessons.js`, `src/index.css`, `src/main.jsx`.
5. Chọn **Commit changes**. Netlify sẽ tự chạy deploy sau khi GitHub nhận commit.

Nếu GitHub hỏi ghi đè `src/App.jsx`, `package.json` hoặc file cấu hình, chọn thay thế bằng bản trong ZIP.

## Chạy thử trên máy
```bash
npm install
npm run dev
```

Lưu ý: đây là bản mở rộng nội dung khởi đầu, chưa phải bộ từ vựng đầy đủ 150/300/600 từ của HSK 2.0. Có thể tiếp tục bổ sung từng bài mà không cần làm lại website.
