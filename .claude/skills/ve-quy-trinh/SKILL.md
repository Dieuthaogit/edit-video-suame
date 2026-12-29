---
name: ve-quy-trinh
description: Vẽ hoặc cập nhật sơ đồ quy trình của một dự án theo mẫu của chị Thảo, lưu thành artifact có link cố định. Dùng khi chị nói "vẽ quy trình", "sơ đồ các bước", "cập nhật quy trình", hoặc khi cách làm vừa đổi so với sơ đồ đã lưu.
---

# Vẽ và cập nhật sơ đồ quy trình

Mỗi quy trình có đúng MỘT artifact, tên luôn bắt đầu bằng "Quy trình: " để chị dễ tìm. Khi quy trình đổi thì cập nhật vào artifact cũ, link giữ nguyên. Không tạo bản mới, không chỉ vẽ trong khung chat.

## 1. Tìm sơ đồ đã có

Gọi `list_artifacts` với query "Quy trình", và xem bộ nhớ dự án có ghi link không.
- Đã có sơ đồ của quy trình này: làm phần "Cập nhật".
- Chưa có: làm phần "Vẽ mới".
- Có hai sơ đồ đều có thể đúng: hỏi chị một câu, kèm hai link.

## 2. Gom thông tin thật

Đọc bộ nhớ, tài liệu, skill và lịch chạy của dự án. Mỗi ô phải đúng với việc đang làm thật:
- Giờ chạy lấy từ lịch đã đặt. Việc mới dự kiến thì ghi rõ "Dự kiến ..., chưa đặt lịch".
- Bước nào cần chị duyệt thì phải có ô "chị làm" riêng ngay trước bước đó.
- Không đưa tên khách, số điện thoại, số tài khoản, mật khẩu vào sơ đồ.
- Ảnh mẫu của dự án khác chỉ dùng để lấy kiểu vẽ, không chép nội dung sang.

## 3. Quy ước của mẫu

Đọc từ trên xuống: nguồn đầu vào, các bước, nơi lưu, khung lịch chạy.

| loai | Dùng cho | Hình |
|---|---|---|
| `nguon` | Đầu vào, ở hàng đầu | Xám |
| `claude` | Việc Claude làm, có đánh số | Xanh, góc bo |
| `nguoi` | Việc chị hoặc người khác làm, không đánh số | Cam, viên thuốc |
| `luu` | Nơi lưu kết quả, ở hàng cuối | Tím, nên có `link` |
| `nhan` | Chữ trên đường đi thẳng, đặt giữa hai ô | Không khung |

- Mỗi hàng 1 đến 3 ô. Hai việc cùng lúc thì đặt cùng hàng, đánh số 2a, 2b.
- `ten` tối đa khoảng 40 chữ cái, bắt đầu bằng động từ. `phu` một dòng, khoảng 45 chữ cái: giờ, nơi làm hoặc điều kiện.
- Toàn sơ đồ khoảng 6 đến 14 hàng. Dài hơn thì gộp bước hoặc tách thành hai quy trình.
- Hai hàng nối thẳng từng cột (việc A chỉ sang người A): thêm `"thang": true` ở ô ĐẦU của hàng trên, hai hàng phải cùng số ô.
- Có người khác ngoài chị thì đổi chú thích `nguoi` thành "Người làm" và ghi rõ vai trò trong ô.
- Tiếng Việt, xưng "em", gọi "chị". Không emoji.

## 4. Vẽ mới

1. Chép [`khuon.html`](khuon.html) ra thư mục tạm thành `index.html`. Chỉ đổi khối JSON `du-lieu`, thẻ `<title>` và `claude:search`. Mũi tên và xuống dòng do khuôn tự tính, không cần tính tọa độ.
2. Chụp thử ở bề ngang 820 và 375 nếu có trình duyệt. Kiểm: không lỗi script, không tràn chữ, mũi tên đúng ô.
3. Lưu bằng `publish_files` (không có thì `publish_version`), title "Quy trình: <tên ngắn>", icon "flowchart". Artifact mặc định chỉ chị xem được.
4. Ghim bằng `pin_artifact` nếu có công cụ này.
5. Ghi link vào bộ nhớ dự án. Không ghi link lên repo công khai.

## 5. Cập nhật

1. `read_artifact` để lấy bản đang dùng và version. Không dựa vào bản sao cũ trong máy.
2. So với cách làm thật hiện nay, chỉ sửa ô nào đã đổi. Đánh số lại nếu thêm hoặc bớt bước.
3. Thêm một dòng vào ĐẦU `lichSu`: `["ngày/tháng/năm", "đổi gì, vì sao"]`. Ngày "Cập nhật" tự lấy từ dòng này. Giữ các dòng cũ.
4. Lưu bằng `edit_version` với đúng slug và base_version, để link không đổi.
5. Muốn đổi kiểu vẽ (màu, chữ) thì hỏi chị có đổi luôn mẫu chung không. Có thì sửa `khuon.html`.

## 6. Báo chị

Một tin ngắn: link, ô nào mới hoặc đã đổi, bước nào trên sơ đồ chưa chạy thật. Ghi 1 dòng nhật ký theo quy tắc second-brain của chị.
