---
name: dung-clip-tiktok
description: Dựng clip dọc 1080x1920 cho TikTok từ video live và danh sách đoạn cắt, có phụ đề tô xanh từng từ, tiêu đề 2 dòng, nền hồng của kênh, ảnh động minh họa và chữ nhấn mạnh ở ý quan trọng. Dùng khi đã chọn được đoạn và cần ra tệp mp4, hoặc khi chị muốn sửa chữ, đổi đoạn, đổi màu của một clip đã dựng. Không chọn đoạn, không đăng.
---

# Dựng clip TikTok

**Vào:** video gốc quay dọc, lời thoại có mốc giờ (`chep-loi-live`), đoạn cắt đã chọn (`chon-doan-clip`), tiêu đề (`viet-mo-ta-tiktok`). **Ra:** một mp4 chờ chị duyệt.

## Các bước

1. **Chốt điểm cắt.** Mốc giờ của máy hay lệch vài phần mười giây, nên đặt điểm cắt vào khoảng lặng (`ffmpeg -af silencedetect=-35dB:0.2`). Bỏ từ đệm và câu lặp, giữ khoảng ba phần tư đoạn thô. Câu đầu tiên phải vào thẳng vấn đề: có câu hỏi của mẹ bằng giọng thật thì mở đầu bằng câu đó, để nguyên giọng, trên hình có nhãn "Câu hỏi của mẹ" (2 giây đầu là mặt người nói, sau đó là hình vẽ mẹ bế bé).
2. **Sửa chữ.** Phụ đề ghi đúng lời nói sau khi sửa từ máy nghe sai. Dấu phẩy là chỗ ngắt cụm phụ đề.

   **Chữ nhấn mạnh:** đặt ý quan trọng giữa hai dấu `*`, ví dụ `"nó *gục cái đầu* xuống dưới"`. Cụm đó hiện CHỮ HOA vàng, to và nảy lên. Chọn 8 đến 15 cụm mỗi clip, mỗi cụm 2 đến 4 từ, lấy đúng lời nói: từ khóa, con số, ý chốt. Nhấn nhiều quá thì không còn ý nào nổi. Không nhấn câu dọa hay câu còn cờ "Cần soát".
3. **Viết tệp cấu hình** `clip.json`:
   ```json
   {
     "dong1": "Bé hay ọc trớ sau bú",
     "dong2": "khi nào thì hết?",
     "doan": [[12.40, 18.92, "câu thứ nhất, có *ý quan trọng*"], [20.10, 27.55, "câu thứ hai"]],
     "the_cuoi": {"tieu_de": "Khi nào cần đưa bé đi khám?", "y": ["Dấu hiệu 1", "Dấu hiệu 2"], "giay": 6}
   }
   ```
   `giay` là số giây thẻ cuối đứng lại, bỏ trống là 5. `the_cuoi` không bắt buộc: chỉ thêm khi clip nói về triệu chứng hoặc bệnh, các ý phải có nguồn y khoa. Video người làm trên kênh không có thẻ này.
4. **Vẽ ảnh động** bằng skill `ve-anh-dong`, ra một thư mục ảnh. Chị yêu cầu clip nào cũng có, nên bản gửi chị duyệt phải là bản đã ghép ảnh động.
5. **Dựng** (cần ffmpeg):
   ```bash
   pip install pillow fonttools
   python scripts/dung_clip.py clip.json --video buoi.mp4 --loi buoi.json --font thu-muc-font --canh thu-muc-anh --ra clip-dong.mp4
   ```
   Thư mục font chứa `ClipSans.ttf` và `ClipSansIt.ttf` (Montserrat đậm và đậm nghiêng, đặt lại tên). Chị chưa cho biết tên font gốc của kênh; có rồi thì thay 2 tệp này.
6. **Thêm nhạc và hiệu ứng** bằng skill `them-am-thanh`. Script dựng ghi kèm `clip-dong.moc.json` cho skill đó đọc, nên để hai tệp cạnh nhau. Bản gửi chị là `clip-nhac.mp4`.
7. **Tự kiểm tra** trước khi gửi: xem khung hình ở giây đầu (phải là mặt người nói), giữa mỗi cảnh động, chỗ nối và cuối, xem chữ có tràn không, phụ đề có che miệng không (che thì tăng `--nang`, mất đỉnh đầu thì giảm); chép lời lại clip và so với phụ đề; độ dài 40 đến 70 giây; dưới 25 MB.

## Kiểu chữ

Mặc định là `mau-1`, mẫu của clip đăng ngày 29/12/2026, chị đã chọn giữ. Khung 1080x1920:

| Phần | `mau-1` (mặc định) | `kenh` (video cũ của kênh) |
|---|---|---|
| Phụ đề | 2 đến 3 từ, trắng viền đen, từ đang nói xanh, tâm y ≈ 1130 | như bên |
| Chữ nhấn mạnh | CHỮ HOA vàng #FFE637 viền tím đậm, to hơn phụ đề, nảy khi hiện | như bên |
| Dòng 1 | CHỮ HOA, xanh #1E90DB viền trắng, tâm y ≈ 1280 | viết thường, tâm y ≈ 1440 |
| Dòng 2 | CHỮ HOA, trắng nghiêng viền đen, tâm y ≈ 1400 | viết thường, không viền, nhỏ hơn, tâm y ≈ 1540 |
| Nền hồng #E561AC | bắt đầu y ≈ 1120, đậm hẳn y ≈ 1450 | bắt đầu y ≈ 1230, đậm hẳn y ≈ 1500 |

Script tự đổi sang chữ hoa, nên trong `clip.json` cứ viết như câu thường. Chỉ dùng `--kieu kenh` khi chị yêu cầu. Đổi màu nền bằng `--hong F57BC8`.

Gửi chị clip ngay trong luồng (không lưu vào máy chị), kèm chỗ nghe chưa chắc, giây cần nghe kỹ và các nhãn trên hình là chữ thêm. Gọi clip theo số ("clip 8"), không dùng mã. Chưa đăng gì.
