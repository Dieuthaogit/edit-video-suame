---
name: dang-clip-tiktok
description: Đăng một clip chị ĐÃ DUYỆT lên TikTok @dzuhuong.easysuame qua Windsor, hoặc chuẩn bị để chị hẹn giờ trên TikTok Studio. Dùng khi chị nói "đăng clip này", "ok đăng đi", hoặc khi đến giờ đăng theo lịch. Không dùng để dựng hay sửa clip.
---

# Đăng clip TikTok

Bài đăng lên là công khai ngay và không rút lại trọn vẹn được, nên làm đủ phần kiểm tra trước.

## Kiểm tra trước khi đăng

1. **Chị đã duyệt đúng clip này và đúng mô tả này.** Lời duyệt phải là tin nhắn của chị. Duyệt clip A không phải là duyệt clip B; sửa clip sau khi duyệt thì hỏi lại.
2. **Chưa đăng lần nào.** Xem `get_action_history` của Windsor (connector `tiktok_organic`) và số liệu bài mới nhất. Trùng mô tả hoặc trùng clip thì dừng, trừ khi chính chị bảo đăng lại bản mới.
3. **Tệp đúng chuẩn:** `ffprobe` cho ra 1080x1920, h264 + aac, 3 đến 600 giây, dưới 25 MB để tải nhanh.
4. **Đúng tệp chị đã duyệt**, đối chiếu tên tệp trong tin duyệt hoặc bộ nhớ dự án, có mã md5 thì so cả mã. Từ clip 4 là bản có ảnh động, nhạc và chữ nhấn mạnh (đuôi `-nhac`). Không đăng nhầm bản nháp `-dong` hay bản `-ro` chị không chọn. Clip mới thiếu nhạc hay ảnh động thì làm tiếp rồi gửi chị duyệt lại.
5. **Mô tả** đúng khuôn trong skill `viet-mo-ta-tiktok`.

Thiếu một mục thì không đăng, báo chị mục đó.

## Giờ đăng

Mỗi ngày 1 clip, 10:00 sáng giờ Việt Nam (03:00 UTC). Bộ nhớ dự án ghi giờ khác thì theo bộ nhớ. Chị duyệt clip nào thì hẹn clip đó vào ngày trống kế tiếp, bằng lịch hẹn của Claude, rồi báo chị ngày giờ. Trong lời hẹn ghi rõ tên tệp và mã md5, mô tả và tin duyệt của chị, vì lúc lịch chạy có thể không còn ngữ cảnh.

Lịch chạy trễ nhưng vẫn trong ngày thì kiểm tra trùng rồi đăng luôn, chị đã dặn cứ tự đăng như lịch. Trễ sang ngày khác thì hỏi chị, để không có 2 clip một ngày.

## Đăng qua Windsor

Windsor cần link tải thẳng, công khai. Link Google Drive không dùng được. Repo này đang công khai nên dùng làm chỗ để tạm, và chỉ với clip thành phẩm đã duyệt.

1. Đưa clip vào `clips/` trên nhánh đang làm, đẩy lên, lấy link `raw.githubusercontent.com` theo mã commit.
2. Mở thử link, chắc chắn trả về đúng dung lượng tệp.
3. Gọi `tiktok_organic_create_video_post` với `video_url` và `caption`. Windsor đăng ngay, không có hẹn giờ, nên gọi đúng giờ muốn đăng.
4. Gỡ tệp khỏi nhánh bằng một commit mới. Lịch sử nhánh vẫn còn bản cũ, nhắc chị xóa nhánh khi tiện.

Nếu lệnh đăng báo lỗi hoặc hết giờ chờ, **kiểm tra lịch sử và kênh trước khi thử lại**, vì bài có thể đã lên và gọi lại sẽ đăng trùng.

## Khi không có Windsor

Gửi chị tệp clip, mô tả để dán, và ngày giờ. Chị hẹn giờ trên https://www.tiktok.com/tiktokstudio/upload (trước tối đa 30 ngày). Clip đã có nhạc sẵn, nên nhắc chị không cần chọn thêm nhạc trong TikTok.

## Sau khi đăng

Windsor không trả link bài, và số liệu có thể chậm nên chưa thấy bài ngay. Báo chị theo đúng những gì đã thấy ("Windsor báo thành công") và nhờ chị mở TikTok xem bài đã hiện chưa: đã đăng clip nào, lúc mấy giờ (giờ Việt Nam). Windsor không xóa được bài, nên khi đăng lại bản mới thì nhờ chị tự xóa bản cũ. Không đưa video gốc hay lời thoại lên repo.
