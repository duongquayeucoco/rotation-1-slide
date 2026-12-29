# Haiku mascot

Component HTML dùng lại được, không cần thư viện hay build. Giữ file `components/haiku-mascot.js` và ảnh `assets/claude-mark.png` cùng cấu trúc thư mục.

```html
<script src="components/haiku-mascot.js" defer></script>
<haiku-mascot pose="wave" style="width:280px;height:320px"></haiku-mascot>
```

| pose | Chuyển động |
| --- | --- |
| wave | Vẫy tay chào |
| run | Chạy tại chỗ, tay chân luân phiên, tia sét và vệt tốc độ |
| nod | Mắt nhắm, chống cằm và gật gù |
| talk | Miệng nói, tay cử động, chat đổi chữ |
| ask | Đặt câu hỏi, đưa tay về người đối diện; không có chữ chat mặc định |

- Đặt kích thước bằng CSS; nhân vật luôn giữ tỉ lệ và nằm trong khung.
- Thêm thuộc tính `paused` để dừng tại tư thế hiện tại; bỏ thuộc tính để chạy tiếp.
- `head-src="..."` thay đường dẫn ảnh hoa nếu chuyển thư mục. Ảnh thay thế cần cùng hệ tọa độ 1541 × 1021.
- Các biến CSS: `--haiku-body`, `--haiku-ink`, `--haiku-gold`.
- Tự dừng khi ra khỏi màn hình; tôn trọng thiết lập giảm chuyển động của hệ điều hành.
- Mặt và hoa dùng chung hệ tọa độ; mọi tay/chân bắt đầu tại khớp nối của thân.
- Mở `components/preview.html` để xem cả bốn kiểu và thử nút dừng/chạy.

## Cảnh thực địa F88

`f88-field-visit.js` là component cảnh hội thoại, dùng lại Haiku `pose="ask"` cùng nhân viên ngồi trước máy tính.

```html
<script src="components/haiku-mascot.js" defer></script>
<script src="components/f88-field-visit.js" defer></script>
<f88-field-visit style="width:1080px;height:550px"></f88-field-visit>
```

Cảnh gồm tiêu đề, hai lời thoại và hình người que. Đặt chiều rộng, chiều cao rõ ràng cho component hoặc khung chứa để toàn cảnh co giãn theo slide.

## PGD và hành trình thực địa

`f88-branch.js` chứa đúng hình PGD xanh-vàng tách từ slide Dấu ấn thực thi. Cả slide đó và hành trình 7 PGD dùng chung `<f88-branch>`.

```html
<script src="components/haiku-mascot.js" defer></script>
<script src="components/f88-branch.js" defer></script>
<script src="components/f88-head-office.js" defer></script>
<script src="components/f88-branch-tour.js" defer></script>
<f88-branch style="width:126px;height:123px"></f88-branch>
<f88-branch-tour style="width:1080px;height:550px"></f88-branch-tour>
```

Hành trình có 7 địa chỉ, ba ý chính và điểm đến cuối là hội sở HO. Haiku chạy theo con đường trong chu kỳ 22 giây, dừng ngắn tại HO trước khi lặp lại. Tòa nhà có thể dùng riêng bằng `<f88-head-office>`. Chuyển động tự dừng ngoài màn hình và khi người xem bật chế độ giảm chuyển động.
