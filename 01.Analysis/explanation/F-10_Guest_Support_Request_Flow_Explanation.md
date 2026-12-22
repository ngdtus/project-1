# F-10 – Giải thích luồng gửi yêu cầu Guest

Nguồn: [F-10_Guest_Support_Request.md](../F-10_Guest_Support_Request.md).

## 1. Sơ đồ 5.1 – Gửi yêu cầu không đăng nhập

**Mục đích:** Nhân viên có thể báo sự cố nhanh ngay cả khi chưa có tài khoản hoặc gặp lỗi đăng nhập.

1. Người dùng mở Quick Support Request. Hệ thống kiểm tra ngữ cảnh: Employee đã đăng nhập chuyển F-02, IT Support quay về khu vực IT, còn Guest mở form công khai.
2. Guest nhập tên, tiêu đề, nhóm vấn đề và mô tả. Tên dùng để IT nhận biết khi hỗ trợ trực tiếp.
3. Guest chọn thiết bị nếu biết mã/tên/vị trí; nếu không xác định được thiết bị, để trống.
4. Nếu Cancel trước khi gửi, quay về portal mà không tạo ticket. Nếu Submit, hệ thống kiểm tra ngữ cảnh, dữ liệu, thiết bị và giới hạn gửi.
5. Nếu không hợp lệ, hệ thống thông báo lỗi để sửa hoặc thử lại sau. Nếu hợp lệ, hệ thống chuẩn bị ticket Guest Open, mã riêng và lưu dữ liệu.
6. Khi ticket đã được lưu hoặc tìm thấy kết quả của lần gửi trước, hệ thống hiển thị thông báo thành công và mã ticket.
7. Nếu kết quả chưa xác định, Guest có thể thử lại với định danh lần gửi ban đầu để tránh tạo ticket trùng.

**Ví dụ:** Nhân viên tên Linh báo TV Display 01 (EQ-006) tại Meeting Room (BO-MR-01) hiển thị No Signal, chọn Meeting & Presentation và nhập mô tả lỗi. Sau khi gửi, Linh nhận mã tra cứu để theo dõi yêu cầu mà không cần đăng nhập; IT-1047 minh họa tình huống này.

## 2. Sơ đồ 5.2 – Nhận và lưu mã ticket

1. Hệ thống hiển thị thông báo gửi thành công, mã riêng và trạng thái Open tại thời điểm tạo ticket.
2. Hệ thống nhắc Guest giữ mã. Người có mã hợp lệ có thể truy cập ticket Guest tương ứng, vì vậy nên lưu riêng.
3. Nếu Guest chọn Copy, hệ thống thử sao chép mã. Khi thành công, hiển thị xác nhận; nếu không sao chép được, mã vẫn được hiển thị để ghi lại thủ công.
4. Guest có thể chọn Track Request để mở F-11 hoặc quay về portal sau khi lưu mã.

Nếu mất mã sau khi rời trang, Guest liên hệ IT trực tiếp hoặc gửi yêu cầu mới nếu cần. Hệ thống không tra cứu hoặc trả lại mã chỉ dựa vào tên người gửi.

## 3. Sơ đồ 5.3 – Kiểm tra dữ liệu và thử gửi lại an toàn

1. Hệ thống nhận dữ liệu Guest, kiểm tra ngữ cảnh và giới hạn gửi. Nếu vượt giới hạn, hiển thị thông báo thử lại sau.
2. Hệ thống kiểm tra định danh riêng của lần gửi. Nếu cùng lần gửi đã được lưu, chỉ trả kết quả cũ cho người đang giữ đúng quyền retry.
3. Nếu chưa lưu, kiểm tra tên, tiêu đề, Category, mô tả và thiết bị. Nếu dữ liệu thiếu hoặc sai, trả lỗi để sửa; có thể bỏ thiết bị tùy chọn.
4. Hệ thống sinh mã tra cứu khó đoán, lưu ticket và thông tin retry nhất quán.
5. Khi lưu thành công, hiển thị mã. Nếu kết quả chưa xác định, kiểm tra lần gửi trước hoặc cung cấp khả năng thử lại, tránh tạo trùng.

**Ví dụ:** Guest gửi yêu cầu về Scanner 01 (EQ-010) tại Shared Equipment không lưu được PDF nhưng mất mạng sau khi hệ thống đã lưu. Nếu lần gửi lại mang đúng định danh riêng, hệ thống trả mã ticket ban đầu. Người khác nhập cùng tên và mô tả không được nhận mã của ticket này.

## 4. Mối liên hệ giữa ba sơ đồ

| Sơ đồ | Vai trò |
| --- | --- |
| 5.1 | Toàn bộ hành trình gửi yêu cầu Guest. |
| 5.2 | Cung cấp và giúp Guest lưu mã truy cập riêng. |
| 5.3 | Kiểm tra dữ liệu và lưu an toàn, tránh ticket trùng. |

Ticket Guest và Employee được IT xử lý cùng danh sách F-04; ticket Guest được theo dõi tại F-11.
