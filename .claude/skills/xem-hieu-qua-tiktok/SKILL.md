---
name: xem-hieu-qua-tiktok
description: Xếp hạng video TikTok của kênh theo mức tương tác, chọn 3 bài tốt nhất và rút ra một điều cần đổi cho đợt clip sau. Dùng theo lịch 3 ngày một lần, hoặc khi chị hỏi "bài nào hiệu quả", "kênh dạo này sao", "nên làm chủ đề gì tiếp". Chỉ đọc số liệu.
---

# Xem hiệu quả TikTok

**Vào:** số liệu video của kênh. **Ra:** top 3, bài học và một thay đổi cho đợt sau.

## Lấy số liệu

Gọi Windsor `get_data`, connector `tiktok_organic`, các cột: `video_id, video_create_datetime, video_caption, video_duration, video_views_count, video_likes, video_comments, video_shares, video_favorites, video_full_watched_rate`.

Bản dùng thử chỉ cho xem video đăng trong 30 ngày gần nhất. Cần video cũ hơn thì đọc trang kênh công khai trong trình duyệt. Trang có thể báo lỗi, bấm Refresh một lần; vẫn lỗi thì dừng và báo chị.

## Xếp hạng

Lưu số liệu thành JSON rồi chạy:
```bash
python scripts/xep_hang.py so-lieu.json
```
Điểm = (thích + 2 × bình luận + 3 × lưu + 3 × chia sẻ) / lượt xem. Lưu và chia sẻ nặng điểm hơn vì cho thấy mẹ thấy có ích. Video dưới 200 lượt xem hoặc chưa đủ 48 giờ thì để kỳ sau, vì tỷ lệ chưa ổn định.

Điểm này đo mức tương tác, không đo độ lan rộng. Một bài rất nhiều lượt xem có thể không vào top 3, nên luôn ghi thêm bài nhiều lượt xem nhất.

## Rút kinh nghiệm

So top 3 với nhóm cuối: chủ đề, câu mở đầu, độ dài, giờ đăng. Đề xuất **một** thay đổi cho đợt sau; đổi nhiều thứ cùng lúc thì không biết điều gì có tác dụng. Dưới 5 video đủ điều kiện thì nói thẳng là chưa đủ để kết luận.

## Kết quả

| Hạng | Tiêu đề | Lượt xem | Điểm | Vì sao tốt |
|---|---|---|---|---|

Rồi 1 câu bài học và 1 thay đổi chờ chị đồng ý.
