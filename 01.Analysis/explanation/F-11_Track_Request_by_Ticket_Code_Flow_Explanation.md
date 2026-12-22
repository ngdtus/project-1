# F-11 – Giải thích luồng tra cứu yêu cầu bằng mã ticket

Nguồn: [F-11_Track_Request_by_Ticket_Code.md](../F-11_Track_Request_by_Ticket_Code.md).

## 1. Sơ đồ 5.1 – Tra cứu ticket Guest

**Mục đích:** Guest theo dõi một yêu cầu bằng mã riêng nhận ở F-10 mà không cần tài khoản.

1. Người dùng mở Track Request. Employee đã đăng nhập được điều hướng My Requests (F-03), IT Support được điều hướng danh sách quản lý F-04; Guest được hiển thị ô nhập mã.
2. Guest nhập mã đã lưu và chọn tra cứu.
3. Hệ thống kiểm tra giới hạn số lần thử. Nếu vượt giới hạn, hiển thị thông báo thử lại sau.
4. Hệ thống kiểm tra định dạng mã. Nếu sai, hiển thị thông báo chung và cho phép nhập lại theo giới hạn.
5. Hệ thống tìm đúng ticket có mã tương ứng và Requester Type = Guest. Nếu hệ thống gặp lỗi truy vấn, thông báo lỗi tải và cho phép thử lại.
6. Nếu mã không khớp, không tồn tại hoặc thuộc ticket Employee, hiển thị cùng thông báo chung để không tiết lộ ticket khác.
7. Khi mã hợp lệ, hiển thị trạng thái và thông tin của đúng một ticket Guest, trong phạm vi người gửi được phép xem.

**Ví dụ:** Guest tên An báo Scanner 01 (EQ-010) tại Shared Equipment không lưu được PDF. Trong prototype, An nhập mã demo DEMO-SC4N để xem IT-1044 và thử lại kết quả Resolved. Hệ thống chỉ cấp quyền trên ticket tương ứng với mã, không tra cứu theo tên An.

## 2. Sơ đồ 5.2 – Xem tiến độ và thao tác tiếp theo

1. Khi Guest mở chi tiết, hệ thống kiểm tra ngữ cảnh truy cập và tải dữ liệu mới nhất được phép.
2. Nếu không đủ quyền hoặc lỗi tải, hiển thị thông báo phù hợp. Nếu hợp lệ, hiển thị trạng thái, kết quả xử lý và lịch sử dành cho người gửi.
3. Nếu Resolved, hiển thị Confirm Resolution và cho phép chuyển F-05. Nếu Open, In Progress hoặc Closed, chỉ hiển thị trạng thái và những thao tác phù hợp.
4. Guest có thể Refresh, mở hội thoại F-08 nếu triển khai, xác nhận qua F-05 nếu đủ điều kiện hoặc tra cứu ticket khác/rời trang.
5. Khi tra cứu ticket khác hoặc rời trang, hệ thống kết thúc ngữ cảnh truy cập hiện tại. Ticket khác yêu cầu mã riêng.

| Trạng thái | Guest có thể thực hiện |
| --- | --- |
| Open | Xem yêu cầu đang chờ IT; trao đổi nếu F-08 có. |
| In Progress | Theo dõi tiến độ và trao đổi nếu được hỗ trợ. |
| Resolved | Đọc kết quả và xác nhận hoặc phản hồi qua F-05. |
| Closed | Xem lại lịch sử; không xác nhận hoặc gửi comment mới. |

## 3. Sơ đồ 5.3 – Kiểm tra quyền cho thao tác tiếp theo

1. Khi Guest Refresh hoặc yêu cầu thực hiện hành động, hệ thống kiểm tra ngữ cảnh truy cập có còn hợp lệ và đúng ticket không.
2. Nếu hết hạn hoặc không tương ứng, yêu cầu tra cứu lại bằng mã. Nếu kiểm tra xác thực lại thất bại, từ chối và xóa ngữ cảnh không hợp lệ.
3. Nếu có quyền đúng ticket, hệ thống tiếp tục kiểm tra hành động có được phép ở thời điểm hiện tại hay không.
4. Nếu không được phép, từ chối thao tác và hiển thị trạng thái hiện tại được phép xem.
5. Nếu được phép, cung cấp dữ liệu hoặc chuyển F-05/F-08, các chức năng này tiếp tục kiểm tra quyền và trạng thái trước khi ghi.

**Ví dụ:** Guest tra cứu IT-1044 về Scanner bằng mã riêng rồi cố truy cập IT-1047 về TV Display bằng cách đổi định danh. Hệ thống từ chối vì mã Scanner chỉ cấp quyền trên IT-1044. Sau khi IT-1044 Closed, Guest vẫn xem được lịch sử nhưng không xác nhận lại.

## 4. Mối liên hệ giữa ba sơ đồ

| Sơ đồ | Vai trò |
| --- | --- |
| 5.1 | Xác thực mã riêng và tìm đúng ticket Guest. |
| 5.2 | Hiển thị thông tin hiện tại và hành động phù hợp. |
| 5.3 | Kiểm soát quyền khi tiếp tục xem, xác nhận hoặc trao đổi. |

F-11 không tạo tài khoản, không cấp quyền Employee/IT Support và không tự thay đổi ticket. Việc xác nhận kết quả thuộc F-05.
