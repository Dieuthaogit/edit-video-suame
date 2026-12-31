---
name: ve-anh-dong
description: Vẽ ảnh động minh họa cho clip TikTok (hình phẳng, nền pastel, mẹ, bé, bác sĩ, nhãn chữ) chạy khớp theo lời nói, để skill dung-clip-tiktok ghép vào clip. Dùng cho MỌI clip trước khi dựng bản gửi chị duyệt, hoặc khi chị nói "thêm ảnh động", "vẽ minh họa", "sửa hình trong clip". Chỉ vẽ hình, không dựng, không đăng.
---

# Vẽ ảnh động minh họa

**Vào:** `clip.json` đã chốt đoạn cắt (skill `dung-clip-tiktok`, bước 1 đến 3). **Ra:** thư mục ảnh PNG kèm `canh.json`, để ghép bằng `--canh`.

Chị yêu cầu từ 31/12/2026: clip nào cũng có ảnh động, theo kiểu "bản 1" (hình phẳng, màu pastel, không viền).

## Chọn cảnh

- 4 đến 6 cảnh mỗi clip, mỗi cảnh 3 đến 8 giây, cộng lại khoảng một nửa phần nói. Xen với mặt người nói, vì mẹ xem kênh là vì người tư vấn.
- Giây đầu luôn là mặt người nói. Thẻ cuối không có cảnh.
- Đặt cảnh vào chỗ lời nói có hình: tình huống, các bước, so sánh, điều xảy ra trong cơ thể. Câu chuyển ý thì để mặt người nói.
- Cắt cảnh vào ranh giới câu, và cho hình bật đúng lúc từ đó được nói.
- Nhãn 2 đến 5 từ, lấy từ lời nói. Nhãn nào là chữ thêm vào thì ghi lại để báo chị.
- Hình phải đúng y khoa: bé ngủ thì nằm ngửa, bé nằm sấp thì đang thức và có mẹ bên cạnh. Không vẽ điều người tư vấn không nói.
- Tự vẽ. Video mẫu của kênh khác chỉ để học kiểu, không lấy hình.

## Các bước

1. **Viết cảnh.** Chép `mau-canh.js` thành `canh-<tên clip>.js` rồi sửa. Hình có sẵn nằm trong `scripts/hinh.js`:

   | Nhóm | Hàm |
   |---|---|
   | Người | `me` (mẹ, `bong:true` là bế con), `be`, `besap` (bé nằm, lẫy, ngóc đầu), `bs` (bác sĩ), `thai`, `ngu`, `nguoi` (chạy, yoga) |
   | Chữ | `nhan` (nhãn bo tròn), `the` (thẻ), `chu`, `hoi` (dấu hỏi), `tich` (dấu tích) |
   | Nền | `nen`, `song` (sóng che gấu áo), `tham`, `matroi`, `trang_`, `rom`, `buico` |
   | Vật | `tim`, `giot`, `tuyen` (tuyến sữa), `nao`, `hoa`, `chim`, `khi`, `ran`, `bocap`, `ret`, `ta_`, `not_` |

   Khung vẽ rộng 1080, cao 1600. Từ y khoảng 1090 trở xuống là phụ đề, tiêu đề và nền hồng, nên nhãn và mặt người để trên y = 1040.
2. **Xem thử** vài giây trước khi vẽ hết (cần Node và Playwright):
   ```bash
   node scripts/ve_canh.js canh-ten.js --clip clip.json --font thu-muc-font --ra anh --xem 2.5,7,13
   ```
   Mở từng ảnh xem: chữ có dính nhau hay tràn không, hình có che nhau không.
3. **Vẽ thật:** bỏ `--xem`. Script tính giờ theo `clip.json`, báo lỗi khi cảnh chồng nhau hoặc dài quá phần nói, và nhắc khi cảnh chiếm hơn 60%.
4. **Giao cho `dung-clip-tiktok`** ghép bằng `--canh anh`. Ghi lại giây mỗi nhãn, mỗi hình bật ra, vì skill `them-am-thanh` đặt tiếng theo các mốc đó. Đổi đoạn cắt trong `clip.json` thì phải vẽ lại, vì mốc giờ đã dịch.

Hình mới vẽ mà dùng lại được thì chép thêm vào `scripts/hinh.js`. Tệp cảnh của từng clip để ở `/mnt/project-files/clip-thu/ma-dung/hinh-dong/`, không đưa lên repo.
