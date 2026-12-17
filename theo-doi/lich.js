/* Lịch mới nhất, chép từ Google Sheet của gia đình (bản tải ngày 17/12/2026, lưu ở travel/kaohsiung/lich-moi/lich.csv).
   File này ghi đè lên lịch trong data.js. Bảng đổi thì sửa ở đây rồi tăng số phiên bản trong sw.js. */
(function () {
  var T = window.TRIP, D = T.DAYS, PL = T.PL;
  function P(id, label) { var p = PL[id]; return p ? '<a class="pl" data-p="' + id + '" href="' + p.map + '">' + (label || p.n) + '</a>' : (label || id); }
  function M(q, label) { return '<a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) + '" target="_blank" rel="noopener">' + label + '</a>'; }
  function set(i, o) { for (var k in o) { if (o[k] === null) delete D[i][k]; else D[i][k] = o[k]; } }
  var TBD = ' (chưa chọn quán)';

  /* 19/12 */
  set(0, {
    t: 'Bay sang Cao Hùng, tối chợ đêm gần nhà',
    s: [
      ['08:00', 'Xe 7 chỗ ra sân bay Nội Bài.'],
      ['09:30', 'Nội Bài: Sushi uống sữa, check-in, ký gửi hành lý, xuất cảnh. Ăn trưa tại sân bay.'],
      ['11:45', 'Bay đi Cao Hùng (giờ Việt Nam). Chuyển vùng eSIM, upload bản mềm vé khứ hồi lên link trúng thưởng trong email, nhận được QR code là xong. Hạ cánh cho Sushi uống sữa, ăn bánh ăn dặm.'],
      ['15:15', 'Sân bay Cao Hùng (giờ Đài Loan): nhập cảnh, nhận hành lý, ra ô tô.'],
      ['16:15', 'Lịch chị Hằng: về nhà, tối đi ' + P('yanchengpu', 'chợ đêm gần nhà') + ' (chỉ mở thứ Bảy).']
    ]
  });
  D[0].near[0] = 'QR trúng thưởng (Taiwan the Lucky Land): upload vé khứ hồi lên link trong email sau khi chuyển vùng eSIM, trước khi qua cửa nhập cảnh. Có QR code là thành công.';

  /* 20/12 */
  D[1].s.push(['Tối', 'Mua vé ' + P('kec') + ' trên Klook cho ngày mai (21/12), chọn suất vào khoảng 15:15–15:30.']);

  /* 21/12 */
  set(2, {
    t: 'Hamasen, FE21, Mundo Pixar (cắt nước từ 8:00)',
    g: ['hamasen', 'xinbin', 'fe21', 'second-fe21', 'kec'],
    free: null, ev: ['Mundo Pixar'],
    s: [
      ['06:30', 'Ở nhà: vệ sinh cá nhân, lấy sẵn nước để Sushi dậy sau còn dùng.'],
      ['08:00', 'Sushi uống sữa, thay quần áo, đi ăn sáng ở ' + M('大ㄎㄡ胖碳烤三明治 鹽埕 高雄', '大ㄎㄡ胖碳烤三明治') + ' (bánh mì nướng than, 7:00–10:50).'],
      ['09:30', 'LRT đến ' + P('hamasen') + ': đi tàu mini, chơi ở bãi cỏ, tham quan.'],
      ['11:30', 'Ăn trưa ở ' + P('xinbin', 'Xinbin Town Ocean (Bếp Hải Dương Tân Tân Đinh)') + '.'],
      ['12:30', 'LRT đến ' + P('fe21') + ': ' + P('second-fe21', '2nd STREET') + ' ở tầng 3 (mở 11:00), dạo trong trung tâm thương mại cho Sushi ngủ.', 1],
      ['15:00', 'Sang ' + P('kec') + ' ở Kaohsiung Exhibition Center: Sushi uống sữa, ăn bánh ăn dặm rồi vào tham quan.'],
      ['17:30', 'Về khu gần nhà ăn tối' + TBD + '.'],
      ['19:30', 'Về nhà. Mua nước khoáng ở cửa hàng tiện lợi, Sushi uống sữa.']
    ],
    near: [
      'Bảo tàng đường sắt theo ghi chú cũ mở 10:00 (chưa xác nhận lại được). Đến 9:30 thì cho Sushi chơi bãi cỏ đường ray cũ bên ngoài trước.',
      'Xinbin: các bài báo ghi mở 12:00, nên 11:30 có thể một số quầy chưa bán.',
      'FE21 và Mundo Pixar cùng khu, đi bộ khoảng 10–15 phút. Pixar vào theo giờ ghi trên vé, nên đến sớm 15 phút.',
      'Nhà đang cắt nước: trung tâm thương mại và ga tàu đều có nhà vệ sinh sạch, phòng thay tã và nước nóng pha sữa.',
      P('harborbagel') + ' ở Hamasen nghỉ thứ Hai và thứ Ba, hôm nay không ghé được (đã xếp ngày 24/12).'
    ],
    n: 'Về nhà còn sức: ' + P('kmc') + ' sáng đèn đến khuya, đi bộ 5 phút; cocktail ở ' + P('justin') + ' trong Diêm Trình.'
  });

  /* 22/12 */
  set(3, {
    t: 'Bảo tàng Mỹ thuật Thiếu nhi, Kakoko, sân thượng Đại Lập',
    g: ['kmfa', 'kakoko', 'rizz', 'yuzhu'],
    free: null,
    s: [
      ['08:00', 'Ăn sáng ở ' + M('田記豆漿 新樂街75之3號 鹽埕 高雄', '田記豆漿') + ' (sữa đậu nành, bánh trứng; 新樂街75之3號, 5:00–11:00), Sushi uống sữa.'],
      ['09:00', 'LRT từ 駁二大義 đến 美術館 (khoảng 9 ga): ' + P('kmfa', 'Bảo tàng Mỹ thuật Thiếu nhi') + ' trong công viên Bảo tàng Mỹ thuật.'],
      ['11:00', 'LRT về, xuống đi bộ tới quán: ăn trưa ' + M('港園牛肉麵 高雄 鹽埕', 'Mỳ bò Cảng Viên (港園牛肉麵)') + ', ngay gần nhà.'],
      ['12:30', 'Cà phê ' + P('kakoko', 'Kakoko') + ' (số 37 đường Yuzhu 2, quận Xinxing): Sushi uống sữa, ăn bánh ăn dặm.'],
      ['14:00', P('rizz', 'Sân thượng Đại Lập') + ': tham quan, chơi trò chơi.'],
      ['16:30', 'MRT về ga 鹽埕埔, về nhà tắm rửa.'],
      ['Tối', 'Lịch chị Hằng.']
    ],
    near: [
      'Bảo tàng Mỹ thuật mở 9:30 (giờ riêng của khu thiếu nhi chưa xác nhận). Đến 9:00 thì dạo công viên, hồ trước.',
      'Kakoko: giờ mở chưa xác minh, ghi chú cũ là khoảng 12:00. Quán có bể bóng nhỏ cho Sushi.',
      'Kakoko và Đại Lập cùng khu ga 中央公園, đi bộ sang nhau được. Giữa đường là ' + P('yuzhu') + ' và ' + P('shinkuchan') + '.',
      'Lịch hôm nay không có khoảng ngủ trưa riêng. Nếu Sushi buồn ngủ lúc 14:00 thì đẩy xe dạo trong bách hoá Đại Lập trước, lên sân thượng sau.',
      'Thứ Ba triển lãm Pixar và bảo tàng đường sắt Hamasen nghỉ.'
    ]
  });

  /* 23/12: thêm Lãnh sự quán Anh cũ vào buổi sáng */
  D[4].t = 'Trường anh chị, Lãnh sự quán Anh cũ, bãi biển, FOCUS 13';
  D[4].s.splice(1, 0, ['', P('consulate') + ': chỉ ngắm và chụp ảnh bên ngoài, đi bộ vài phút từ trường.']);
  D[4].quiet = ['consulate']; /* chỉ xem bên ngoài nên không cần báo ngày nghỉ */

  /* 24/12 */
  set(5, {
    t: 'Kho KW2, Dream Mall, tối Giáng sinh ở SKM Park',
    g: ['kw2', 'harborbagel', 'dreammall', 'second-dream', 'skm', 'second-skm'],
    free: null,
    s: [
      ['08:00', 'Đi bộ đi ăn sáng ở ' + M('姊妹老五 鹽埕 高雄', '姊妹老五') + ' (burger trứng, nước ép; mở khoảng 6:00, hay xếp hàng), Sushi uống sữa.'],
      ['09:00', P('kw2') + ': chơi vòng quay ngựa gỗ, dạo quanh.'],
      ['10:30', P('harborbagel') + ': ăn trưa và cà phê.'],
      ['12:00', 'Đi ' + P('dreammall') + ': ' + P('second-dream', '2nd STREET') + ' ở tầng 1 (mở 11:00), dạo trong trung tâm thương mại cho Sushi ngủ, dậy uống sữa và ăn bánh ăn dặm. Sau đó lên vòng đu quay trên nóc.', 1],
      ['15:30', 'MRT 凱旋 (R6) → 草衙 (R4A), 2 ga, đến ' + P('skm', 'SKM Park') + ': ' + P('second-skm', '2nd STREET') + ' ở tầng 1.'],
      ['16:00', 'Lịch chị Hằng: Sushi chơi Suzuka (khu 2–5 tuổi), tối ngắm tuyết nhân tạo.']
    ],
    near: [
      'Kho KW2 mở 10:00; vòng quay ngựa gỗ có giờ riêng, nguồn cũ ghi chạy từ 14:00. Đến lúc 9:00 có thể chưa chơi được, nên xem lại tại chỗ.',
      'Harbor Line Bagel Club mở 11:00 (T4–CN), 10:30 quán chưa mở.',
      'Đêm Giáng sinh các quán ở SKM đều đông. Kura Sushi lấy số qua app, nên lấy số ngay khi tới nơi (hoặc nhờ chị Hằng đặt trước).',
      'Hỏi quầy thông tin giờ phun tuyết để canh chỗ đứng; mang áo khoác mỏng cho Sushi vì bọt tuyết làm ướt tóc.'
    ]
  });

  /* 28/12 */
  var chua = D[9].s[D[9].s.length - 1][1];
  set(9, {
    t: 'Dạo bên kia bến cảng, cà phê ở làng Hoàng Phố',
    g: ['bridge', 'pier2', 'todaycoffee', 'sanfeng', 'sanfengst'],
    s: [
      ['Sáng', 'Ăn sáng ở ' + M('大ㄎㄡ胖碳烤三明治 鹽埕 高雄', '大ㄎㄡ胖碳烤三明治') + ' (7:00–10:50) rồi đi bộ sang phía bên kia bến cảng, dạo quanh. Sushi uống sữa.'],
      ['11:30', 'Ăn trưa: lịch chị Hằng.'],
      ['12:30', 'Về nhà nghỉ ngơi, ngủ trưa.', 1],
      ['14:00', 'Đi cà phê ' + P('todaycoffee', 'TO DAY COFFEE, Huangpu New Village 2nd Store') + ' (số 37, ngõ Tây 4, quận Fengshan): Sushi uống sữa, ăn bánh ăn dặm.'],
      ['16:30', 'Về nhà tắm rửa.'],
      ['Tối', 'Lịch chị Hằng: ' + chua.charAt(0).toLowerCase() + chua.slice(1)]
    ],
    near: [
      'TO DAY COFFEE: chưa xác minh được giờ mở và quán còn hoạt động không; thứ Hai nhiều quán nghỉ. Xem Instagram của quán trước khi đi.',
      'Từ nhà sang làng Hoàng Phố: MRT cam đến 大東 hoặc 鳳山西站 rồi đi taxi một đoạn.',
      'Bên kia ' + P('bridge') + ' có ' + P('fudopia') + ', ngồi sát mép nước. Cầu xoay lúc 15:00.',
      'Chùa đẹp nhất khi lên đèn, sân trong treo kín đèn lồng. Cạnh chùa là ' + P('sanfengst') + ', phố đồ khô và bánh kẹo Tết; nhiều sạp đóng sớm nên đi trước bữa tối.'
    ]
  });

  /* 29/12 */
  set(10, {
    t: 'Làng tranh tường Vệ Vũ Doanh, Đại Đông, trà TeaHz; tối chợ đêm Thuỵ Phong',
    g: ['weiwuvillage', 'weiwuying', 'dadong', 'teahz', 'ruifeng'],
    free: null,
    s: [
      ['08:00', 'Ăn sáng ở ' + M('阿美漢堡 新樂街67號 鹽埕 高雄', '阿美漢堡') + ' (bánh trứng phô mai, bánh mì thịt nướng; 新樂街67號, 7:00–11:00), Sushi uống sữa.'],
      ['09:00', 'Đi ' + P('weiwuvillage', 'Làng tranh tường Vệ Vũ Doanh') + '.'],
      ['11:30', 'Đi ' + P('dadong', 'Dadong (Đại Đồng) Art Center') + ', ăn trưa ở <a href="https://maps.app.goo.gl/p5m9S4re7Dk75kC58" target="_blank" rel="noopener">nhà hàng có chỗ chơi trẻ em</a>.'],
      ['13:00', 'Uống trà ở ' + P('teahz', 'TeaHz (西三茶屋)') + ': số 69, ngõ Tây Lục, làng Hoàng Phố, khu Phượng Sơn (高雄市鳳山區西六巷69號).'],
      ['16:00', 'Về nhà tắm rửa.'],
      ['Tối', 'Lịch chị Hằng: ' + P('ruifeng', 'chợ đêm Thuỵ Phong (Ruifeng)') + '.']
    ],
    near: [
      'Làng tranh tường ở cửa ra số 5 ga MRT 衛武營 (tuyến cam, đi thẳng từ 鹽埕埔), đối diện ' + P('weiwuying') + '. Sang Đại Đông đi tiếp 3 ga đến 大東.',
      'TeaHz: nhà gỗ kiểu Nhật, phải đổi dép, chỉ bán trà. Giờ mở chưa xác minh được.',
      'Lịch không có khoảng ngủ trưa riêng: Sushi có thể ngủ trên xe đẩy lúc đi từ Đại Đông sang làng Hoàng Phố. ' + P('todaycoffee') + ' cũng ở trong làng này.',
      'Trong chợ đêm: gà rán 天使雞排, mì xào 曾氏, sữa đu đủ 劉家莊. Lối đi hẹp, nên địu bé hoặc dùng xe đẩy gọn. Chợ mở 17:00, đi sớm đỡ chen.'
    ]
  });

  /* 30/12 */
  set(11, {
    t: 'Tuỳ thực tế: chọn điểm gần nhà, trưa Kura Sushi',
    g: ['kmc', 'pier2', 'dome', 'loveriver'],
    free: 1, ev: null,
    s: [
      ['Ngày', 'Chọn trong các điểm gần nhà: ' + P('kmc') + ', ' + P('pier2', 'Pier-2') + ', ' + P('dome', 'Dome of Light (Vòm Ánh Sáng)') + ', ' + P('loveriver', 'Love River (Sông Ái)') + '.'],
      ['11:00', 'Ăn trưa ' + M('藏壽司 高雄五福光華店', 'Kura Sushi 五福光華店') + ' (苓雅區五福一路38號, ngày thường mở 11:00).'],
      ['13:00', 'Về nhà hoặc ra quán cà phê.', 1],
      ['Chiều tối', 'Lịch chị Hằng: đi siêu thị, ăn tối tại siêu thị.']
    ],
    near: [
      'Kura Sushi 五福光華店 cùng tuyến MRT cam với nhà. Lấy số qua app trước, giờ trưa thường phải chờ.',
      'Sông Ái: đường ven sông phẳng, dễ đẩy xe; thuyền gondola chạy từ khoảng 16:30.',
      'Thứ Tư ' + P('consulate') + ' và ' + P('ruifeng') + ' nghỉ.',
      'Nếu siêu thị là ' + P('costco') + ': theo kết quả rà soát thì gần ga LRT 軟體園區.'
    ]
  });

  /* 31/12 */
  set(12, {
    t: 'Khu vui chơi gia đình, vịt 鴨肉珍, liên hoan giao thừa',
    g: ['familypark', 'duck', 'nye', 'bridge'],
    s: [
      ['09:30', 'Đi ' + P('familypark', 'Khu vui chơi gia đình') + '.'],
      ['11:30', 'Về Diêm Trình ăn trưa ' + P('duck', 'Duck Zhen (鴨肉珍)') + ', số 258 đường Wufu 4. Quán có thông báo tạm đóng cửa giữa tháng 12, cần kiểm tra trước khi đi.'],
      ['13:00', 'Lịch chị Hằng: ngủ trưa.', 1],
      ['Chiều', 'Lịch chị Hằng: đi siêu thị.'],
      ['Tối', 'Lịch chị Hằng: liên hoan, ngắm pháo hoa giao thừa.']
    ],
    near: [
      'Khu vui chơi gia đình: ngày nghỉ hằng tuần các nguồn ghi khác nhau, xem thông báo chính thức trước khi đi.',
      'Pháo hoa lúc 0:00 bắn ở khu Dream Mall, cách nhà khoảng 3 km. Từ ven vịnh quanh ' + P('bridge') + ' có thể thấy phần trên cao; chưa chắc nhìn rõ, hỏi chị Hằng chỗ đứng quen.',
      'Ai muốn tới tận nơi: đại nhạc hội ' + P('nye', '雄嗨趴') + ' trước Dream Mall từ 19:00, MRT 凱旋 (R6). Rất đông, quanh Dream Mall cấm xe từ 15:00.'
    ]
  });

  /* 01/01 */
  set(13, {
    t: 'Xếp đồ, bay về Hà Nội',
    s: [
      ['Sáng', 'Ở nhà: ăn sáng, xếp đồ, ăn trưa.'],
      ['14:30', 'Xe chị Hằng đưa ra sân bay Cao Hùng.'],
      ['16:00', 'Sân bay Cao Hùng: check-in, ký gửi hành lý, xuất cảnh. Ăn tối tại sân bay.'],
      ['18:50', 'Bay về Hà Nội, hạ cánh 20:40 (giờ Việt Nam): chuyển vùng eSIM, nhập cảnh, lấy hành lý.'],
      ['21:15', 'Xe 7 chỗ từ Nội Bài về nhà.']
    ]
  });

  /* Mục nào thuộc lịch chị Hằng (phần còn lại là lịch riêng). Số là thứ tự mục trong ngày, tính từ 0. */
  var HANG = { 0: [4], 1: [0, 1, 2, 3, 4, 5], 3: [6], 4: [2, 3, 4, 5, 6], 5: [5], 6: 'all', 7: 'all', 8: 'all', 9: [1, 5], 10: [5], 11: [3], 12: [2, 3, 4] };
  D.forEach(function (d, i) {
    var h = HANG[i];
    d.s.forEach(function (it, k) { it[3] = h === 'all' || (h && h.indexOf(k) > -1) ? 'h' : 'm'; });
  });
})();
