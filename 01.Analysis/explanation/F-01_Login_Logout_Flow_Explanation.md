# F-01 – Giải thích luồng đăng nhập và đăng xuất

Tài liệu giải thích bằng tiếng Việt ba Activity Diagram trong [F-01_Login_Logout.md](../F-01_Login_Logout.md).

## 1. Sơ đồ 5.1 – Đăng nhập và phân quyền theo vai trò

**Mục đích:** Xác định người dùng đang truy cập hệ thống với tư cách khách (Guest), nhân viên (Employee) hay nhân viên hỗ trợ IT (IT Support), sau đó điều hướng đến chức năng phù hợp.

### Bước 1 – Kiểm tra phiên đăng nhập

1. Người dùng mở hệ thống (`User opens system`).
2. Hệ thống kiểm tra phiên đăng nhập hiện tại (`Valid session?`).
3. Nếu phiên còn hiệu lực, hệ thống chuyển thẳng đến bước xác định vai trò.
4. Nếu chưa có phiên hoặc phiên không còn hiệu lực, hệ thống hiển thị trang hỗ trợ công khai (`Display public support portal`).

### Bước 2 – Lựa chọn chức năng dành cho Guest

Tại trang hỗ trợ công khai, người dùng lựa chọn một trong bốn chức năng.

| Lựa chọn trên sơ đồ | Ý nghĩa | Kết quả |
| --- | --- | --- |
| Read guide | Đọc hướng dẫn sử dụng | Mở Knowledge Base (F-06). |
| Quick support request | Gửi yêu cầu hỗ trợ nhanh | Mở form gửi yêu cầu Guest (F-10). |
| Track request | Tra cứu yêu cầu đã gửi | Mở trang tra cứu bằng mã ticket (F-11). |
| Login | Đăng nhập bằng tài khoản có sẵn | Hiển thị form đăng nhập. |

Ba lựa chọn đầu chuyển người dùng đến tính năng tương ứng và kết thúc sơ đồ F-01 tại điểm đó. Người dùng tiếp tục các bước nghiệp vụ trong từng tính năng.

### Bước 3 – Nhập và kiểm tra thông tin đăng nhập

1. Khi người dùng chọn Login, hệ thống hiển thị form.
2. Người dùng nhập tên đăng nhập (username) và mật khẩu (password).
3. Hệ thống kiểm tra các trường bắt buộc (`Required fields complete?`). Nếu còn thiếu, hệ thống hiển thị lỗi tại trường tương ứng và cho phép nhập lại.
4. Nếu đã nhập đủ thông tin, hệ thống kiểm tra xem người dùng có được phép tiếp tục thử đăng nhập hay không (`Login attempt allowed?`).
5. Nếu đang bị giới hạn do nhiều lần thử, hệ thống thông báo cần chờ trước khi thử lại. Người dùng có thể quay lại form để thử sau hoặc trở về trang hỗ trợ Guest.
6. Nếu được phép thử, hệ thống xác thực thông tin đăng nhập và kiểm tra trạng thái tài khoản (`Validate credentials and account status`).

### Bước 4 – Xử lý kết quả xác thực

- **Thất bại:** Hệ thống hiển thị thông báo đăng nhập không thành công. Người dùng có thể nhập lại thông tin hoặc quay về trang hỗ trợ Guest.
- **Thành công:** Hệ thống tạo phiên đăng nhập (`Create authenticated session`) và xác định vai trò từ thông tin tài khoản đã được xác thực.

### Bước 5 – Điều hướng theo vai trò

| Vai trò được xác định | Kết quả |
| --- | --- |
| Employee | Mở Employee Portal, nơi nhân viên gửi yêu cầu và theo dõi các ticket cá nhân. |
| IT Support | Mở IT Support Workspace, nơi IT quản lý ticket, thiết bị và bài hướng dẫn. |
| Invalid role | Hủy phiên, từ chối truy cập và đưa người dùng về trang hỗ trợ công khai. |

**Ví dụ:** Một nhân viên dùng Laptop 02 (EQ-005) tại Table 1 (BO-WS-01) gặp sự cố đăng nhập dịch vụ nội bộ vẫn có thể mở Quick Support Request, nhập tên và gửi yêu cầu hỗ trợ. Nếu đăng nhập thành công bằng tài khoản Employee, người dùng được điều hướng đến khu vực quản lý yêu cầu cá nhân.

## 2. Sơ đồ 5.2 – Truy cập chức năng yêu cầu quyền

**Mục đích:** Kiểm tra một người dùng có đủ quyền thực hiện thao tác hoặc xem dữ liệu cụ thể hay không.

### Bước 1 – Kiểm tra phiên đăng nhập

Khi người dùng truy cập một chức năng được bảo vệ, hệ thống kiểm tra phiên xác thực (`Valid session?`).

- Nếu không có phiên hợp lệ, hệ thống yêu cầu đăng nhập. Người dùng có thể đăng nhập qua F-01 hoặc quay về trang hỗ trợ công khai.
- Nếu có phiên hợp lệ, hệ thống tiếp tục kiểm tra quyền của vai trò.

### Bước 2 – Kiểm tra quyền theo vai trò

Hệ thống xác định vai trò tài khoản có được phép thực hiện chức năng đó hay không (`Role permits action?`).

- Nếu không đủ quyền, hệ thống hiển thị thông báo từ chối truy cập (`Access denied`).
- Nếu đủ quyền, hệ thống tiếp tục kiểm tra quyền đối với dữ liệu cụ thể.

### Bước 3 – Kiểm tra quyền đối với dữ liệu

Hệ thống kiểm tra người dùng có quyền truy cập đối tượng được yêu cầu hay không (`Resource access permitted?`).

- Nếu không đủ quyền đối với đối tượng, hệ thống từ chối truy cập.
- Nếu có đủ quyền, hệ thống cho phép xem hoặc thực hiện thao tác được yêu cầu.

| Tình huống | Kết quả |
| --- | --- |
| Guest truy cập My Requests | Yêu cầu đăng nhập. |
| Employee mở ticket của chính mình | Cho phép truy cập. |
| Employee mở ticket của nhân viên khác | Từ chối do thiếu quyền đối với ticket đó. |
| Employee truy cập chức năng chỉnh sửa hồ sơ thiết bị | Từ chối do vai trò Employee thiếu quyền quản lý. |
| IT Support truy cập Equipment Management | Cho phép thực hiện các thao tác quản lý được cấp quyền. |

Sơ đồ này áp dụng cho chức năng cần đăng nhập. Luồng tra cứu ticket Guest bằng mã hợp lệ được xử lý trong F-11, theo quy tắc truy cập riêng của ticket Guest. Hệ thống kiểm tra quyền trên mỗi yêu cầu xử lý, kể cả khi người dùng truy cập trực tiếp bằng đường dẫn.

## 3. Sơ đồ 5.3 – Đăng xuất và phiên đăng nhập hết hạn

**Mục đích:** Kết thúc quyền truy cập theo tài khoản khi người dùng chủ động đăng xuất hoặc phiên xác thực hết hiệu lực.

### Bước 1 – Xác định sự kiện kết thúc phiên

Luồng bắt đầu khi người dùng đang có phiên đăng nhập. Có hai trường hợp.

| Sự kiện trên sơ đồ | Xử lý của hệ thống |
| --- | --- |
| User selects Logout | Người dùng chọn đăng xuất. Hệ thống hủy hiệu lực phiên hiện tại. |
| Session expires | Phiên đăng nhập hết hạn. Hệ thống từ chối thao tác được bảo vệ và kết thúc phiên. |

### Bước 2 – Xóa trạng thái xác thực

Sau một trong hai sự kiện, hệ thống xóa trạng thái xác thực của phiên trên trình duyệt (`Clear authentication state`) và đưa người dùng về trang hỗ trợ công khai (`Return to public support portal`). Phiên cũ không thể dùng để truy cập lại dữ liệu được bảo vệ.

### Bước 3 – Xác định nhu cầu tiếp theo

- Nếu người dùng cần truy cập chức năng được bảo vệ, hệ thống hiển thị lại form đăng nhập.
- Nếu người dùng muốn sử dụng chức năng công khai, họ tiếp tục dưới dạng Guest, ví dụ đọc hướng dẫn, gửi yêu cầu nhanh hoặc tra cứu bằng mã ticket Guest hợp lệ.

**Ví dụ:** Nhân viên IT đang quản lý danh sách thiết bị rồi chọn Logout. Sau khi phiên kết thúc, việc mở lại trang Equipment Management sẽ yêu cầu đăng nhập lại. Người dùng vẫn có thể mở Knowledge Base từ trang hỗ trợ công khai.

## 4. Mối liên hệ giữa ba sơ đồ

| Sơ đồ | Thời điểm sử dụng | Câu hỏi nghiệp vụ |
| --- | --- | --- |
| 5.1 Login and Role-Based Access | Khi mở hệ thống hoặc đăng nhập | Người dùng truy cập với tư cách nào và được điều hướng đi đâu? |
| 5.2 Protected Function Access | Mỗi khi yêu cầu một chức năng được bảo vệ | Người dùng có phiên hợp lệ và có đủ quyền cho thao tác, dữ liệu này không? |
| 5.3 Logout and Session Expiration | Khi đăng xuất hoặc hết hạn phiên | Hệ thống kết thúc phiên và xử lý lần truy cập tiếp theo như thế nào? |
