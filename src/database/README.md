info/site.json : sections = thứ tự + bật/tắt từng phần | timelineVariant: select|horizontal|zigzag | slideshowVariant: coverflow|ring3d|wheel | showCross
info/couple|families|wedding|dressCode|gift.json : thông tin cô dâu chú rể, 2 họ, lễ tiệc (side: groom|bride), bảng màu trang phục, tài khoản mừng cưới
info/guests.json : { id, name, specialNote, specialNoteContent, participate, noParticipate, guestMsg } – link: /?guest=<id>&side=groom|bride
info/timelineImages.json, slideImages.json : { id, timeline (DD/MM/YYYY), description }
images/page1 hero (tên bất kỳ) | page2 timeline: 1.jpg.. | page3 slideshow: 1.jpg.. | page4 nền 2 họ | page5 nền RSVP
images/page6 ảnh giới thiệu: bride=1.jpg, groom=2.jpg (theo photoId) | page9 mã QR: groom-qr.png, bride-qr.png
images/page10 : cuộn phim – bỏ bao nhiêu ảnh cũng được, tự lấy TẤT CẢ ảnh trong thư mục (sắp theo tên file)
Ảnh được tự tối ưu sang WebP khi chạy `npm run dev` hoặc `npm run build`; ảnh film strip có thêm thumbnail 480px.
info/site.json : layout = flow (mặc định, cuộn liền mạch) | snap (mỗi phần chiếm trọn 1 màn hình)

ID ảnh là CHUỖI và chính là tên file (không đuôi): { "id": "first-meet" } <-> images/page2/first-meet.jpg (id "1" <-> 1.jpg)
