---
name: dang-clip-tiktok
description: Đăng một clip chị ĐÃ DUYỆT lên TikTok @dzuhuong.easysuame qua Windsor, hoặc chuẩn bị để chị hẹn giờ trên TikTok Studio. Dùng khi chị nói "đăng clip này", "ok đăng đi", hoặc khi đến giờ đăng theo lịch. Không dùng để dựng hay sửa clip.
---

# Đăng clip TikTok

Bài đăng lên là công khai ngay và không rút lại trọn vẹn được, nên làm đủ phần kiểm tra trước.

## Kiểm tra trước khi đăng

1. **Chị đã duyệt đúng clip này và đúng mô tả này.** Lời duyệt phải là tin nhắn của chị. Duyệt clip A không phải là duyệt clip B; sửa clip sau khi duyệt thì hỏi lại.
2. **Chưa đăng lần nào.** Xem `get_action_history` của Windsor (connector `tiktok_organic`) và số liệu bài mới nhất. Trùng mô tả hoặc trùng clip thì dừng.
3. **Tệp đúng chuẩn:** `ffprobe` cho ra 1080x1920, h264 + aac, 3 đến 600 giây, dưới 25 MB để tải nhanh.
4. **Mô tả** đúng khuôn trong skill `viet-mo-ta-tiktok`.

Thiếu một mục thì không đăng, báo chị mục đó.

## Đăng qua Windsor

Windsor cần link tải thẳng, công khai. Link Google Drive không dùng được. Repo này đang công khai nên dùng làm chỗ để tạm, và chỉ với clip thành phẩm đã duyệt.

1. Đưa clip vào `clips/` trên nhánh đang làm, đẩy lên, lấy link `raw.githubusercontent.com` theo mã commit.
2. Mở thử link, chắc chắn trả về đúng dung lượng tệp.
3. Gọi `tiktok_organic_create_video_post` với `video_url` và `caption`. Windsor đăng ngay, không có hẹn giờ, nên gọi đúng giờ muốn đăng.
4. Gỡ tệp khỏi nhánh bằng một commit mới. Lịch sử nhánh vẫn còn bản cũ, nhắc chị xóa nhánh khi tiện.

Nếu lệnh đăng báo lỗi hoặc hết giờ chờ, **kiểm tra lịch sử và kênh trước khi thử lại**, vì bài có thể đã lên và gọi lại sẽ đăng trùng.

## Khi không có Windsor

Gửi chị tệp clip, mô tả để dán, và ngày giờ. Chị hẹn giờ trên https://www.tiktok.com/tiktokstudio/upload (trước tối đa 30 ngày). Cách này cũng cho chọn nhạc nền trong TikTok, điều Windsor không làm được.

## Sau khi đăng

Windsor không trả link bài. Vài phút sau đọc lại số liệu để thấy bài mới, rồi báo chị: đã đăng clip nào, lúc mấy giờ (giờ Việt Nam). Không đưa video gốc hay lời thoại lên repo.
