---
name: chep-loi-live
description: Chép lời một buổi livestream sữa mẹ thành lời thoại có mốc giờ từng từ. Dùng khi cần lời thoại để cắt clip, khi chị nói "chép lời", "lấy transcript", "nghe video này", hoặc khi có video live mới mà chưa có tệp lời thoại. Chỉ chép lời, không chọn đoạn, không dựng.
---

# Chép lời livestream

**Vào:** một tệp video trên đĩa. **Ra:** `<tên buổi>.json`, mỗi câu có giờ bắt đầu, giờ kết thúc và mốc từng từ.

Lời thoại Google Drive tạo sẵn không có mốc giờ và hay thiếu, nên không đủ để cắt hay để kết luận buổi đó được mấy clip. Buổi nào định cắt cũng phải chép lại cả buổi.

## Các bước

1. **Lấy video về.** Video live nặng 400 MB đến 1,3 GB nên bộ nối Google Drive không tải được. Dùng bộ nối để tìm mã tệp, rồi tải thẳng:
   ```bash
   mkdir -p /tmp/live && curl -fL --retry 3 -C - -o /tmp/live/buoi.mp4 "https://drive.usercontent.google.com/download?id=MA_TEP&export=download&confirm=t"
   ffprobe -v error -show_entries format=duration,size /tmp/live/buoi.mp4
   ```
   `ffprobe` báo lỗi thì thường là đã tải nhầm trang báo lỗi của Google: tệp chưa chia sẻ dạng "ai có link", hoặc hết lượt tải trong ngày. Khi đó báo chị, đừng tự đổi quyền chia sẻ. Để video ở `/tmp`, dùng xong thì xóa. Không cần nhờ chị lưu về máy hay tách tệp.
2. **Chuẩn bị mô hình** (một lần cho mỗi máy, khoảng 1,6 GB):
   ```bash
   pip install faster-whisper torch transformers
   python scripts/chuyen_mo_hinh.py --thu-muc mo-hinh
   ```
   Bản đã chuyển sang int8 nhanh gấp nhiều lần Whisper gốc trên máy không có card đồ họa.
3. **Chép lời:**
   ```bash
   python scripts/chep_loi.py buoi.mp4 --mo-hinh mo-hinh/ct2 --ra buoi.json --goi-y "ọc trớ, khớp ngậm, tắc tia"
   ```
   Buổi dài trên 30 phút thì chạy từng nửa bằng `--tu` và `--den` (máy 4 nhân chép 32 phút hết khoảng 9 phút), rồi ghép lại theo mốc giờ.
   `--goi-y` là các từ chuyên môn dự kiến có trong buổi. Thêm `--tu 390 --den 465` để chép kỹ lại riêng một đoạn sắp cắt.
4. **Soát từ hay sai.** Máy thường nghe nhầm: ọc trớ, sơ sinh, ti mẹ, bú mẹ (thành "bố mẹ"), giấc ngủ REM, melatonin, oxytocin. Máy cũng hay tự thêm câu chào như "hẹn gặp lại các bạn trong những video tiếp theo" ở chỗ im lặng; script đã bỏ phần lớn, thấy sót thì xóa. Chỗ nghe không chắc thì ghi lại cho chị nghe, không tự đoán.
5. **Cất lời thoại.** Script ghi thêm bản chữ gọn `buoi.txt`. Chép tệp này vào `/mnt/project-files/loi-thoai/` cùng bản `.json`, và thêm một dòng vào `muc-luc.txt` ở đó, để agent `chay-clip-tiktok` tìm được.

## Riêng tư

Lời thoại có tên và chuyện riêng của các mẹ tham dự. Chỉ để trong thư mục dự án, không đưa lên GitHub, không chép vào skill hay mô tả bài.

## Xong khi

Giờ kết thúc của câu cuối gần bằng độ dài video, và không có khoảng trống trên 30 giây mà không giải thích được (chị nghỉ, mở mic cho các mẹ).
