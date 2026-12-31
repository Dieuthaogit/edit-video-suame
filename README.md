# edit-video-suame

Quy trình biến livestream tư vấn sữa mẹ thành clip TikTok khoảng 1 phút, chia thành 8 skill cho Claude, mỗi skill một việc.

| Thứ tự | Skill | Việc |
|---|---|---|
| 1 | [`chep-loi-live`](.claude/skills/chep-loi-live/SKILL.md) | Video live thành lời thoại có mốc giờ |
| 2 | [`chon-doan-clip`](.claude/skills/chon-doan-clip/SKILL.md) | Lời thoại thành danh sách đoạn đáng cắt, đã lọc riêng tư và y khoa |
| 3 | [`viet-mo-ta-tiktok`](.claude/skills/viet-mo-ta-tiktok/SKILL.md) | Tiêu đề 2 dòng và mô tả bài |
| 4 | [`ve-anh-dong`](.claude/skills/ve-anh-dong/SKILL.md) | Vẽ ảnh động minh họa khớp theo lời, clip nào cũng có |
| 5 | [`dung-clip-tiktok`](.claude/skills/dung-clip-tiktok/SKILL.md) | Dựng mp4 dọc, phụ đề, nền hồng, ghép ảnh động, chữ nhấn mạnh |
| 6 | [`them-am-thanh`](.claude/skills/them-am-thanh/SKILL.md) | Nhạc nền và tiếng hiệu ứng, tự tạo nên không vướng bản quyền |
| 7 | [`dang-clip-tiktok`](.claude/skills/dang-clip-tiktok/SKILL.md) | Đăng clip đã được duyệt, 10:00 sáng mỗi ngày |
| 8 | [`xem-hieu-qua-tiktok`](.claude/skills/xem-hieu-qua-tiktok/SKILL.md) | 3 ngày một lần: top 3 và bài học |

Muốn chạy liền cả 8 bước trong một lượt thì dùng agent [`chay-clip-tiktok`](.claude/agents/chay-clip-tiktok.md): nhắn "chạy một lượt clip TikTok". Agent chỉ được cấp công cụ đọc, nên không ghi Sheet, không gửi, không đăng. Agent trả về một báo cáo: khẩn, việc cần xử lý, tóm tắt, dòng chờ duyệt, cần hỏi.

Ngoài 8 bước trên, skill [`ve-quy-trinh`](.claude/skills/ve-quy-trinh/SKILL.md) vẽ và cập nhật sơ đồ quy trình thành artifact có link cố định: nhắn "cập nhật quy trình".

Repo này công khai: không đưa video gốc, lời thoại, tên hay chuyện của các mẹ lên đây.
