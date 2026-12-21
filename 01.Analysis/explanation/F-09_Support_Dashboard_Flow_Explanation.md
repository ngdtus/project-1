# F-09 – Giải thích luồng Dashboard hỗ trợ IT

Nguồn: [F-09_Support_Dashboard.md](../F-09_Support_Dashboard.md).

## 1. Sơ đồ 5.1 – Tải và cập nhật dashboard

**Mục đích:** IT nắm nhanh khối lượng ticket và thiết bị cần bảo trì.

1. IT mở Support Dashboard. Hệ thống kiểm tra phiên và quyền IT Support. Nếu không đủ quyền, yêu cầu đăng nhập hoặc từ chối.
2. Hệ thống tải dữ liệu tổng hợp từ ticket và hồ sơ thiết bị. Nếu lỗi, hiển thị thông báo và lựa chọn Refresh; không thay lỗi bằng số 0.
3. Hệ thống tính tổng ticket, số lượng theo trạng thái hiện tại, Category và Maintenance Need của thiết bị.
4. Hệ thống hiển thị thẻ, bảng/biểu đồ đơn giản và thời điểm chụp dữ liệu. Không có hồ sơ thật thì hiển thị 0.
5. IT có thể Refresh để xem số liệu mới, chọn một chỉ số để mở danh sách nguồn hoặc rời trang.

| Chỉ số | Cách hiểu |
| --- | --- |
| Total Tickets | Tất cả ticket Employee và Guest, kể cả Closed. |
| Pending Tickets | Tổng Open, In Progress và Resolved; Resolved vẫn chờ xác nhận. |
| Tickets by Category | Số lượng theo nhóm vấn đề hiện tại. |
| Needs Maintenance | Số hồ sơ thiết bị có nhu cầu bảo trì bằng Needs Maintenance. Unknown không tính vào chỉ số này. |

Trong bộ 12 request mẫu, 4 Open + 3 In Progress + 3 Resolved + 2 Closed = 12 ticket tổng và 10 ticket chưa đóng. Một thiết bị có nhiều ticket vẫn chỉ tính là một thiết bị trong thống kê Equipment.

## 2. Sơ đồ 5.2 – Mở danh sách chi tiết từ chỉ số

1. IT chọn chỉ số trên dashboard.
2. Hệ thống xác định loại chỉ số: tổng/trạng thái ticket hoặc Category dẫn tới F-04; tổng thiết bị hoặc Needs Maintenance dẫn tới F-07.
3. Hệ thống chuẩn bị bộ lọc tương ứng và mở chức năng đích.
4. Chức năng đích kiểm tra quyền và tải hồ sơ hiện tại. Nếu thành công, hiển thị các bản ghi phù hợp; nếu lỗi, thông báo tại trang đích.

**Ví dụ:** Giả sử sau khi khảo sát IT đánh dấu EQ-008 Laptop 03 tại Table 1 và EQ-009 Printer 01 dùng chung là Needs Maintenance, Dashboard hiển thị 2 hồ sơ cần bảo trì. Chọn chỉ số để mở danh sách hai thiết bị; nếu một hồ sơ được cập nhật Not Required, chỉ số còn 1. Dữ liệu mẫu ban đầu có Maintenance Need = Unknown.

## 3. Mối liên hệ giữa hai sơ đồ

| Sơ đồ | Vai trò |
| --- | --- |
| 5.1 | Đọc bức tranh tổng quan và làm mới số liệu. |
| 5.2 | Đi từ số liệu đến danh sách gốc có thể xử lý ở F-04 hoặc F-07. |

F-09 có mức Could/Optional, triển khai khi các nghiệp vụ bắt buộc đã hoạt động ổn định.
