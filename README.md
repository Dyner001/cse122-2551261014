# cse122-2551261014

Xiao Proj — Repository bài tập cá nhân môn CSE122 (Lập trình web), Trường Đại học Thủy lợi (TLU).

## Giới thiệu (Description)

Bộ sưu tập bài tập thực hành HTML5, CSS3 và JavaScript. Mỗi bài là một trang web tĩnh hoàn chỉnh, nằm trong một thư mục `exNN/` với cấu trúc thống nhất:

- `index.html` — trang chính của bài, nạp CSS bằng `<link rel="stylesheet" href="css/style.css">` và JS bằng `<script src="js/script.js"></script>`.
- `css/style.css` — toàn bộ phần định dạng giao diện.
- `js/script.js` — mã JavaScript (với các bài có yêu cầu).
- `images/` — hình ảnh của bài, gọi bằng đường dẫn tương đối.

Các bài đã hoàn thành: ex01 – ex23, ex25 – ex30.

## Cài đặt (Installation)

Không cần cài đặt thư viện hay build. Chỉ cần tải mã nguồn về máy:

```bash
git clone https://github.com/Dyner001/cse122-2551261014.git
cd cse122-2551261014
```

Có thể mở trực tiếp từng bài bằng trình duyệt (nhấp đúp vào `exNN/index.html`) hoặc chạy một máy chủ tĩnh nếu muốn:

```bash
python -m http.server 8000
# sau đó mở http://localhost:8000/ex18/
```

## Sử dụng (Usage)

- Xem trực tuyến qua GitHub Pages: `https://dyner001.github.io/cse122-2551261014/exNN/`
  - Ví dụ: https://dyner001.github.io/cse122-2551261014/ex18/
- Mỗi bài là một trang độc lập. Một số bài có tương tác JavaScript: in lịch theo ngày/tháng/năm (ex12), đồng hồ số thời gian thực (ex13), máy tính bỏ túi (ex15), quản lý việc cần làm (ex16), kiểm tra dữ liệu biểu mẫu (ex17), bảng điều khiển quản trị (ex30).

## Tác giả (Author / Contact)

- **Đỗ Đại Dương** (GitHub: [Dyner001](https://github.com/Dyner001)) — sinh viên CSE122, Trường Đại học Thủy lợi (TLU).
- Liên hệ: qua GitHub Issues của repository này.

## Cấu trúc thư mục

```text
cse122-2551261014/
├── ex01/ ... ex18/
├── ex25/ ... ex30/
└── README.md
```

## Nguồn ảnh (Wikimedia Commons)

- `ex03/images/vinh-ha-long.jpg` — [Sailing in Ha Long Bay 2, Vietnam](https://commons.wikimedia.org/wiki/File:Sailing_in_Ha_Long_Bay_2,_Vietnam.jpg), Vyacheslav Argenberg, CC BY 4.0
- `ex04/images/da-nang.jpg` — [Da Nang Dragon Bridge](https://commons.wikimedia.org/wiki/File:Da_Nang_Dragon_Bridge.jpg), Person-with-No Name, CC BY 2.0
- `ex05/images/Rose.gif` — [Red Rose flower](https://commons.wikimedia.org/wiki/File:Red_Rose_flower.JPG), Bijay Chaurasia, CC BY-SA 4.0
- `ex06/images/Bat.gif` — [Phở bò, Cầu Giấy, Hà Nội](https://commons.wikimedia.org/wiki/File:Ph%E1%BB%9F_b%C3%B2%2C_C%E1%BA%A7u_Gi%E1%BA%A5y%2C_H%C3%A0_N%E1%BB%99i.jpg), Codename5281, CC BY-SA 3.0

Ảnh `ex02/images/greatwall.jpg`, `ex07/images/DoubleRich.jpg` do sinh viên cung cấp.
`ex12/images/background.gif` (họa tiết nền lặp) do sinh viên tự tạo.
`ex13/images/00.gif`–`09.gif`, `ex13/images/colon.gif` (chữ số LED 7 thanh và dấu hai chấm nhấp nháy) do sinh viên tự tạo.

### ex08

- `ex08/images/betel.jpg` — [Betel-leaf and Areca-nut](https://commons.wikimedia.org/wiki/File:Betel-leaf_and_Areca-nut.jpg), Eraheem, CC BY-SA 3.0
- `ex08/images/family-meal.jpg` — [Mâm cơm trong gia đình ở P3 Đông Hà năm 2016](https://commons.wikimedia.org/wiki/File:M%C3%A2m_c%C6%A1m_trong_gia_%C4%91%C3%ACnh_%E1%BB%9F_P3_%C4%90%C3%B4ng_H%C3%A0_n%C4%83m_2016_(1).jpg), Phương Huy, CC BY-SA 4.0
- `ex08/images/nutrition.jpg` — [Healthy meal planning](https://commons.wikimedia.org/wiki/File:Healthy_meal_planning_with_fresh_fruits_and_vegetables_in_a_bright_kitchen_setting.jpg), Shixart1985, CC BY 2.0
- `ex08/images/no-smoking.jpg` — [No Smoking Sign in the Wood](https://commons.wikimedia.org/wiki/File:No_Smoking_Sign_in_the_Wood.jpg), Jaroslav A. Polák, CC BY 4.0
- `ex08/images/street-food.jpg` — [Vietnamese Street Food 01](https://commons.wikimedia.org/wiki/File:Vietnamese_Street_Food_01.jpg), Bao Hoang Huy, CC BY-SA 4.0
- `ex08/images/children-music.jpg` — [Imani Milele Choir at Saint Edwards School (2022) 03](https://commons.wikimedia.org/wiki/File:Imani_Milele_Choir_at_Saint_Edwards_School_(2022)_03.jpg), Kiran891, CC BY-SA 4.0
- `ex08/images/folk-music.jpg` — [Ðàn Bầu](https://commons.wikimedia.org/wiki/File:%C3%90%C3%A0n_B%E1%BA%A7u.jpg), Eustaquio Santimano, CC BY 2.0

### ex11

- `ex11/images/halong-bay.jpg` — [Sailing in Ha Long Bay 2, Vietnam](https://commons.wikimedia.org/wiki/File:Sailing_in_Ha_Long_Bay_2,_Vietnam.jpg), Vyacheslav Argenberg, CC BY 4.0
- `ex11/images/son-doong-cave.jpg` — [Son Doong Cave DB (1)](https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_DB_(1).jpg), Dave Bunnell, CC BY-SA 4.0
- `ex11/images/ban-gioc-falls.jpg` — [Ban Gioc - Detian Falls2](https://commons.wikimedia.org/wiki/File:Ban_Gioc_-_Detian_Falls2.jpg), jankgo, CC BY 2.0
- `ex11/images/fansipan.jpg` — [Fansipan summit pagoda stupa sea of clouds aerial view Sa Pa Vietnam](https://commons.wikimedia.org/wiki/File:Fansipan_summit_pagoda_stupa_sea_of_clouds_aerial_view_Sa_Pa_Vietnam.jpg), Vivu Vietnam, CC BY-SA 4.0
- `ex11/images/mekong-delta.jpg` — [Can Tho, Vietnam, Floating Market 2](https://commons.wikimedia.org/wiki/File:Can_Tho,_Vietnam,_Floating_Market_2.jpg), Vyacheslav Argenberg, CC BY 4.0
- `ex11/images/phong-nha-cave.jpg` — [Phong Nha-Ke Bang cave3](https://commons.wikimedia.org/wiki/File:Phong_Nha-Ke_Bang_cave3.jpg), Tycho, CC BY-SA 3.0

### ex14

- `ex14/images/halong-bay.jpg` — [Sailing in Ha Long Bay 2, Vietnam](https://commons.wikimedia.org/wiki/File:Sailing_in_Ha_Long_Bay_2,_Vietnam.jpg), Vyacheslav Argenberg, CC BY 4.0
- `ex14/images/son-doong-cave.jpg` — [Son Doong Cave DB (1)](https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_DB_(1).jpg), Dave Bunnell, CC BY-SA 4.0
- `ex14/images/ban-gioc-falls.jpg` — [Ban Gioc - Detian Falls2](https://commons.wikimedia.org/wiki/File:Ban_Gioc_-_Detian_Falls2.jpg), jankgo, CC BY 2.0
- `ex14/images/fansipan.jpg` — [Fansipan summit pagoda stupa sea of clouds aerial view Sa Pa Vietnam](https://commons.wikimedia.org/wiki/File:Fansipan_summit_pagoda_stupa_sea_of_clouds_aerial_view_Sa_Pa_Vietnam.jpg), Vivu Vietnam, CC BY-SA 4.0
- `ex14/images/mekong-delta.jpg` — [Can Tho, Vietnam, Floating Market 2](https://commons.wikimedia.org/wiki/File:Can_Tho,_Vietnam,_Floating_Market_2.jpg), Vyacheslav Argenberg, CC BY 4.0
- `ex14/images/phong-nha-cave.jpg` — [Phong Nha-Ke Bang cave3](https://commons.wikimedia.org/wiki/File:Phong_Nha-Ke_Bang_cave3.jpg), Tycho, CC BY-SA 3.0

### ex18

- `ex18/images/sesbania-flower.jpg` — [Sesbania sesban flowers](https://commons.wikimedia.org/wiki/File:Sesbania_sesban_flowers.jpg), Dinesh Valke, CC BY-SA 2.0

### ex19

- `ex19/images/muine.jpg` — [Vietnam, Mui Ne sand dunes](https://commons.wikimedia.org/wiki/File:Vietnam,_Mui_Ne_sand_dunes.jpg), Vyacheslav Argenberg, CC BY 4.0

### ex20

- `ex20/images/hoahong.gif` — [Red Rose flower](https://commons.wikimedia.org/wiki/File:Red_Rose_flower.JPG), Bijay Chaurasia, CC BY-SA 4.0 (bản sao từ `ex05/images/Rose.gif`)

### ex21

- `ex21/images/logo-tt.gif`, `ex21/images/banner-bg.jpg`, `ex21/images/ad-01.gif`, `ex21/images/ad-02.gif` — do sinh viên tự tạo bằng Node.js (gifenc, jpeg-js)

### ex23

- `ex23/images/halong-bay.jpg`, `ex23/images/son-doong-cave.jpg`, `ex23/images/ban-gioc-falls.jpg`, `ex23/images/fansipan.jpg`, `ex23/images/mekong-delta.jpg`, `ex23/images/phong-nha-cave.jpg` — cùng nguồn ảnh Wikimedia Commons và giấy phép như `ex11/images/` (xem mục ex11 ở trên)

### ex25

- `ex25/images/halong-bay.jpg` — [Sailing in Ha Long Bay 2, Vietnam](https://commons.wikimedia.org/wiki/File:Sailing_in_Ha_Long_Bay_2,_Vietnam.jpg), Vyacheslav Argenberg, CC BY 4.0
- `ex25/images/ban-gioc-falls.jpg` — [Ban Gioc - Detian Falls2](https://commons.wikimedia.org/wiki/File:Ban_Gioc_-_Detian_Falls2.jpg), jankgo, CC BY 2.0
- `ex25/images/fansipan.jpg` — [Fansipan summit pagoda stupa sea of clouds aerial view Sa Pa Vietnam](https://commons.wikimedia.org/wiki/File:Fansipan_summit_pagoda_stupa_sea_of_clouds_aerial_view_Sa_Pa_Vietnam.jpg), Vivu Vietnam, CC BY-SA 4.0

### ex27

- `ex27/images/son-doong-cave.jpg` — [Son Doong Cave DB (1)](https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_DB_(1).jpg), Dave Bunnell, CC BY-SA 4.0
- `ex27/images/mekong-delta.jpg` — [Can Tho, Vietnam, Floating Market 2](https://commons.wikimedia.org/wiki/File:Can_Tho,_Vietnam,_Floating_Market_2.jpg), Vyacheslav Argenberg, CC BY 4.0
- `ex27/images/phong-nha-cave.jpg` — [Phong Nha-Ke Bang cave3](https://commons.wikimedia.org/wiki/File:Phong_Nha-Ke_Bang_cave3.jpg), Tycho, CC BY-SA 3.0

### ex28

- `ex28/images/halong-bay.jpg` — [Sailing in Ha Long Bay 2, Vietnam](https://commons.wikimedia.org/wiki/File:Sailing_in_Ha_Long_Bay_2,_Vietnam.jpg), Vyacheslav Argenberg, CC BY 4.0
- `ex28/images/son-doong-cave.jpg` — [Son Doong Cave DB (1)](https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_DB_(1).jpg), Dave Bunnell, CC BY-SA 4.0
- `ex28/images/ban-gioc-falls.jpg` — [Ban Gioc - Detian Falls2](https://commons.wikimedia.org/wiki/File:Ban_Gioc_-_Detian_Falls2.jpg), jankgo, CC BY 2.0

