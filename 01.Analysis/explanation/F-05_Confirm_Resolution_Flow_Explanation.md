# F-05 – Giải thích luồng xác nhận kết quả xử lý

Nguồn: [F-05_Confirm_Resolution.md](../F-05_Confirm_Resolution.md).

## 1. Sơ đồ 5.1 – Kiểm tra người gửi và trạng thái ticket

**Mục đích:** Chỉ người có quyền trên một ticket Resolved được thực hiện xác nhận kết quả.

1. Người gửi mở chi tiết ticket. Employee truy cập qua My Requests (F-03). Guest truy cập bằng mã ticket tại F-11.
2. Với Employee, hệ thống kiểm tra phiên và quyền sở hữu ticket. Với Guest, hệ thống kiểm tra mã và quyền trên đúng ticket Guest tương ứng.
3. Nếu không đủ quyền, hiển thị thông báo lỗi và không tiết lộ dữ liệu ngoài quyền.
4. Nếu đủ quyền, tải trạng thái và kết quả mới nhất do IT cung cấp.
5. Nếu ticket chưa Resolved, hiển thị trạng thái hiện tại mà không cung cấp hành động xác nhận mới.
6. Nếu ticket Resolved, hiển thị kết quả xử lý và hai lựa chọn để người gửi kiểm tra và ra quyết định.

## 2. Sơ đồ 5.2 – Xác nhận hoặc yêu cầu tiếp tục hỗ trợ

**Mục đích:** Quyết định ticket đã thực sự hoàn tất hay cần tiếp tục xử lý.

### Bước 1 – Người gửi kiểm tra kết quả

| Lựa chọn | Ý nghĩa | Phản hồi |
| --- | --- | --- |
| Confirm Resolved | Vấn đề đã được giải quyết. | Có thể nhập hoặc bỏ qua. |
| Still Need Support | Vấn đề vẫn tồn tại. | Bắt buộc mô tả vấn đề còn gặp. |

Nếu chọn Still Need Support nhưng chưa có nội dung phản hồi, hệ thống yêu cầu bổ sung trước khi tiếp tục.

### Bước 2 – Gửi hoặc hủy quyết định

1. Người gửi xem lại lựa chọn và phản hồi.
2. Nếu Cancel trước khi gửi, quay về chi tiết và không thay đổi trạng thái.
3. Nếu Submit, hệ thống kiểm tra lại quyền truy cập, trạng thái và phiên bản kết quả đang được xem.
4. Nếu không đủ quyền, ticket đã đổi trạng thái hoặc kết quả đã được thay bằng lượt mới, từ chối hành động cũ và làm mới dữ liệu được phép xem.
5. Nếu quyền hợp lệ nhưng nội dung quyết định hoặc phản hồi không hợp lệ, báo lỗi để người gửi chỉnh sửa.
6. Nếu mọi dữ liệu hợp lệ, hệ thống xác định trạng thái đích từ lựa chọn.

### Bước 3 – Lưu quyết định và hiển thị kết quả

| Quyết định | Chuyển trạng thái | Kết quả |
| --- | --- | --- |
| Confirm Resolved | Resolved → Closed | Ticket hoàn tất, IT có thể xem lịch sử. |
| Still Need Support | Resolved → In Progress | IT nhận phản hồi và tiếp tục xử lý. |

Hệ thống lưu quyết định, trạng thái và lịch sử cùng nhau. Nếu thành công, hiển thị kết quả mới và quay lại chi tiết. Nếu thất bại hoặc chưa xác định kết quả, kiểm tra lần gửi trước và cho phép thử lại an toàn.

**Ví dụ:** IT đã hỗ trợ Scanner 01 (EQ-010) tại Shared Equipment không lưu được PDF và chuyển IT-1044 sang Resolved. Guest dùng mã tra cứu, thử quét và lưu tài liệu. Nếu thành công, chọn Confirm Resolved. Nếu vẫn lỗi lưu PDF, nhập hiện tượng còn gặp; ticket quay về In Progress.

## 3. Sơ đồ 5.3 – Xử lý xác nhận lặp hoặc đã cũ

**Mục đích:** Tránh đóng ticket sai lượt xử lý hoặc ghi nhận cùng một xác nhận nhiều lần.

1. Hệ thống nhận thao tác xác nhận; kiểm tra quyền người gửi vẫn hợp lệ.
2. Nếu cùng một lần xác nhận đã được lưu, trả lại quyết định đã ghi nhận và trạng thái hiện tại được phép xem, không tạo thêm lịch sử.
3. Nếu là lần gửi mới, kiểm tra ticket vẫn Resolved và thuộc đúng phiên bản kết quả mà người gửi đã đọc.
4. Nếu trạng thái hoặc phiên bản đã đổi, trả thông báo hành động cũ và yêu cầu tải lại.
5. Nếu phù hợp, kiểm tra lựa chọn cùng phản hồi bắt buộc. Dữ liệu không hợp lệ được trả về để sửa.
6. Hệ thống lưu chuyển trạng thái, phản hồi, lịch sử và định danh lần gửi cùng một giao dịch; kiểm tra rằng phiên bản hiện tại chưa bị thay đổi trong lúc lưu.
7. Nếu lưu thành công, trả trạng thái mới. Nếu không thành công hoặc chưa rõ kết quả, kiểm tra lần gửi trước hoặc thông báo cho phép thử lại.

**Ví dụ:** Guest báo Scanner 01 (EQ-010) vẫn không lưu PDF, đưa IT-1044 về In Progress. IT kiểm tra lại thư mục lưu và chuyển Resolved lần nữa. Một form xác nhận từ lượt xử lý trước không thể dùng để đóng ticket mới này; người gửi phải đọc và xác nhận kết quả mới.

## 4. Mối liên hệ giữa ba sơ đồ

| Sơ đồ | Vai trò |
| --- | --- |
| 5.1 | Xác định người gửi có quyền và ticket có đang chờ xác nhận không. |
| 5.2 | Ghi nhận quyết định nghiệp vụ của người gửi. |
| 5.3 | Bảo đảm xác nhận được lưu đúng lượt, không trùng và không ghi đè thay đổi mới. |

F-05 chỉ cập nhật quyết định về ticket; hồ sơ tình trạng và nhu cầu bảo trì của thiết bị tiếp tục được quản lý tại F-07.
