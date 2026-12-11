// Mỗi câu: [căn cứ pháp lý, Giả định, Quy định, Chế tài]
const DATA = [
  ["Khoản 1 Điều 115 BLLĐ 2019", "Người lao động, khi kết hôn", "được nghỉ việc riêng 03 ngày, vẫn hưởng nguyên lương và phải thông báo với người sử dụng lao động", "Không ghi trực tiếp: vi phạm sẽ bị chế tài kỷ luật lao động theo quy định khác"],
  ["Khoản 1 Điều 128 BLHS 2015", "Người nào vô ý làm chết người", "Ngầm hiểu: cấm vô ý làm chết người, buộc mọi người phải cẩn trọng bảo vệ tính mạng người khác", "Phạt cải tạo không giam giữ đến 03 năm hoặc phạt tù từ 01 năm đến 05 năm"],
  ["Khoản 3 Điều 51 Luật HN&GĐ 2014", "Người chồng, khi vợ đang có thai, sinh con hoặc đang nuôi con dưới 12 tháng tuổi", "không có quyền yêu cầu ly hôn", "Không ghi trực tiếp: Tòa án sẽ từ chối thụ lý hoặc trả lại đơn yêu cầu ly hôn"],
  ["Khoản 2 Điều 651 BLDS 2015", "Những người thừa kế cùng hàng", "được hưởng phần di sản bằng nhau", "Không ghi trực tiếp tại khoản này; hệ quả được xác định theo quy định về chia thừa kế"],
  ["Điều 44 Hiến pháp 2013 (sửa đổi 2025)", "Công dân (người mang quốc tịch Việt Nam)", "có nghĩa vụ trung thành với Tổ quốc", "Không ghi trực tiếp: phản bội Tổ quốc sẽ bị chế tài nghiêm khắc theo Bộ luật Hình sự"],
  ["Điều 33 Hiến pháp 2013 (sửa đổi 2025)", "Mọi người, trong những ngành nghề mà pháp luật không cấm", "có quyền tự do kinh doanh", "Không ghi trực tiếp: kinh doanh ngành nghề bị cấm sẽ bị xử lý hành chính hoặc hình sự"],
  ["Khoản 1 Điều 13 Luật XLVPHC 2012", "Người vi phạm hành chính, nếu gây ra thiệt hại", "thì phải bồi thường", "Không ghi trực tiếp: mức bồi thường và cưỡng chế được áp dụng theo pháp luật dân sự"],
  ["Khoản 2 Điều 124 BLHS 2015", "Người mẹ, do tư tưởng lạc hậu hoặc hoàn cảnh khách quan đặc biệt, vứt bỏ con trong 07 ngày tuổi làm đứa trẻ chết", "Ngầm hiểu: cấm người mẹ vứt bỏ con mới đẻ", "Phạt cải tạo không giam giữ đến 02 năm hoặc phạt tù từ 03 tháng đến 02 năm"],
  ["Khoản 1 Điều 206 BLDS 2015", "Chủ sở hữu tài sản riêng, nhằm phục vụ nhu cầu không trái pháp luật", "có quyền chiếm hữu, sử dụng, định đoạt tài sản", "Không ghi trực tiếp trong điều luật này"],
  ["Khoản 3 Điều 2 Hiến pháp 2013 (sửa đổi 2025)", "Các cơ quan nhà nước, khi thực hiện quyền lập pháp, hành pháp, tư pháp", "Quyền lực nhà nước là thống nhất, có sự phân công, phối hợp, kiểm soát", "Không ghi trực tiếp: đây là nguyên tắc tổ chức quyền lực, không có chế tài riêng"],
  ["Khoản 1 Điều 353 BLHS 2015", "Người lợi dụng chức vụ, quyền hạn chiếm đoạt tài sản mà mình có trách nhiệm quản lý, đạt ngưỡng định lượng hoặc đã bị kỷ luật, kết án mà còn vi phạm", "Ngầm hiểu: cấm người có chức vụ lợi dụng quyền hạn chiếm đoạt tài sản được giao quản lý", "Phạt tù từ 02 năm đến 07 năm"],
  ["Khoản 1 Điều 132 BLHS 2015", "Người thấy người khác đang gặp nguy hiểm đến tính mạng, có điều kiện nhưng không cứu giúp, dẫn đến người đó chết", "Ngầm hiểu: bắt buộc phải cứu giúp người đang gặp nguy hiểm đến tính mạng khi mình có điều kiện", "Phạt cảnh cáo, phạt cải tạo không giam giữ đến 02 năm hoặc phạt tù từ 03 tháng đến 02 năm"],
  ["Khoản 1 Điều 382 BLHS 2015", "Người làm chứng, giám định, định giá, phiên dịch, dịch thuật, bào chữa khai gian dối, kết luận hoặc cung cấp tài liệu sai sự thật", "Ngầm hiểu: cấm các chủ thể tham gia tố tụng khai báo, kết luận, dịch thuật gian dối", "Phạt cảnh cáo, phạt cải tạo không giam giữ đến 01 năm hoặc phạt tù từ 03 tháng đến 01 năm"],
  ["Khoản 1 Điều 156 BLHS 2015", "Người bịa đặt hoặc loan truyền điều sai sự thật xúc phạm nghiêm trọng nhân phẩm, danh dự, hoặc bịa đặt người khác phạm tội rồi tố cáo", "Ngầm hiểu: cấm bịa đặt, loan truyền thông tin sai sự thật xúc phạm danh dự, nhân phẩm hoặc tố cáo gian dối", "Phạt tiền từ 10 triệu đến 50 triệu đồng, phạt cải tạo không giam giữ đến 02 năm hoặc phạt tù từ 03 tháng đến 01 năm"],
  ["Khoản 1 Điều 469 BLDS 2015", "Hợp đồng vay không kỳ hạn, không có lãi, trừ trường hợp các bên có thỏa thuận khác", "bên cho vay có quyền đòi lại tài sản và bên vay có quyền trả nợ bất cứ lúc nào, nhưng phải báo trước một thời gian hợp lý", "Không ghi trực tiếp tại khoản này; chế tài được xác định theo quy định khác về hợp đồng vay"],
  ["Điều 597 BLDS 2015", "Pháp nhân có người gây thiệt hại khi thực hiện nhiệm vụ được giao, và nếu pháp nhân đã bồi thường thiệt hại", "pháp nhân phải bồi thường; thì có quyền yêu cầu người có lỗi hoàn trả một khoản tiền theo quy định", "Không ghi trực tiếp: nghĩa vụ không được thực hiện sẽ bị cưỡng chế thi hành án dân sự"],
  ["Khoản 1 Điều 124 BLDS 2015", "Các bên xác lập giao dịch dân sự giả tạo nhằm che giấu một giao dịch dân sự khác", "giao dịch giả tạo vô hiệu, còn giao dịch bị che giấu vẫn có hiệu lực, trừ khi giao dịch đó cũng vô hiệu theo luật khác", "Có thể xem là chế tài vô hiệu; hậu quả xử lý tài sản theo Điều 131 BLDS 2015"],
  ["Khoản 1 Điều 226 BLHS 2015", "Người cố ý xâm phạm quyền sở hữu công nghiệp với hàng giả nhãn hiệu, chỉ dẫn địa lý đạt quy mô, thu lợi hoặc thiệt hại theo ngưỡng luật định", "Ngầm hiểu: cấm cố ý xâm phạm quyền sở hữu công nghiệp đối với nhãn hiệu, chỉ dẫn địa lý đang được bảo hộ", "Phạt tiền từ 50 triệu đến 500 triệu đồng hoặc phạt cải tạo không giam giữ đến 03 năm"],
  ["Khoản 1 Điều 141 BLHS 2015", "Người dùng vũ lực, đe dọa dùng vũ lực hoặc lợi dụng tình trạng không thể tự vệ để giao cấu trái ý muốn của nạn nhân", "Ngầm hiểu: cấm giao cấu hoặc thực hiện quan hệ tình dục khác trái với ý muốn của người khác", "Phạt tù từ 02 năm đến 07 năm"],
  ["Khoản 1 Điều 173 BLHS 2015", "Người trộm cắp tài sản của người khác trị giá từ 2 triệu đến dưới 50 triệu đồng, hoặc dưới 2 triệu nhưng có tình tiết định tội", "Ngầm hiểu: cấm hành vi trộm cắp tài sản của người khác", "Phạt cải tạo không giam giữ đến 03 năm hoặc phạt tù từ 06 tháng đến 03 năm"],
  ["Khoản 1 Điều 155 BLHS 2015", "Người xúc phạm nghiêm trọng nhân phẩm, danh dự của người khác", "Ngầm hiểu: cấm mọi hành vi xúc phạm danh dự, nhân phẩm của người khác", "Phạt cảnh cáo, phạt tiền từ 10 triệu đến 30 triệu đồng hoặc phạt cải tạo không giam giữ đến 03 năm"],
  ["Khoản 1 Điều 140 BLHS 2015", "Người đối xử tàn ác hoặc làm nhục người lệ thuộc mình, không thuộc trường hợp Điều 185", "Ngầm hiểu: cấm đối xử tàn ác, làm nhục người lệ thuộc mình", "Phạt cảnh cáo, phạt cải tạo không giam giữ đến 03 năm hoặc phạt tù từ 03 tháng đến 02 năm"],
  ["Khoản 1 Điều 134 BLHS 2015", "Người cố ý gây thương tích hoặc tổn hại sức khỏe, tỷ lệ tổn thương từ 11% đến 30%, hoặc dưới 11% nhưng có tình tiết định tội", "Ngầm hiểu: cấm cố ý gây thương tích hoặc gây tổn hại sức khỏe của người khác", "Phạt cải tạo không giam giữ đến 03 năm hoặc phạt tù từ 06 tháng đến 03 năm"],
  ["Điều 27 Hiến pháp 2013", "Công dân đủ 18 tuổi trở lên; và công dân đủ 21 tuổi trở lên", "có quyền bầu cử; và có quyền ứng cử vào Quốc hội, Hội đồng nhân dân", "Không ghi trực tiếp trong Hiến pháp; đây là quy phạm trao quyền"],
  ["Khoản 1 Điều 39 Hiến pháp 2013", "Công dân (người mang quốc tịch Việt Nam)", "có nghĩa vụ học tập", "Không quy định chế tài trực tiếp tại điều này"],
  ["Điều 47 Hiến pháp 2013", "Mọi người, thuộc đối tượng nộp thuế theo luật định", "có nghĩa vụ nộp thuế theo luật định", "Nếu trốn thuế hoặc chậm nộp thuế: xử lý theo Luật Quản lý thuế hoặc Bộ luật Hình sự"],
  ["Điều 46 Hiến pháp 2013", "Công dân", "có nghĩa vụ tuân theo Hiến pháp và pháp luật; tham gia bảo vệ an ninh quốc gia, trật tự, an toàn xã hội; chấp hành quy tắc sinh hoạt công cộng", "Không quy định chế tài trực tiếp tại điều này"],
  ["Khoản 2 Điều 20 BLDS 2015", "Người thành niên, trừ trường hợp quy định tại các Điều 22, 23 và 24 của Bộ luật Dân sự", "có năng lực hành vi dân sự đầy đủ", "Không quy định chế tài trực tiếp tại khoản này"],
  ["Khoản 2 Điều 21 BLDS 2015", "Giao dịch dân sự của người chưa đủ 06 tuổi", "do người đại diện theo pháp luật của người đó xác lập, thực hiện", "Nếu vi phạm, Tòa án có thể tuyên bố giao dịch vô hiệu theo quy định khác của Bộ luật Dân sự"],
  ["Khoản 1 Điều 230 BLDS 2015", "Người nhặt được vật đánh rơi, bỏ quên, trong trường hợp biết hoặc không biết địa chỉ của người đánh rơi", "phải trả lại vật hoặc thông báo cho người đó; hoặc phải giao nộp cho UBND hoặc công an cấp xã nơi gần nhất để thông báo công khai", "Nếu cố tình chiếm giữ trái phép tài sản: bị xử phạt hành chính hoặc truy cứu trách nhiệm hình sự"],
  ["Khoản 1 Điều 434 BLDS 2015", "Bên bán, trong hợp đồng mua bán có thỏa thuận thời hạn giao tài sản", "có nghĩa vụ giao tài sản đúng thời hạn; chỉ được giao trước hoặc sau thời hạn nếu bên mua đồng ý", "Nếu vi phạm thời hạn: chịu trách nhiệm dân sự do vi phạm nghĩa vụ hợp đồng theo luật khác"],
  ["Khoản 1 Điều 35 Luật HN&GĐ 2014", "Vợ, chồng, trong việc chiếm hữu, sử dụng, định đoạt tài sản chung", "có quyền và nghĩa vụ ngang nhau", "Không quy định trực tiếp tại khoản này; chỉ nêu nguyên tắc bình đẳng đối với tài sản chung"],
  ["Khoản 2 Điều 69 Luật HN&GĐ 2014", "Cha mẹ, trong quan hệ nuôi dưỡng, giáo dục con cái", "không được phân biệt đối xử với con; không được lạm dụng sức lao động của con; không được xúi giục, ép buộc con làm việc trái pháp luật", "Nếu vi phạm: có thể bị hạn chế quyền cha mẹ đối với con, xử phạt hành chính hoặc truy cứu trách nhiệm hình sự"],
  ["Điều 111 Luật HN&GĐ 2014", "Con đã thành niên không sống chung với cha mẹ, trong trường hợp cha mẹ mất sức lao động và không có tài sản tự nuôi mình", "có nghĩa vụ cấp dưỡng cho cha mẹ", "Nếu trốn tránh nghĩa vụ: bị xử phạt hành chính hoặc truy cứu trách nhiệm hình sự"],
  ["Điểm a Khoản 4 Điều 122 BLLĐ 2019", "Người sử dụng lao động, đối với người lao động đang nghỉ ốm đau, điều dưỡng, hoặc nghỉ việc có sự đồng ý", "không được xử lý kỷ luật lao động", "Quyết định kỷ luật trái quy định bị hủy bỏ; người sử dụng lao động có thể bị xử phạt vi phạm hành chính"],
  ["Khoản 1 Điều 35 BLLĐ 2019", "Người lao động có hợp đồng không xác định thời hạn, muốn đơn phương chấm dứt, và không thuộc trường hợp khoản 2", "có quyền đơn phương chấm dứt hợp đồng, nhưng phải báo trước cho người sử dụng lao động ít nhất 45 ngày", "Nếu vi phạm thời hạn báo trước: bị coi là đơn phương chấm dứt trái pháp luật và phải bồi thường theo Điều 40"],
  ["Khoản 3 Điều 37 BLLĐ 2019", "Người sử dụng lao động, đối với người lao động vì lý do kết hôn, mang thai, nghỉ thai sản, nuôi con dưới 12 tháng tuổi (trừ trường hợp ngoại lệ luật định)", "không được sa thải hoặc đơn phương chấm dứt hợp đồng lao động", "Buộc nhận lại người lao động, trả lương và bồi thường theo Điều 41 BLLĐ 2019"],
  ["Điểm i Khoản 2 Điều 6 NĐ 100/2019/NĐ-CP", "Người điều khiển xe mô tô, xe gắn máy khi tham gia giao thông đường bộ mà không đội mũ bảo hiểm, hoặc cài quai không đúng quy cách", "Ngầm hiểu: bắt buộc người điều khiển xe mô tô, xe gắn máy đội mũ bảo hiểm và cài quai đúng quy cách", "Phạt tiền từ 200.000 đồng đến 400.000 đồng"],
  ["Khoản 1 Điều 92 Luật PCTN 2018", "Cán bộ, công chức, viên chức vi phạm pháp luật phòng, chống tham nhũng; hoặc bị kết án tham nhũng có hiệu lực; hoặc đại biểu Quốc hội, đại biểu HĐND bị kết án tham nhũng", "Ngầm hiểu: cấm cán bộ, công chức, viên chức và đại biểu dân cử thực hiện hành vi tham nhũng", "Tùy tính chất, mức độ bị kỷ luật, xử phạt hành chính hoặc truy cứu trách nhiệm hình sự; bị buộc thôi việc; hoặc đương nhiên mất quyền đại biểu"],
  ["Khoản 2 Điều 13 NĐ 112/2020/NĐ-CP", "Công chức tự ý nghỉ việc từ 07 ngày làm việc trở lên trong một tháng hoặc 20 ngày trong một năm, đã được cơ quan thông báo bằng văn bản 03 lần liên tiếp", "Ngầm hiểu: công chức phải chấp hành kỷ luật lao động, không được tự ý bỏ việc", "Bị áp dụng hình thức kỷ luật buộc thôi việc"],
  ["Khoản 3 Điều 4 Luật BVMT 2020", "Mọi hành vi vi phạm pháp luật về bảo vệ môi trường", "phải được phát hiện, ngăn chặn kịp thời và xử lý nghiêm minh theo quy định của pháp luật", "Không ghi cụ thể: mức xử phạt theo nghị định xử phạt trong lĩnh vực môi trường và Bộ luật Hình sự"],
  ["Khoản 1 Điều 11 Luật BVQLNTD 2023", "Tổ chức, cá nhân sản xuất, kinh doanh vi phạm pháp luật về bảo vệ quyền lợi người tiêu dùng; nếu gây thiệt hại", "Ngầm hiểu: cấm xâm phạm quyền lợi người tiêu dùng; và nếu gây thiệt hại thì phải bồi thường theo quy định", "Tùy tính chất, mức độ bị xử phạt hành chính hoặc truy cứu trách nhiệm hình sự"],
  ["Điểm b Khoản 1 Điều 111 Luật Doanh nghiệp 2020", "Công ty cổ phần", "phải có ít nhất 03 cổ đông và không hạn chế số lượng tối đa", "Không đủ số cổ đông tối thiểu trong thời hạn luật định: phải chuyển đổi loại hình doanh nghiệp hoặc giải thể"],
  ["Khoản 2 Điều 17 Luật QLT 2019", "Người nộp thuế", "có trách nhiệm khai thuế chính xác, trung thực, đầy đủ và nộp hồ sơ thuế đúng thời hạn; chịu trách nhiệm về tính chính xác của hồ sơ thuế", "Nếu khai sai hoặc nộp chậm hồ sơ thuế: bị xử phạt vi phạm hành chính về thuế theo điều khoản khác"],
  ["Khoản 1 Điều 12 BLHS 2015", "Người từ đủ 16 tuổi trở lên khi phạm tội, trừ những tội phạm có quy định khác", "phải chịu trách nhiệm hình sự về mọi tội phạm", "Mức hình phạt cụ thể theo từng tội danh quy định tại Phần thứ hai Bộ luật Hình sự"],
  ["Điều 15 BLTTHS 2015", "Bị can, bị cáo", "có quyền nhưng không buộc phải chứng minh là mình vô tội", "Không quy định trực tiếp tại điều này; nguyên tắc suy đoán vô tội được bảo đảm trong tố tụng"],
  ["Khoản 1 Điều 23 BLTTHS 2015", "Hội đồng xét xử", "độc lập và chỉ tuân theo pháp luật", "Vi phạm có thể bị xử lý kỷ luật, hủy bản án hoặc truy cứu về tội ra bản án trái pháp luật"],
  ["Khoản 6 Điều 9 Luật TTATGTĐB 2024", "Người điều khiển xe ô tô, xe máy chuyên dùng, xe gắn máy, xe thô sơ khi đang di chuyển trên đường bộ", "không được sử dụng ô (dù), thiết bị âm thanh (trừ trợ thính), dùng tay cầm và sử dụng điện thoại hoặc thiết bị điện tử khác", "Mức phạt tiền và trừ điểm giấy phép lái xe theo nghị định xử phạt về trật tự, an toàn giao thông đường bộ"],
  ["Khoản 1 Điều 35 BLDS 2015", "Cá nhân, vì mục đích chữa bệnh cho người khác hoặc nghiên cứu y học, dược học và khoa học khác", "có quyền hiến mô, bộ phận cơ thể khi còn sống, hoặc hiến mô, bộ phận cơ thể, hiến xác sau khi chết", "Không quy định trực tiếp tại khoản này; đây là quyền nhân thân đối với cơ thể"],
  ["Khoản 1 Điều 311 BLHS 2015", "Người sản xuất, tàng trữ, vận chuyển, sử dụng hoặc mua bán trái phép chất cháy, chất độc", "Ngầm hiểu: cấm mọi hành vi sản xuất, tàng trữ, vận chuyển, sử dụng, mua bán trái phép chất cháy, chất độc", "Phạt tù từ 01 năm đến 05 năm"]
];

// Mô tả tổng quát nội dung quy phạm, cùng thứ tự với DATA
const TOPICS = [
  "Quyền nghỉ việc riêng khi kết hôn của người lao động",
  "Trách nhiệm hình sự khi vô ý làm chết người",
  "Hạn chế quyền ly hôn của người chồng khi vợ có thai, sinh con hoặc nuôi con nhỏ",
  "Nguyên tắc chia di sản theo pháp luật giữa những người cùng hàng thừa kế",
  "Nghĩa vụ trung thành với Tổ quốc của công dân",
  "Quyền tự do kinh doanh trong ngành nghề không bị cấm",
  "Trách nhiệm bồi thường của người vi phạm hành chính khi gây thiệt hại",
  "Trách nhiệm hình sự đối với người mẹ vứt bỏ con mới sinh dẫn đến con chết",
  "Quyền năng của chủ sở hữu đối với tài sản riêng",
  "Nguyên tắc tổ chức và phân công quyền lực nhà nước",
  "Trách nhiệm hình sự với người có chức vụ chiếm đoạt tài sản được giao quản lý",
  "Trách nhiệm hình sự khi không cứu giúp người đang gặp nguy hiểm đến tính mạng",
  "Trách nhiệm hình sự với người tham gia tố tụng khai gian dối hoặc cung cấp tài liệu sai sự thật",
  "Hành vi bịa đặt, loan truyền thông tin sai sự thật và tố cáo gian dối",
  "Quyền đòi lại và trả tài sản trong hợp đồng vay không kỳ hạn, không lãi",
  "Trách nhiệm bồi thường và quyền hoàn trả của pháp nhân",
  "Giao dịch dân sự giả tạo và giao dịch bị che giấu",
  "Trách nhiệm hình sự khi xâm phạm quyền sở hữu công nghiệp về nhãn hiệu, chỉ dẫn địa lý",
  "Hành vi cưỡng ép quan hệ tình dục trái ý muốn của người khác",
  "Hành vi trộm cắp tài sản của người khác",
  "Hành vi xúc phạm nghiêm trọng nhân phẩm, danh dự của người khác",
  "Hành vi đối xử tàn ác hoặc làm nhục người lệ thuộc mình",
  "Hành vi cố ý gây thương tích hoặc tổn hại sức khỏe của người khác",
  "Quyền bầu cử và quyền ứng cử của công dân",
  "Nghĩa vụ học tập của công dân",
  "Nghĩa vụ nộp thuế",
  "Các nghĩa vụ cơ bản của công dân",
  "Năng lực hành vi dân sự của người thành niên",
  "Giao dịch dân sự của người chưa đủ 6 tuổi",
  "Nghĩa vụ của người nhặt được vật đánh rơi, bỏ quên",
  "Nghĩa vụ giao tài sản đúng thời hạn trong hợp đồng mua bán",
  "Quyền và nghĩa vụ của vợ, chồng đối với tài sản chung",
  "Quyền và nghĩa vụ của cha mẹ đối với con",
  "Nghĩa vụ cấp dưỡng của con đã thành niên đối với cha mẹ",
  "Bảo vệ người lao động đang nghỉ ốm đau, điều dưỡng khỏi bị kỷ luật",
  "Quyền đơn phương chấm dứt hợp đồng lao động không xác định thời hạn",
  "Cấm sa thải hoặc chấm dứt hợp đồng lao động của lao động nữ vì kết hôn, mang thai, nghỉ thai sản, nuôi con nhỏ",
  "Đội mũ bảo hiểm khi điều khiển xe mô tô, xe gắn máy",
  "Xử lý cán bộ, công chức, viên chức vi phạm về phòng, chống tham nhũng",
  "Xử lý kỷ luật công chức tự ý bỏ việc",
  "Xử lý vi phạm pháp luật về bảo vệ môi trường",
  "Trách nhiệm của tổ chức, cá nhân kinh doanh vi phạm quyền lợi người tiêu dùng",
  "Điều kiện số lượng cổ đông của công ty cổ phần",
  "Nghĩa vụ khai thuế và nộp hồ sơ thuế của người nộp thuế",
  "Độ tuổi chịu trách nhiệm hình sự",
  "Quyền của bị can, bị cáo trong tố tụng hình sự",
  "Nguyên tắc xét xử độc lập của Hội đồng xét xử",
  "Cấm sử dụng điện thoại và thiết bị gây mất tập trung khi lái xe",
  "Quyền hiến mô, bộ phận cơ thể của cá nhân",
  "Cấm hành vi sản xuất, tàng trữ, vận chuyển, mua bán trái phép chất cháy, chất độc"
];

const PARTS = ["Giả định", "Quy định", "Chế tài"];
const HINTS = [
  "Giả định nêu hoàn cảnh, điều kiện và chủ thể. Hỏi: ai, khi nào, trong điều kiện nào?",
  "Quy định nêu quy tắc xử sự bắt buộc: được làm, không được làm hoặc phải làm.",
  "Chế tài là biện pháp bất lợi Nhà nước áp dụng khi chủ thể không thực hiện đúng quy định."
];

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

let mode = "";
let queue = [];
let idx = 0;
let score = 0;
let wrongs = [];
let chips = [];
let placed = [null, null, null];
let sel = null;
let locked = false;
let drag = null;

function show(id) {
  ["home", "quiz", "result"].forEach((x) => $("#" + x).classList.toggle("hidden", x !== id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function start(m) {
  mode = m;
  const all = DATA.map((_, i) => i);
  queue = m === "random" ? shuffle(all).slice(0, 10) : all;
  idx = 0;
  score = 0;
  wrongs = [];
  show("quiz");
  loadQ();
}

function loadQ() {
  const qi = queue[idx];
  const [ref, ...texts] = DATA[qi];
  locked = false;
  sel = null;
  placed = [null, null, null];

  $("#qcount").textContent = `Câu ${idx + 1} / ${queue.length}`;
  $("#fill").style.width = `${(idx / queue.length) * 100}%`;
  $("#qref").textContent = ref;
  $("#qtopic").textContent = `Nội dung: ${TOPICS[qi]}`;
  $("#feedback").classList.add("hidden");
  $("#next").classList.add("hidden");
  $("#bank").classList.remove("done");
  $("#slots").innerHTML = PARTS.map(
    (p, s) => `<div class="slot" data-s="${s}" tabindex="0"><div class="lab">${p}</div><div class="drop">Kéo thẻ vào đây</div></div>`
  ).join("");

  // Thẻ nhiễu lấy từ câu khác, không trùng nội dung với đáp án đúng
  const pool = [];
  while (pool.length < 3) {
    const oq = Math.floor(Math.random() * DATA.length);
    if (oq === qi) continue;
    const t = DATA[oq][1 + Math.floor(Math.random() * 3)];
    if (texts.includes(t) || pool.some((p) => p.t === t)) continue;
    pool.push({ t, ok: false });
  }

  const correct = texts.map((t, s) => ({ t, s, ok: true }));
  chips = shuffle([...correct, ...pool]).map((c, i) => ({ ...c, id: i, used: false }));

  $("#bank").classList.add("fresh");
  setTimeout(() => $("#bank").classList.remove("fresh"), 1000);
  render();
}

function render() {
  $("#bank").innerHTML = chips
    .filter((c) => !c.used)
    .map((c, i) => `<div class="chip${sel === c.id ? " sel" : ""}" data-id="${c.id}" tabindex="0" style="--i:${i}">${c.t}</div>`)
    .join("");

  $$(".slot").forEach((el, s) => {
    const id = placed[s];
    el.classList.toggle("filled", id !== null);
    el.querySelector(".drop").textContent = id !== null ? chips[id].t : "Kéo thẻ vào đây";
  });
}

function place(id, s) {
  if (locked || placed[s] === id) return;
  const prev = placed.indexOf(id);
  if (prev > -1) placed[prev] = null;
  if (placed[s] !== null) chips[placed[s]].used = false;
  placed[s] = id;
  chips[id].used = true;
  sel = null;
  render();
  if (placed.every((v) => v !== null)) evaluate();
}

function unplace(s) {
  if (locked || placed[s] === null) return;
  chips[placed[s]].used = false;
  placed[s] = null;
  sel = null;
  render();
}

function slotAt(e) {
  const under = document.elementFromPoint(e.clientX, e.clientY);
  return under ? under.closest(".slot") : null;
}

function evaluate() {
  locked = true;
  sel = null;
  const qi = queue[idx];
  const texts = DATA[qi].slice(1);
  let allOk = true;

  const rows = PARTS.map((p, s) => {
    const c = chips[placed[s]];
    const ok = c.ok && c.s === s;
    if (!ok) allOk = false;
    $$(".slot")[s].classList.add(ok ? "ok" : "bad");
    return `<div class="fb ${ok ? "ok" : "bad"}">
      <div class="fb-h"><strong>${p}</strong><span>${ok ? "Đúng" : "Sai"}</span></div>
      <p>${texts[s]}</p>
      ${ok ? "" : `<small>Bạn đặt: ${c.t}</small>`}
      <em>${HINTS[s]}</em>
    </div>`;
  }).join("");

  if (allOk) score++;
  else wrongs.push(qi);

  render();
  $("#bank").classList.add("done");
  $("#fb-title").textContent = allOk ? "Chính xác" : "Chưa chính xác";
  $("#fb-body").innerHTML = rows;
  $("#feedback").classList.remove("hidden");
  $("#fill").style.width = `${((idx + 1) / queue.length) * 100}%`;
  $("#next").textContent = idx + 1 < queue.length ? "Câu tiếp theo" : "Xem kết quả";
  $("#next").classList.remove("hidden");
}

function showResult() {
  show("result");
  const n = queue.length;
  const p = Math.round((score / n) * 100);
  $("#score").textContent = `${score} / ${n}`;
  $("#pct").textContent = `${p}%`;
  $("#msg").textContent =
    p >= 90 ? "Bạn đã nắm vững cấu trúc quy phạm pháp luật."
    : p >= 70 ? "Khá tốt. Hãy xem lại các câu chưa đúng để chắc hơn."
    : "Nên ôn lại cách phân biệt Giả định, Quy định và Chế tài.";
  $("#wrong").innerHTML = wrongs.length
    ? `<h3>Câu chưa đúng</h3><ul>${wrongs.map((q) => `<li>${DATA[q][0]}</li>`).join("")}</ul>`
    : "<h3>Bạn đã làm đúng tất cả các câu.</h3>";
}

// Kéo thả bằng chuột hoặc cảm ứng. Chạm nhẹ (không kéo) sẽ chọn thẻ.
$("#bank").addEventListener("pointerdown", (e) => {
  const el = e.target.closest(".chip");
  if (!el || locked) return;
  e.preventDefault();
  const r = el.getBoundingClientRect();
  const ghost = el.cloneNode(true);
  ghost.className = "chip drag";
  ghost.style.width = `${r.width}px`;
  document.body.appendChild(ghost);
  el.classList.add("src");
  drag = {
    id: +el.dataset.id, el, ghost,
    dx: e.clientX - r.left, dy: e.clientY - r.top,
    sx: e.clientX, sy: e.clientY, moved: false
  };
  ghost.style.transform = `translate(${r.left}px, ${r.top}px)`;
});

document.addEventListener("pointermove", (e) => {
  if (!drag) return;
  if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 5) drag.moved = true;
  drag.ghost.style.transform = `translate(${e.clientX - drag.dx}px, ${e.clientY - drag.dy}px) rotate(-1.5deg)`;
  const hit = slotAt(e);
  $$(".slot").forEach((x) => x.classList.toggle("over", x === hit));
});

function endDrag() {
  if (!drag) return;
  drag.ghost.remove();
  drag.el.classList.remove("src");
  $$(".slot.over").forEach((x) => x.classList.remove("over"));
}

document.addEventListener("pointerup", (e) => {
  if (!drag) return;
  const d = drag;
  endDrag();
  drag = null;
  if (!d.moved) {
    sel = sel === d.id ? null : d.id;
    render();
    return;
  }
  const hit = slotAt(e);
  if (hit) place(d.id, +hit.dataset.s);
});

document.addEventListener("pointercancel", () => {
  endDrag();
  drag = null;
});

$("#slots").addEventListener("click", (e) => {
  const slot = e.target.closest(".slot");
  if (!slot) return;
  const s = +slot.dataset.s;
  if (sel !== null) place(sel, s);
  else unplace(s);
});

$("#slots").addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("slot")) {
    e.preventDefault();
    e.target.click();
  }
});

$("#bank").addEventListener("keydown", (e) => {
  const el = e.target.closest(".chip");
  if (!el || (e.key !== "Enter" && e.key !== " ")) return;
  e.preventDefault();
  const id = +el.dataset.id;
  sel = sel === id ? null : id;
  render();
  const again = $(`.chip[data-id="${id}"]`);
  if (again) again.focus();
});

$$(".mode").forEach((b) => b.addEventListener("click", () => start(b.dataset.mode)));
$("#next").addEventListener("click", () => {
  idx++;
  if (idx < queue.length) loadQ();
  else showResult();
});
$("#quit").addEventListener("click", () => {
  if (confirm("Thoát bài ôn đang làm? Tiến độ hiện tại sẽ mất.")) show("home");
});
$("#again").addEventListener("click", () => start(mode));
$("#home-btn").addEventListener("click", () => show("home"));