# F-07 – Giải thích luồng quản lý thiết bị

Nguồn: [F-07_Equipment_Management.md](../F-07_Equipment_Management.md), [Device.md](../../00.Planning/input/Device.md).

## 1. Sơ đồ 5.1 – Xem và lọc danh sách thiết bị

**Mục đích:** IT biết thiết bị nào đang ở đâu, tình trạng và nhu cầu bảo trì thế nào.

1. IT mở Equipment List. Hệ thống kiểm tra quyền IT Support và tải danh sách thiết bị cùng loại/vị trí tham chiếu.
2. Nếu tải lỗi, hiển thị lỗi và cho phép thử lại hoặc rời trang. Nếu chưa có hồ sơ, hiển thị trạng thái rỗng.
3. IT xem danh sách hoặc tìm theo tên, mã, loại, vị trí; lọc theo Condition và Maintenance Need.
4. Nếu có kết quả, hiển thị danh sách phù hợp; nếu không có, cho phép thay đổi bộ lọc.
5. IT có thể tạo hồ sơ mới, mở chi tiết hồ sơ để xem thông tin và lịch sử ticket hoặc rời trang.

**Ví dụ:** Chọn BO-MR-01 để xem TV Display và Screen Sharing Device, BO-WS-01 để xem thiết bị Table 1 hoặc BO-WS-00 để xem Printer dùng chung. Chọn Needs Maintenance để tập trung vào thiết bị đã được đánh giá cần bảo trì.

## 2. Sơ đồ 5.2 – Tạo hoặc cập nhật hồ sơ thiết bị

1. IT chọn tạo/sửa và hệ thống kiểm tra quyền.
2. Khi tạo mới, nhập mã duy nhất; hệ thống khởi tạo Condition và Maintenance Need = Unknown do thiết bị chưa được kiểm tra. Khi chỉnh sửa, hệ thống tải hồ sơ và phiên bản hiện tại.
3. IT nhập tên, loại thiết bị, vị trí và người sử dụng nếu có. Thiết bị dùng chung hoặc chưa xác định người dùng có thể để trống.
4. Nếu Cancel, không lưu thay đổi. Nếu Save, hệ thống kiểm tra quyền, mã, loại/vị trí tham chiếu, người sử dụng và phiên bản.
5. Nếu lỗi, IT chỉnh thông tin hoặc tải lại hồ sơ. Nếu hợp lệ, hệ thống lưu và hiển thị chi tiết đã cập nhật. Trường hợp lưu lỗi được thông báo và có thể thử lại.

Mã hồ sơ được giữ ổn định sau khi tạo để các ticket liên quan tiếp tục trỏ đúng thiết bị.

## 3. Sơ đồ 5.3 – Đánh giá và ghi nhận bảo trì

1. IT mở hồ sơ và xác thực quyền, xem tình trạng và ticket liên quan.
2. IT kiểm tra thực tế, cập nhật Condition (tình trạng hoạt động).
3. IT đánh giá Maintenance Need (nhu cầu bảo trì): Unknown nếu chưa đánh giá; Not Required nếu chưa cần; Needs Maintenance nếu cần kiểm tra/bảo trì và ghi lý do.
4. Nếu chưa bảo trì, giữ nguyên ngày bảo trì gần nhất và ghi nhận đánh giá mới. Nếu đã thực hiện, nhập ngày thực tế, kết quả và đánh giá lại hai trạng thái.
5. Hệ thống kiểm tra dữ liệu và phiên bản hồ sơ. Nếu nhu cầu Needs Maintenance thiếu lý do hoặc thông tin không hợp lệ, yêu cầu bổ sung. Nếu thành công, cập nhật hồ sơ và số liệu lọc.

| Tình huống | Condition | Maintenance Need |
| --- | --- | --- |
| Chưa kiểm tra | Unknown | Unknown |
| Hoạt động bình thường, chưa cần bảo trì | Operational | Not Required |
| Laptop 03 (EQ-008) tại Table 1 vẫn hoạt động nhưng IT xác nhận cần kiểm tra nguồn sạc | Operational | Needs Maintenance |
| Thiết bị đang sửa chữa | Under Repair | Needs Maintenance (nếu vẫn cần) |

Hai cột được đánh giá độc lập. Ví dụ, sau khi đóng IT-1048 về lỗi sạc Laptop 03 (EQ-008), nhu cầu bảo trì bộ nguồn vẫn có thể tồn tại nếu IT đánh giá còn cần.

## 4. Sơ đồ 5.4 – Chọn thiết bị và xem lịch sử ticket

1. Hệ thống xác định ngữ cảnh truy cập. Nếu nhân viên đang mở form F-02 hoặc F-10, hệ thống chỉ hiển thị mã, tên và vị trí để chọn thiết bị hoặc bỏ qua.
2. Nếu đang ở hồ sơ quản lý, hệ thống kiểm tra quyền IT Support trước khi cung cấp lịch sử ticket liên quan.
3. Với IT hợp lệ, hệ thống lấy ticket đã liên kết theo định danh thiết bị. Nếu chưa có ticket, hiển thị trạng thái rỗng.
4. IT chọn một ticket để mở trong F-04; chức năng đích tiếp tục kiểm tra quyền.

**Ví dụ:** Nhân viên báo lỗi hàng đợi in và tạo IT-1043 liên kết EQ-009 Printer 01 tại Shared Workspace. Sau đó IT mở EQ-009 để xem các ticket liên quan đến máy in này. Nhân viên không được cấp quyền xem toàn bộ lịch sử của thiết bị chỉ vì đã chọn nó.

## 5. Mối liên hệ giữa bốn sơ đồ

| Sơ đồ | Vai trò |
| --- | --- |
| 5.1 | Tìm thiết bị theo vị trí, tình trạng và nhu cầu bảo trì. |
| 5.2 | Tạo và duy trì thông tin định danh của thiết bị. |
| 5.3 | Ghi dữ liệu kiểm tra và bảo trì thực tế. |
| 5.4 | Liên kết hoạt động hỗ trợ IT với hồ sơ thiết bị. |
