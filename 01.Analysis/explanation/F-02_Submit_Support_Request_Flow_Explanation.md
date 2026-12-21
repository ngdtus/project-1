# F-02 – Giải thích luồng gửi yêu cầu hỗ trợ

Nguồn: [F-02_Submit_Support_Request.md](../F-02_Submit_Support_Request.md).

## 1. Sơ đồ 5.1 – Luồng gửi yêu cầu chính

**Mục đích:** Cho phép nhân viên có tài khoản gửi một ticket Open, gắn với tài khoản của mình.

1. Nhân viên mở chức năng Submit Request. Hệ thống kiểm tra phiên và quyền Employee. Nếu không hợp lệ, hệ thống yêu cầu đăng nhập hoặc từ chối quyền theo F-01.
2. Form hiển thị thông tin người gửi từ tài khoản. Nhân viên nhập tiêu đề, nhóm vấn đề và mô tả.
3. Hệ thống hỏi về thiết bị liên quan. Nếu biết thiết bị, nhân viên tìm và chọn; nếu chưa biết, để trống.
4. Nhân viên quyết định Submit hoặc Cancel. Cancel đưa người dùng về Employee Portal. Form chưa gửi không tạo ticket.
5. Khi Submit, hệ thống kiểm tra lại phiên, quyền và toàn bộ dữ liệu. Phiên không hợp lệ dẫn đến yêu cầu xác thực; dữ liệu không hợp lệ dẫn đến lỗi tại trường cần sửa, đồng thời giữ nội dung đã nhập.
6. Sau khi thông tin hợp lệ, hệ thống chuẩn bị ticket Open với mã duy nhất và liên kết tài khoản.
7. Nếu lưu thành công, hệ thống hiển thị thông báo xác nhận và mã ticket. Nhân viên có thể mở My Requests hoặc quay về trang chính.
8. Nếu kết quả lưu thất bại hoặc chưa xác định, hệ thống thông báo và cho phép thử lại theo cơ chế tránh tạo trùng ở sơ đồ 5.3.

## 2. Sơ đồ 5.2 – Chọn thiết bị liên quan

**Mục đích:** Giúp IT xác định đúng thiết bị và vị trí khi tiếp nhận ticket.

1. Nhân viên mở danh sách thiết bị. Hệ thống hiển thị mã, tên và vị trí được quản lý trong F-07.
2. Nhân viên tìm theo tên, mã hoặc khu vực sử dụng.
3. Nếu tìm thấy, nhân viên có thể chọn thiết bị phù hợp, hoặc bỏ qua nếu chưa chắc chắn.
4. Nếu không tìm thấy, nhân viên có thể thay đổi từ khóa để tìm lại hoặc bỏ trống liên kết.
5. Hệ thống quay lại form, giữ thông tin thiết bị đã chọn nếu có.

**Ví dụ:** Tìm vị trí BO-MR-01 để chọn EQ-006 TV Display 01 hoặc EQ-007 Screen Sharing Device 01. Tìm BO-WS-00 để chọn EQ-009 Printer 01 khi hàng đợi in bị lỗi, hoặc BO-WS-02 để chọn EQ-010 Scanner 01 khi không lưu được PDF. Nếu chưa xác định thiết bị, nhân viên vẫn gửi được yêu cầu bằng cách mô tả sự cố.

## 3. Sơ đồ 5.3 – Kiểm tra dữ liệu và thử gửi lại an toàn

**Mục đích:** Bảo đảm ticket được tạo đúng một lần cho mỗi lần gửi logic và được gắn đúng tài khoản.

1. Hệ thống nhận yêu cầu Submit, kiểm tra phiên và quyền Employee. Nếu sai quyền, từ chối tạo ticket.
2. Hệ thống kiểm tra định danh lần gửi trong phạm vi tài khoản. Nếu cùng lần gửi đã được lưu, trả lại ticket đã tạo.
3. Nếu chưa có kết quả trước đó, kiểm tra tiêu đề, nhóm vấn đề và mô tả. Dữ liệu thiếu hoặc sai sẽ được trả về form để chỉnh sửa.
4. Hệ thống kiểm tra thiết bị liên quan. Thiết bị có thể để trống, nhưng nếu chọn thì phải còn tồn tại. Nếu không hợp lệ, yêu cầu chọn lại hoặc bỏ liên kết.
5. Hệ thống lưu ticket cùng định danh lần gửi. Nếu lưu thành công, trả về mã ticket và trạng thái Open. Nếu thất bại hoặc chưa biết kết quả, trả thông báo phù hợp và kiểm tra lại lần gửi trước khi tạo mới.

**Ví dụ:** Nhân viên gửi IT-1043 về hàng đợi Printer 01 (EQ-009) nhưng mạng gián đoạn sau khi ticket đã được lưu. Khi gửi lại cùng lần gửi, hệ thống trả mã ticket cũ, tránh tạo thêm một ticket cho cùng thao tác.

## 4. Mối liên hệ giữa ba sơ đồ

| Sơ đồ | Vai trò |
| --- | --- |
| 5.1 | Toàn bộ hành trình gửi yêu cầu từ form đến kết quả. |
| 5.2 | Luồng lựa chọn thiết bị tùy chọn trong form. |
| 5.3 | Kiểm tra dữ liệu, lưu ticket nhất quán và xử lý thử lại. |
