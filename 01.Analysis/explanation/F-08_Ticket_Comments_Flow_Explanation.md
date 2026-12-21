# F-08 – Giải thích luồng trao đổi trong ticket

Nguồn: [F-08_Ticket_Comments.md](../F-08_Ticket_Comments.md).

## 1. Sơ đồ 5.1 – Xem hội thoại của ticket

1. Người dùng mở phần trao đổi ở chi tiết ticket.
2. Hệ thống kiểm tra quyền tương ứng: Employee phải là chủ ticket, Guest phải có mã của đúng ticket Guest, IT Support phải có phiên hợp lệ.
3. Nếu thiếu quyền, từ chối và không hiển thị comment. Nếu hợp lệ, tải danh sách comment và trạng thái ticket. Lỗi tải cho phép thử lại.
4. Hệ thống hiển thị nội dung theo thứ tự từ cũ đến mới, kèm người gửi, thời điểm. Nếu chưa có comment, hiển thị rỗng.
5. Nếu ticket Closed, chỉ hiển thị lịch sử. Nếu Open, In Progress hoặc Resolved, hiển thị thêm form nhập comment.

## 2. Sơ đồ 5.2 – Gửi comment và thử lại an toàn

1. Người dùng nhập nội dung. Nếu Cancel, không lưu comment. Nếu Submit, hệ thống kiểm tra lại quyền.
2. Nếu không có quyền, từ chối gửi. Nếu hợp lệ, hệ thống kiểm tra cùng lần gửi đã được lưu chưa. Nếu có, trả comment cũ.
3. Với lần gửi mới, kiểm tra ticket còn được phép nhận comment hay không. Nếu đã Closed trong lúc nhập, từ chối comment mới và hiển thị lịch sử chỉ đọc.
4. Kiểm tra nội dung không rỗng. Nếu lỗi, giữ nội dung để sửa.
5. Hệ thống gán danh tính người gửi và thời điểm, lưu comment trong điều kiện ticket vẫn được phép nhận trao đổi.
6. Nếu lưu thành công, cập nhật hội thoại. Nếu kết quả chưa xác định, kiểm tra lần gửi trước hoặc cho phép thử lại, tránh gửi trùng.

**Ví dụ:** Trong IT-1045, IT hỏi nhân viên đã kiểm tra kết nối màn hình Desktop 02 (EQ-011) tại Table 1 chưa. Nhân viên trả lời trong ticket và mô tả thêm trạng thái đèn nguồn. Nếu ticket đang Resolved nhưng sự cố vẫn tồn tại, nhân viên dùng Still Need Support trong F-05 để đưa ticket trở lại In Progress; gửi comment đơn thuần không thực hiện chuyển trạng thái.

## 3. Mối liên hệ giữa hai sơ đồ

| Sơ đồ | Vai trò |
| --- | --- |
| 5.1 | Kiểm soát quyền đọc và khả năng trao đổi theo trạng thái. |
| 5.2 | Lưu trao đổi mới an toàn, không ghi trùng và không thay đổi trạng thái ticket. |

F-08 có mức Should. Phản hồi xác nhận bắt buộc của F-05 vẫn hoạt động kể cả khi chưa triển khai F-08.
