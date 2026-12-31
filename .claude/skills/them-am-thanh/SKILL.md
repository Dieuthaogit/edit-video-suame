---
name: them-am-thanh
description: Thêm nhạc nền và tiếng hiệu ứng (bụp, vút, ting, lấp lánh, sột soạt...) vào clip TikTok đã dựng, đúng mức âm lượng chị đã chọn, tất cả tự tạo nên không vướng bản quyền. Dùng cho MỌI clip sau khi dựng, trước khi gửi chị duyệt, hoặc khi chị nói "thêm nhạc", "thêm hiệu ứng âm thanh", "nhạc to quá", "đổi nhạc". Chỉ làm âm thanh, không dựng hình, không đăng.
---

# Thêm nhạc nền và hiệu ứng

**Vào:** clip đã có ảnh động và chữ nhấn mạnh do `dung-clip-tiktok` dựng (`clip-dong.mp4` kèm `clip-dong.moc.json`). **Ra:** `clip-nhac.mp4`, là bản gửi chị duyệt và là bản đăng.

Chị yêu cầu từ 31/12/2026: clip nào cũng có nhạc nền, hiệu ứng âm thanh và chữ nhấn mạnh.

## Các bước

1. **Đặt tiếng** theo hình và lời, viết vào `tieng.json`:
   ```json
   {
     "nhip": 80, "giong": -2, "vong": 2,
     "tieng": [
       {"luc": 2.5, "loai": "bup", "to": 0.3},
       {"luc": 10.65, "loai": "um", "to": 0.45},
       {"luc": 24.8, "loai": "bup", "to": 0.38, "lech": 0.4}
     ]
   }
   ```
   `luc` là giây trong clip, `to` là độ to, `lech` từ -1 (trái) đến 1 (phải) theo chỗ hình hiện. `so` là tham số riêng của tiếng, `"nguoc": true` là phát ngược.

   | Loại | Hợp với |
   |---|---|
   | `bup` | nhãn, thẻ, hình bật ra |
   | `ting`, `nhan` | dấu tích, ý chốt |
   | `lap_lanh` | tim bay, bé vui, tin tốt |
   | `vut` | đổi hình trong cùng một cảnh |
   | `um` | bé gục, mệt, lo |
   | `truot_xuong` | rơi, giảm dần; `nguoc` thì thành đi lên |
   | `soat` | lá, rơm, gạch chữ (`so`: [giây, số tiếng]) |
   | `cach` | đếm, gõ, bước chân (`so`: [số lần, khoảng cách]) |
   | `xi`, `giat`, `chim` | rắn, giật mình, chim hót |

   Mỗi clip 15 đến 25 tiếng, đổi loại theo nội dung. Chị khen clip 4 vì tiếng "đa dạng và phù hợp", nên tiếng phải đúng với hình đang hiện, đừng rải một loại cho cả clip.

   Script tự thêm: tiếng vút khi vào và ra cảnh, tiếng ting nhẹ ở chữ nhấn mạnh, tiếng lấp lánh và bụp ở thẻ cuối. Không cần viết các tiếng này.
2. **Đổi điệu nhạc** cho mỗi clip một khác: `nhip` 76 đến 92 (chậm cho chuyện lo, nhanh cho chuyện vui), `giong` -4 đến 2, `vong` 0 đến 7 (chỗ bắt đầu của giai điệu).
3. **Trộn** (cần ffmpeg và numpy):
   ```bash
   python scripts/them_am_thanh.py clip-dong.mp4 --tieng tieng.json --ra clip-nhac.mp4
   ```
4. **Soát tiếng nói.** Chép lời lại cả hai bản bằng skill `chep-loi-live` rồi so. Bản có nhạc mất từ nào thì hạ tiếng ở đúng chỗ đó. Tiếng vút lúc ra cảnh hay che chữ cuối câu: thêm `"vut_ra": 0.03`. Vẫn mất chữ thì hạ cả clip, như clip 6 dùng `"nhac": 0.38, "hieu_ung": 0.36`.
5. **Gửi chị nghe.** Claude không nghe được, chỉ đo và chép lời, nên nói rõ như vậy và chỉ chị giây nào cần nghe kỹ.

## Mức âm lượng

Mặc định nhạc 0.45, hiệu ứng 0.45, nhạc tự nhỏ lại khi có tiếng nói. Ngày 31/12 chị nghe cả bản hạ nhạc cho giọng rõ hơn (đuôi `-ro`) rồi vẫn chọn mức này vì sinh động hơn, nên đừng tự hạ cho mọi clip. Chỉ hạ khi bước 4 cho thấy mất chữ, hoặc khi chị bảo.

Nhạc và tiếng đều do `scripts/amthanh.py` tạo bằng toán. Không ghép nhạc hay mẫu âm tải trên mạng, vì clip có thể bị TikTok tắt tiếng. Chị chọn thêm nhạc trong TikTok thì hai nhạc sẽ chồng nhau, nên nhắc chị.
