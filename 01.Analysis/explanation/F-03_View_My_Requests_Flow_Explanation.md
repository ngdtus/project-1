# F-03 – Giải thích luồng xem yêu cầu cá nhân

Nguồn: [F-03_View_My_Requests.md](../F-03_View_My_Requests.md).

## 1. Sơ đồ 5.1 – Xem và lọc danh sách My Requests

**Mục đích:** Employee theo dõi tất cả ticket đã tạo bằng tài khoản của mình, kể cả ticket đã hoàn tất.

1. Employee mở My Requests. Hệ thống kiểm tra phiên và quyền Employee. Nếu không hợp lệ, yêu cầu đăng nhập hoặc từ chối theo F-01.
2. Hệ thống lấy danh sách ticket gắn với Account ID từ phiên. Nếu tải thất bại, hiển thị lỗi và cho phép thử lại hoặc rời trang.
3. Nếu người dùng chưa có ticket, hiển thị trạng thái rỗng và đường dẫn Submit Request (F-02).
4. Nếu có ticket, hiển thị danh sách cá nhân, sắp xếp theo thời điểm tạo từ mới đến cũ.
5. Người dùng có ba lựa chọn: tìm kiếm/lọc, mở chi tiết hoặc rời trang.
6. Khi tìm kiếm/lọc, hệ thống áp dụng từ khóa mã hoặc tiêu đề và bộ lọc trạng thái trong phạm vi ticket cá nhân. Nếu không có kết quả, người dùng có thể đổi hoặc xóa bộ lọc. Nếu có kết quả, hiển thị danh sách đã lọc.
7. Khi chọn một ticket, hệ thống chuyển sang luồng xem chi tiết tại sơ đồ 5.2.

**Ví dụ:** Nhân viên demo.employee muốn tìm yêu cầu IT-1043 về Printer 01 (EQ-009) dùng chung, chọn Open rồi nhập Printer để thu hẹp kết quả.

## 2. Sơ đồ 5.2 – Xem chi tiết và hành động có thể thực hiện

**Mục đích:** Giúp Employee biết kết quả hỗ trợ và xác định thời điểm cần xác nhận.

1. Employee chọn ticket trên danh sách hoặc mở trực tiếp liên kết chi tiết.
2. Hệ thống kiểm tra phiên và quyền Employee một lần nữa. Sau đó kiểm tra ticket có thuộc Account ID hiện tại hay không.
3. Nếu ticket không tồn tại hoặc thuộc người khác, hiển thị thông báo chung và kết thúc, không tiết lộ nội dung.
4. Nếu đủ quyền, hệ thống tải dữ liệu và lịch sử xử lý được phép hiển thị. Lỗi tải có thể thử lại; mỗi lần thử kiểm tra lại quyền.
5. Hệ thống hiển thị trạng thái hiện tại, tiêu đề, mô tả, thiết bị liên quan (nếu có), kết quả xử lý và lịch sử dành cho người gửi.
6. Nếu trạng thái Resolved, hiển thị nút Confirm Resolution để chuyển sang F-05. Với trạng thái khác, hiển thị tiến độ và thông tin tương ứng.
7. Nhân viên có thể xác nhận nếu đủ điều kiện, quay lại My Requests hoặc tải lại để xem dữ liệu cập nhật. F-05 kiểm tra trạng thái lần nữa khi nhận xác nhận.

| Trạng thái | Ý nghĩa và hành động |
| --- | --- |
| Open | Yêu cầu đã gửi; tiếp tục theo dõi. |
| In Progress | IT đang xử lý; xem nội dung và tiến độ. |
| Resolved | Có kết quả xử lý; kiểm tra và chuyển sang F-05 để xác nhận. |
| Closed | Đã hoàn tất; xem lại lịch sử. |

**Ví dụ:** IT hỗ trợ cấu hình preview cho iPad 01 (EQ-003) tại Table 1 và chuyển IT-1040 sang Resolved. Khi nhân viên tải lại chi tiết, kết quả mới xuất hiện cùng nút xác nhận. Nhân viên thử phát nội dung preview trước khi xác nhận tại F-05.

## 3. Mối liên hệ giữa hai sơ đồ

| Sơ đồ | Vai trò |
| --- | --- |
| 5.1 | Tìm và chọn một ticket trong danh sách cá nhân. |
| 5.2 | Kiểm tra quyền sở hữu, hiển thị chi tiết và điều hướng sang xác nhận khi đủ điều kiện. |

F-03 đọc dữ liệu được tạo bởi F-02 và cập nhật bởi F-04/F-05. Ticket Guest sử dụng luồng F-11 riêng.
