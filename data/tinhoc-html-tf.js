/* ÔnTập12 — Chuyên đề HTML, Tin học 12 (Kết nối tri thức): 10 câu đúng/sai × 4 ý = 40 nhận định.
   Nguồn: 5 đề bài đúng/sai về HTML (ảnh 5992.jpg – 5996.jpg, đề cương cuối kỳ I 2026–2027).
   Đáp án và giải thích lấy theo đáp án người dùng cung cấp kèm đề. */
window.QBANK = window.QBANK || []; window.QBANK.push(...[
// ============ ĐỀ 1 (5992.jpg) ============
{id:"tin-html-tf-01",subject:"tinhoc",lesson:2,type:"true_false",topic:"HTML – Định dạng văn bản",
question:"“Table partitioning” là kỹ thuật phân chia bảng thành từng đoạn nhằm quản lí hiệu quả cơ sở dữ liệu với dung lượng lớn. Để hiển thị nội dung như hình trên trang web, cần sử dụng các thẻ HTML để định dạng văn bản. Hãy xét các nhận định sau:",statements:[
{t:"Các cặp thẻ <em> </em> và <i> </i> dùng để định dạng văn bản in đậm và in nghiêng.",ok:false},
{t:"Cặp thẻ <strong> </strong> bên trong cặp thẻ <p> </p> được trình duyệt hiển thị in nghiêng.",ok:false},
{t:"Cụm “Table partitioning” được viết bằng đoạn mã HTML: <b>Table partitioning</b><br>",ok:true},
{t:"Cụm “từng đoạn” được viết bằng <em>từng đoạn</em>, cụm “dung lượng lớn.” được viết bằng <strong><i>dung lượng lớn.</i></strong>",ok:true}
],explanation:"a) Sai — <em> và <i> đều là in nghiêng; in đậm dùng <strong> hoặc <b>. b) Sai — <strong> hiển thị in đậm, không phải in nghiêng. c) Đúng — <b> in đậm cụm từ, <br> ngắt dòng. d) Đúng — <em> in nghiêng; <strong><i> vừa đậm vừa nghiêng.",difficulty:"Thông hiểu",source:"Đề cương cuối kỳ I (HK1) 2026–2027 — Tin học 12 (đề 1, nguồn 5992.jpg)"},
{id:"tin-html-tf-02",subject:"tinhoc",lesson:2,type:"true_false",topic:"HTML – Tiêu đề và đoạn văn",
question:"Mỗi phần tử của ngôn ngữ HTML có hai phần cơ bản là thẻ và thuộc tính. Đoạn mã HTML ban đầu cho trang web gồm tiêu đề của trang web (hiển thị trên thẻ trình duyệt), tiêu đề mục và đoạn văn bản trong thân trang. Hãy xét các nhận định sau:",statements:[
{t:"Các thẻ <br> và <hr> dùng để tạo ra một khoảng cách giữa các đoạn văn bản trên trang web.",ok:false},
{t:"Để định nghĩa các đề mục theo từng cấp độ, HTML dùng các cặp thẻ <h1> đến <h6>, trong đó <h1> là đề mục cấp thấp nhất và <h6> là cấp cao nhất.",ok:false},
{t:"“Tiêu đề của trang web” được viết bằng đoạn mã HTML: <title>Tiêu đề của trang web</title>",ok:true},
{t:"“Đây là một tiêu đề” viết bằng <h1> Đây là một tiêu đề </h1> và “Đây là một đoạn văn bản” viết bằng <p> Đây là một đoạn văn bản </p>.",ok:true}
],explanation:"a) Sai — <br> ngắt dòng, <hr> tạo đường kẻ ngang phân cách, không phải thẻ tạo khoảng cách/lề. b) Sai — ngược lại: <h1> là cấp cao nhất (chữ lớn nhất), <h6> là cấp thấp nhất. c) Đúng — <title> đặt tiêu đề trên thanh tiêu đề trình duyệt. d) Đúng — <h1> cho tiêu đề chính, <p> bao một đoạn văn bản.",difficulty:"Thông hiểu",source:"Đề cương cuối kỳ I (HK1) 2026–2027 — Tin học 12 (đề 1, nguồn 5992.jpg)"},
// ============ ĐỀ 2 (5993.jpg) ============
{id:"tin-html-tf-03",subject:"tinhoc",lesson:2,type:"true_false",topic:"HTML – Định dạng văn bản",
question:"Bảng hiệu của quán “CHÈ NGON PHÓ – CỔ NHUẾ” hiển thị: dòng 1 là tên quán in đậm cỡ lớn; dòng 2 là địa chỉ “136 Ngõ 43 Cổ Nhuế, Bắc Từ Liêm, Hà Nội” in nghiêng; dòng 3 là “Điểm đánh giá:”; dòng 4 là “Giờ mở cửa: 09:00 - 23:59” với phần thời gian in đậm. Hãy xét các nhận định sau:",statements:[
{t:"Để hiển thị tiêu đề dòng 1, sử dụng thẻ <p>.",ok:false},
{t:"Đoạn mã HTML cho dòng thứ 2 là: <i>136 Ngõ 43 Cổ Nhuế, Bắc Từ Liêm, Hà Nội</i>",ok:true},
{t:"Đoạn mã HTML cho dòng thứ 3 là: <span style=“color:white; background:black”>999+ đánh giá trên Shopee</span>",ok:false},
{t:"Đoạn mã HTML cho dòng thứ 4 là: Giờ mở cửa: <strong> 09:00 - 23:59</strong>",ok:true}
],explanation:"a) Sai — dòng 1 là tiêu đề lớn nên dùng thẻ tiêu đề <h1>–<h6>, không dùng <p>. b) Đúng — dòng 2 in nghiêng nên dùng <i>. c) Sai — nội dung thực tế chỉ có “Điểm đánh giá:”, không có đoạn “999+ đánh giá trên Shopee”. d) Đúng — phần thời gian in đậm nên dùng <strong>.",difficulty:"Thông hiểu",source:"Đề cương cuối kỳ I (HK1) 2026–2027 — Tin học 12 (đề 2, nguồn 5993.jpg)"},
{id:"tin-html-tf-04",subject:"tinhoc",lesson:2,type:"true_false",topic:"HTML – Chỉ số trên/dưới",
question:"Trang web lớp 12A⁹ hiển thị dòng tiêu đề “Hello các bạn 12A⁹” (số 9 là chỉ số trên) và dòng nội dung “C₆H₁₂O₆ là phân tử nhỏ?” (các số 6, 12, 6 là chỉ số dưới). Hãy xét các nhận định sau:",statements:[
{t:"Nội dung “Hello các bạn 12A⁹” được viết trong cặp thẻ định dạng tiêu đề.",ok:true},
{t:"Để tạo dòng “Hello các bạn 12A⁹”, cần sử dụng thẻ <sup> cho số 9.",ok:true},
{t:"Thẻ <br> tạo đường kẻ ngang trong trang web.",ok:false},
{t:"Để tạo nội dung “C₆H₁₂O₆” phải sử dụng ba lần cặp thẻ <sub>.",ok:true}
],explanation:"a) Đúng — đây là tiêu đề chính in đậm ở đầu trang. b) Đúng — số 9 hiển thị dạng chỉ số trên nên dùng <sup>9</sup>. c) Sai — <br> xuống dòng, <hr> mới tạo đường kẻ ngang. d) Đúng — ba chỉ số dưới 6, 12, 6, mỗi chỉ số cần một cặp <sub>.",difficulty:"Thông hiểu",source:"Đề cương cuối kỳ I (HK1) 2026–2027 — Tin học 12 (đề 2, nguồn 5993.jpg)"},
// ============ ĐỀ 3 (5994.jpg) ============
{id:"tin-html-tf-05",subject:"tinhoc",lesson:2,type:"true_false",topic:"HTML – Danh sách",
question:"Minh xây dựng trang web chia sẻ công thức nấu ăn. Trong mỗi bài viết, Minh muốn trình bày các bước thực hiện món ăn theo trình tự rõ ràng và quyết định dùng danh sách HTML, nhưng phân vân giữa danh sách có thứ tự và danh sách không thứ tự. Hãy xét các nhận định sau:",statements:[
{t:"Nên dùng thẻ <ol> để thể hiện rõ thứ tự các bước chế biến món ăn.",ok:true},
{t:"Không dùng thuộc tính, danh sách trong thẻ <ol> bắt đầu đánh số từ 0.",ok:false},
{t:"Thuộc tính type có thể dùng cho cả thẻ <ul> và thẻ <ol> để thay đổi kiểu đánh số/dấu đầu dòng.",ok:true},
{t:"Lựa chọn thẻ <ol> hay <ul> không ảnh hưởng đến cách hiển thị trực quan với người dùng.",ok:false}
],explanation:"a) Đúng — <ol> (ordered list) thể hiện các bước theo trình tự. b) Sai — mặc định <ol> đánh số bắt đầu từ 1. c) Đúng — type chọn kiểu 1, A, a, I, i cho <ol>; disc, circle, square cho <ul>. d) Sai — <ol> hiện số/chữ theo thứ tự, <ul> hiện dấu đầu dòng, hiển thị khác nhau.",difficulty:"Thông hiểu",source:"Đề cương cuối kỳ I (HK1) 2026–2027 — Tin học 12 (đề 3, nguồn 5994.jpg)"},
{id:"tin-html-tf-06",subject:"tinhoc",lesson:2,type:"true_false",topic:"HTML – Bảng",
question:"Nam thiết kế trang web quản lí nhân sự cho công ty và cần tạo bảng chấm công cho 20 nhân viên, hiển thị theo hàng và cột rõ ràng bằng HTML. Hãy xét các nhận định sau:",statements:[
{t:"Nam sử dụng các thẻ <table>, <tr> và <td> lần lượt để tạo bảng, dòng và ô dữ liệu.",ok:true},
{t:"Có thể dùng thuộc tính colspan để gộp nhiều ô dữ liệu trên cùng một cột lại với nhau.",ok:false},
{t:"Khi thêm thuộc tính border=“1” trong thẻ <table>, viền của bảng được hiển thị.",ok:true},
{t:"Không nên dùng thẻ <th> để tạo ô tiêu đề vì nội dung trong thẻ này không in đậm.",ok:false}
],explanation:"a) Đúng — <table> tạo khung bảng, <tr> tạo hàng, <td> tạo ô dữ liệu. b) Sai — colspan gộp cột trên cùng một hàng; gộp các hàng kề nhau phải dùng rowspan. c) Đúng — border=“1” hiển thị đường viền cho bảng. d) Sai — <th> mặc định in đậm và căn giữa, rất phù hợp làm ô tiêu đề.",difficulty:"Thông hiểu",source:"Đề cương cuối kỳ I (HK1) 2026–2027 — Tin học 12 (đề 3, nguồn 5994.jpg)"},
// ============ ĐỀ 4 (5995.jpg) ============
{id:"tin-html-tf-07",subject:"tinhoc",lesson:2,type:"true_false",topic:"HTML – Liên kết",
question:"Thi xây dựng trang web cá nhân, muốn dùng thẻ HTML chèn liên kết đến trang web giải trí và một tài liệu học tập lưu trữ trực tuyến. Thi thắc mắc có thể tạo liên kết nếu không khai báo href hay không, và làm sao tạo nút tải xuống tài liệu trực tiếp từ liên kết. Hãy xét các nhận định sau:",statements:[
{t:"Thẻ <a> không có chức năng tạo liên kết.",ok:false},
{t:"Thuộc tính href chỉ định địa chỉ liên kết.",ok:true},
{t:"Nếu không có thuộc tính href, thẻ <a> vẫn tạo ra một liên kết.",ok:false},
{t:"Sử dụng thẻ <a> để tạo liên kết tải xuống một tệp bằng cách thêm thuộc tính download.",ok:true}
],explanation:"a) Sai — <a> (anchor) chính là thẻ tạo siêu liên kết. b) Đúng — href lưu đường dẫn/URL của trang hoặc tài liệu đích. c) Sai — thiếu href thì <a> không có đích chuyển tiếp, không hoạt động như liên kết. d) Đúng — download yêu cầu trình duyệt tải tệp về thay vì mở trên tab.",difficulty:"Thông hiểu",source:"Đề cương cuối kỳ I (HK1) 2026–2027 — Tin học 12 (đề 4, nguồn 5995.jpg)"},
{id:"tin-html-tf-08",subject:"tinhoc",lesson:2,type:"true_false",topic:"HTML – Đường dẫn",
question:"Một học sinh xây dựng website cá nhân: tệp index.html ở thư mục gốc, thư mục con du_an chứa du_an_1.html và du_an_2.html. Học sinh muốn tạo các liên kết điều hướng giữa các trang này. Hãy xét các nhận định sau:",statements:[
{t:"Thẻ được sử dụng để tạo các liên kết này là <a>.",ok:true},
{t:"Để liên kết từ index.html đến du_an_1.html, học sinh phải sử dụng đường dẫn tuyệt đối.",ok:false},
{t:"Từ trang du_an_1.html, liên kết ngược lại trang index.html bằng đường dẫn tương đối href=“../index.html” là chính xác.",ok:true},
{t:"Mã lệnh <a href=“du_an/du_an_1.html”>Dự án 1</a> đặt trong tệp index.html sẽ tạo ra một liên kết hoạt động không chính xác.",ok:false}
],explanation:"a) Đúng — mọi liên kết chuyển trang HTML đều dùng <a>. b) Sai — có thể dùng đường dẫn tương đối du_an/du_an_1.html, cách làm phổ biến và linh hoạt hơn. c) Đúng — ../ thoát khỏi thư mục du_an về thư mục cha chứa index.html. d) Sai — mã lệnh này hoạt động chính xác vì trỏ đúng vào thư mục con du_an.",difficulty:"Thông hiểu",source:"Đề cương cuối kỳ I (HK1) 2026–2027 — Tin học 12 (đề 4, nguồn 5995.jpg)"},
// ============ ĐỀ 5 (5996.jpg) ============
{id:"tin-html-tf-09",subject:"tinhoc",lesson:2,type:"true_false",topic:"HTML – Đa phương tiện",
question:"Một học sinh được giao tạo trang web cá nhân gồm ảnh chân dung avatar.jpg, bài hát yêu thích song.mp3 và khung hiển thị các dự án đã đăng trên trang projects.html. Hãy xét các nhận định sau:",statements:[
{t:"Để chèn bài hát, học sinh cần dùng thẻ <audio src=“song.mp3”>.",ok:true},
{t:"Thẻ <audio> có thuộc tính poster giống như thẻ <video>.",ok:false},
{t:"Để hiển thị trang projects.html, nên dùng thẻ <iframe src=“projects.html” width=“100%” height=“500”>.",ok:true},
{t:"Nếu thuộc tính alt của ảnh chân dung bị bỏ trống, trình duyệt sẽ báo lỗi và không hiển thị toàn bộ trang web.",ok:false}
],explanation:"a) Đúng — <audio> với src chỉ định tệp âm thanh cần phát. b) Sai — poster (ảnh đại diện trước khi phát) chỉ dùng cho <video>. c) Đúng — <iframe> nhúng một tài liệu HTML/trang khác vào trang hiện tại. d) Sai — thiếu alt thì trình duyệt vẫn tải và hiển thị trang bình thường, chỉ mất mô tả ảnh.",difficulty:"Thông hiểu",source:"Đề cương cuối kỳ I (HK1) 2026–2027 — Tin học 12 (đề 5, nguồn 5996.jpg)"},
{id:"tin-html-tf-10",subject:"tinhoc",lesson:2,type:"true_false",topic:"HTML – Đa phương tiện",
question:"Một giáo viên tạo trang web tài liệu học tập, chứa hình ảnh minh họa bài giảng, các đoạn ghi âm giải thích thuật ngữ khó và nhúng bài giảng video đã tải lên YouTube để học sinh theo dõi. Hãy xét các nhận định sau:",statements:[
{t:"Thẻ <img>, <audio>, <video> đều có chung thuộc tính bắt buộc là src.",ok:false},
{t:"Các định dạng ảnh TIFF hay EPS không cần chuyển đổi sang PNG hoặc JPEG để hiển thị trên web.",ok:false},
{t:"Khi nhúng video từ YouTube, đoạn mã mà YouTube cung cấp thường chứa sẵn một thẻ <iframe>.",ok:true},
{t:"Sử dụng <img src=“hinh.png” width=“50%”> sẽ làm chiều rộng của ảnh bằng 50% kích thước ảnh gốc.",ok:false}
],explanation:"a) Sai — <audio> và <video> có thể dùng thẻ con <source src=“...”> nên src không bắt buộc đặt trực tiếp. b) Sai — trình duyệt chuẩn không hiển thị TIFF/EPS, phải chuyển sang JPEG, PNG, WebP hoặc GIF. c) Đúng — mã nhúng mặc định của YouTube dùng <iframe>. d) Sai — width=“50%” là 50% chiều rộng phần tử chứa ảnh, không phải 50% kích thước ảnh gốc.",difficulty:"Thông hiểu",source:"Đề cương cuối kỳ I (HK1) 2026–2027 — Tin học 12 (đề 5, nguồn 5996.jpg)"}
]);
