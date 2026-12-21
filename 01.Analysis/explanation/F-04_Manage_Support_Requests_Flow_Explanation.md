# F-04 – Giải thích luồng quản lý và xử lý yêu cầu hỗ trợ

Nguồn: [F-04_Manage_Support_Requests.md](../F-04_Manage_Support_Requests.md).

## 1. Sơ đồ 5.1 – Mở hàng đợi và chọn ticket

**Mục đích:** IT Support tiếp nhận yêu cầu từ Employee và Guest tập trung tại một nơi.

1. IT mở Manage Support Requests. Hệ thống kiểm tra phiên và vai trò IT Support. Người không có quyền sẽ bị từ chối hoặc được yêu cầu đăng nhập.
2. Hệ thống tải ticket từ cả hai luồng gửi yêu cầu. Nếu lỗi tải, IT có thể thử lại; nếu chưa có ticket, hiển thị trạng thái rỗng.
3. Hàng đợi mặc định hiển thị ticket chưa Closed, theo thời điểm tạo cũ nhất trước. IT có thể lọc Closed hoặc All để tra cứu.
4. IT tìm theo mã, tiêu đề, tên người gửi hoặc lọc theo trạng thái, nhóm vấn đề và Priority. Hệ thống hiển thị ticket phù hợp hoặc thông báo không có kết quả.
5. IT chọn một ticket. Hệ thống tải chi tiết và lịch sử hiện tại. Nếu không mở được, hiển thị thông báo và quay về danh sách.
6. Nếu tải được ticket, hiển thị các thao tác phù hợp với trạng thái và chuyển sang luồng xử lý.

## 2. Sơ đồ 5.2 – Phân loại, xử lý và giải quyết ticket

**Mục đích:** Đưa một yêu cầu từ khi tiếp nhận đến khi có kết quả để người gửi xác nhận.

### Bước 1 – Kiểm tra trạng thái

| Trạng thái | Hành động IT |
| --- | --- |
| Open | Đọc yêu cầu, phân loại Priority và chọn Start Work để chuyển In Progress. |
| In Progress | Tiếp tục chẩn đoán, hướng dẫn và khắc phục. |
| Resolved | Xem kết quả đã cung cấp, chờ người gửi xác nhận. |
| Closed | Tra cứu lịch sử đã hoàn tất. |

Khi chuyển từ Open sang In Progress, hệ thống kiểm tra lại quyền, dữ liệu, trạng thái hiện tại và lưu thay đổi. Nếu lỗi hoặc có xung đột, IT tải lại ticket trước khi tiếp tục.

### Bước 2 – Xác định thiết bị và nhu cầu bảo trì

1. IT kiểm tra hiện tượng mô tả trong ticket.
2. Nếu xác định được thiết bị, IT kiểm tra hoặc liên kết hồ sơ phù hợp với mã, tên và vị trí.
3. Nếu nhận thấy cần bảo trì, IT điều hướng sang F-07 để ghi lý do và nhu cầu bảo trì của thiết bị, sau đó tiếp tục xử lý ticket.
4. Nếu chưa xác định được thiết bị hoặc không cần bảo trì, IT tiếp tục xử lý với thông tin hiện có.

### Bước 3 – Ghi kết quả

- **Vấn đề chưa được xử lý:** IT lưu các cập nhật hiện tại và giữ In Progress để tiếp tục hỗ trợ.
- **Vấn đề đã được xử lý:** IT nhập phương án/kết quả rõ ràng dành cho người gửi và chọn Resolve. Hệ thống kiểm tra quyền, trạng thái và nội dung trước khi lưu Resolved.

Nếu lưu thất bại hoặc dữ liệu đã thay đổi, IT nhận thông báo và tải lại ticket. Sau khi lưu Resolved thành công, người gửi có thể xem kết quả qua F-03 hoặc F-11 và xác nhận tại F-05.

**Ví dụ:** Guest gửi IT-1047 vì TV Display 01 (EQ-006) tại Meeting Room (BO-MR-01) báo No Signal. IT đánh giá Priority, chuyển In Progress, kiểm tra đúng nguồn tín hiệu và ghi kết quả sau khi thử hiển thị thành công. IT chuyển Resolved khi có phương án xử lý. Nếu phát hiện thiết bị cần sửa chữa, IT ghi nhu cầu bảo trì tại F-07 theo tình trạng thực tế.

## 3. Sơ đồ 5.3 – Lưu cập nhật và xử lý thay đổi đồng thời

**Mục đích:** Bảo đảm IT cập nhật đúng ticket, đúng trạng thái hiện tại và bảo toàn lịch sử.

1. IT gửi thay đổi. Hệ thống kiểm tra quyền IT Support; không đủ quyền thì từ chối.
2. Hệ thống tải trạng thái và phiên bản ticket hiện tại. Nếu ticket không tồn tại hoặc phiên bản đã đổi kể từ lúc mở form, trả lỗi hoặc thông báo xung đột, yêu cầu tải lại.
3. Nếu phiên bản phù hợp, hệ thống kiểm tra trường nào được phép cập nhật và quy tắc chuyển trạng thái. Ví dụ, không thể Resolve ticket In Progress khi thiếu kết quả xử lý.
4. Nếu hợp lệ, hệ thống lưu thay đổi và lịch sử cùng một giao dịch dữ liệu.
5. Nếu lưu không thành công hoặc đã có thay đổi đồng thời, thông báo lỗi và làm mới dữ liệu. Không ghi đè nội dung mới hoặc lưu lịch sử một phần.
6. Khi thành công, IT nhận ticket mới nhất. Employee hoặc Guest có thể xem thông tin dành cho người gửi khi tải lại trang chi tiết.

**Ví dụ:** Hai nhân viên IT cùng mở IT-1045 về Desktop 02 (EQ-011) tại Table 1 đang In Progress. Một người lưu kết quả trước và chuyển Resolved. Người còn lại cố lưu nội dung từ phiên bản cũ sẽ nhận thông báo xung đột, tránh làm mất kết quả đã ghi nhận.

## 4. Mối liên hệ giữa ba sơ đồ

| Sơ đồ | Vai trò |
| --- | --- |
| 5.1 | Tìm và chọn yêu cầu cần xử lý. |
| 5.2 | Thực hiện nghiệp vụ phân loại và giải quyết ticket. |
| 5.3 | Kiểm tra và lưu từng thay đổi một cách nhất quán. |

Sau khi IT chuyển ticket Resolved, quyết định tiếp theo thuộc người gửi tại F-05. Nếu cần hỗ trợ tiếp, ticket trở lại In Progress và xuất hiện trong hàng đợi IT.
