
# Website Thương hiệu cá nhân: ThS. Phạm Tất Thành (Giáo Thành)

Đây là mã nguồn cho website thương hiệu cá nhân của ThS. Phạm Tất Thành, được xây dựng bằng React, TypeScript và Tailwind CSS.

## Giới thiệu

Website này là một Single Page Application (SPA) được thiết kế để giới thiệu các sản phẩm, dịch vụ, và khóa học về Trí tuệ Nhân tạo (AI) trong giáo dục.

## Cấu trúc dự án

- `/index.html`: File HTML gốc.
- `/index.tsx`: Điểm vào của ứng dụng React.
- `/App.tsx`: Component gốc, chứa logic routing.
- `/components/`: Chứa các component tái sử dụng (Header, Footer, Card, v.v.).
- `/pages/`: Chứa các component tương ứng với mỗi trang (HomePage, AboutPage, v.v.).
- `/data/`: Chứa các file JSON làm cơ sở dữ liệu tĩnh cho website (sản phẩm, khóa học, bài viết).
- `/types.ts`: Định nghĩa các kiểu dữ liệu TypeScript.

## Hướng dẫn sử dụng

Dự án này được thiết kế để chạy mà không cần quá trình build phức tạp.

1.  **Mở trực tiếp:** Bạn có thể mở file `index.html` bằng trình duyệt để xem trang web. Tuy nhiên, do sử dụng ES Modules, cách tốt nhất là chạy nó thông qua một máy chủ web cục bộ.
2.  **Chạy với Live Server (Khuyến nghị):** Nếu bạn dùng Visual Studio Code, hãy cài đặt extension "Live Server", sau đó click chuột phải vào file `index.html` và chọn "Open with Live Server".

### Tùy biến Giao diện và Thương hiệu

- **Màu sắc và Font chữ:** Mở file `index.html`, tìm đến thẻ `<script>` chứa `tailwind.config`. Bạn có thể thay đổi các mã màu trong `theme.extend.colors` và font trong `theme.extend.fontFamily`.
- **Logo:** Mở file `/components/Header.tsx` và `/components/Footer.tsx` để thay đổi logo text "THANHPT | AI".

### Tùy biến Dữ liệu

Toàn bộ nội dung động của trang web (sản phẩm, khóa học, bài viết, feedback, FAQ...) được lưu trong các file `.json` trong thư mục `/data`.

- Để thay đổi sản phẩm, sửa file `/data/products.json`.
- Để thay đổi khóa học, sửa file `/data/courses.json`.
- Để thêm/sửa bài viết blog, sửa file `/data/posts.json`.
- Tương tự với các file JSON khác.

**Lưu ý:** Giữ nguyên cấu trúc (schema) của các đối tượng JSON để tránh làm vỡ giao diện. Các kiểu dữ liệu tương ứng được định nghĩa trong `/types.ts`.

## Tích hợp Form với Google Sheets

Các form liên hệ và đăng ký có thể được tích hợp để gửi dữ liệu trực tiếp vào Google Sheets bằng Google Apps Script.

**Bước 1: Tạo Google Sheet**

1.  Tạo một Google Sheet mới.
2.  Đặt tên cho các cột tương ứng với các trường trong form (ví dụ: `timestamp`, `name`, `email`, `phone`, `inquiry`, `message`).

**Bước 2: Tạo Google Apps Script**

1.  Trong Google Sheet, vào `Extensions` > `Apps Script`.
2.  Xóa hết code mặc định và dán đoạn mã sau vào:

```javascript
function doPost(e) {
  try {
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getSheetByName('Sheet1'); // Thay 'Sheet1' bằng tên sheet của bạn

    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var nextRow = sheet.getLastRow() + 1;

    var newRow = headers.map(function(header) {
      // Chuyển đổi payload từ string sang object
      var payload = JSON.parse(e.postData.contents);
      // Thêm timestamp tự động
      if (header === "timestamp") {
        return new Date();
      }
      return payload[header] || ""; // Trả về giá trị từ payload hoặc chuỗi rỗng
    });

    sheet.getRange(nextRow, 1, 1, newRow.length).setValues([newRow]);

    return ContentService
      .createTextOutput(JSON.stringify({ "result": "success", "row": nextRow }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (e) {
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "error", "error": e }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

**Bước 3: Deploy Script dưới dạng Web App**

1.  Lưu project Apps Script.
2.  Nhấn vào nút `Deploy` > `New deployment`.
3.  Chọn loại `Web app`.
4.  Trong phần `Who has access`, chọn `Anyone`.
5.  Nhấn `Deploy`.
6.  Sao chép **Web app URL**. Đây chính là endpoint của bạn.

**Bước 4: Cập nhật trong mã nguồn React**

1.  Mở file `/pages/ContactPage.tsx`.
2.  Tìm đến hàm `handleSubmit`.
3.  Bỏ comment dòng `const endpoint = '...';` và dán URL Web app của bạn vào.
4.  Bỏ comment hàm `submitToSheet` và tích hợp nó vào logic gửi form.

```typescript
// Ví dụ trong ContactPage.tsx
const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    const endpoint = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL'; // <-- DÁN URL CỦA BẠN VÀO ĐÂY

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            mode: 'no-cors', // Cần thiết khi gọi từ client-side tới Google Apps Script
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', inquiry: 'Tư vấn khóa học', message: '' });
    } catch (error) {
        console.error('Error submitting to Google Sheets:', error);
        setStatus('error');
    }
};
```
**Lưu ý quan trọng:** Do giới hạn của `fetch` với `mode: 'no-cors'`, bạn sẽ không nhận được phản hồi chi tiết từ server. Tuy nhiên, dữ liệu vẫn sẽ được gửi đi thành công.

## Gợi ý Deploy

Bạn có thể deploy website này lên các nền tảng hosting cho site tĩnh một cách dễ dàng.
Do đây là một dự án React chưa được build, để deploy lên các nền tảng như Netlify, Vercel, hoặc GitHub Pages, bạn cần thêm một bước build:

1.  Cài đặt `vite`: `npm install -g vite`
2.  Chạy `vite build` trong thư mục gốc của dự án.
3.  Thư mục `dist` được tạo ra sẽ chứa các file tĩnh đã được tối ưu hóa.
4.  Deploy nội dung của thư mục `dist` lên nền tảng bạn chọn.

---
*Mã nguồn được tạo bởi Gemini App Builder.*
