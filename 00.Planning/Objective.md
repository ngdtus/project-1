# Back Office IT Support System

## 1. Problem Statement

Nhân viên Back Office sử dụng nhiều thiết bị phục vụ công việc hằng ngày như Desktop, Laptop, Mac mini, iPad, Printer, Scanner và thiết bị trình chiếu phòng họp. Khi gặp khó khăn trong quá trình sử dụng, cài đặt hoặc kết nối thiết bị, họ có thể phải liên hệ IT qua tin nhắn, email hoặc trao đổi trực tiếp, khiến việc theo dõi tiến độ và kết quả hỗ trợ trở nên khó khăn.

Đội ngũ IT cần một nơi tập trung để quản lý các yêu cầu hỗ trợ, xác định thiết bị đang ở đâu, tình trạng hoạt động hiện tại và thiết bị nào cần bảo trì. Nhân viên cũng cần một cách gửi yêu cầu nhanh chóng ngay cả khi chưa có tài khoản hoặc đang gặp sự cố đăng nhập.

## 2. Objective

Xây dựng hệ thống hỗ trợ IT nội bộ cho Back Office, cho phép nhân viên tra cứu hướng dẫn sử dụng thiết bị, gửi và theo dõi yêu cầu hỗ trợ bằng tài khoản hoặc mã ticket mà không bắt buộc đăng nhập. Hệ thống giúp IT quản lý tập trung các yêu cầu hỗ trợ, danh sách thiết bị, vị trí và nhu cầu bảo trì để giảm gián đoạn công việc và nâng cao hiệu quả sử dụng thiết bị.

## 3. Target Users

| User Type | Main Goals |
| --- | --- |
| Guest Employee | Gửi yêu cầu bằng tên, nhận mã ticket, tra cứu tiến độ và xác nhận kết quả mà không cần tài khoản. |
| Registered Employee | Đăng nhập, gửi yêu cầu, xem lịch sử ticket cá nhân và tra cứu hướng dẫn sử dụng. |
| IT Support Staff | Đăng nhập, tiếp nhận và xử lý yêu cầu, quản lý danh sách thiết bị, vị trí, tình trạng, nhu cầu bảo trì và nội dung hướng dẫn. |

Guest Employee và Registered Employee là hai hình thức truy cập dành cho nhân viên. Hệ thống có hai vai trò tài khoản là Employee và IT Support.

## 4. Scope

### 4.1 In Scope

**IT Helpdesk**

- Cung cấp hai cách gửi yêu cầu: đăng nhập bằng tài khoản hoặc gửi nhanh dưới dạng Guest.
- Cấp mã ticket duy nhất, khó đoán để khách có thể theo dõi và xác nhận kết quả mà không cần đăng nhập.
- Quản lý yêu cầu hỗ trợ về hướng dẫn sử dụng, thiết lập, cấu hình, kết nối và khắc phục sự cố. Cho phép đính kèm ảnh chụp màn hình hoặc ảnh minh họa tùy chọn.
- Hỗ trợ IT tiếp nhận, phân loại, cập nhật mức độ ưu tiên, trạng thái và phương án xử lý.

**Equipment Management**

- Quản lý danh sách thiết bị Back Office theo mã, tên, loại, vị trí, người sử dụng (nếu có), tình trạng và nhu cầu bảo trì.
- Cho phép IT tìm kiếm, lọc thiết bị theo nhóm, khu vực, tình trạng hoạt động và nhu cầu bảo trì.
- Cung cấp Office Map với chế độ phân bổ thiết bị và chế độ xem bố trí văn phòng. IT có thể đặt tên seat, gán Employee, kéo thả hoặc chuyển thiết bị về vùng Unused equipment.
- Ghi nhận thiết bị cần bảo trì, lý do cần bảo trì và kết quả kiểm tra hoặc bảo trì.
- Liên kết ticket với thiết bị liên quan để tra cứu lịch sử sự cố và xử lý.
- Ưu tiên các thiết bị được thể hiện trong sơ đồ Back Office; sử dụng danh mục tham khảo khi có nhu cầu thực tế.

**Knowledge Base và các chức năng hỗ trợ**

- Cho phép cả Guest và Employee tra cứu hướng dẫn sử dụng, kết nối, chia sẻ màn hình và xử lý sự cố phổ biến.
- Quản lý nội dung hướng dẫn và phân quyền thao tác cho IT Support.
- Thống kê đơn giản số lượng ticket theo trạng thái và nhóm vấn đề, số thiết bị cần bảo trì nếu triển khai dashboard.

### 4.2 Out of Scope

- Mua sắm, kiểm kê tài sản chuyên sâu, khấu hao, kế toán và thanh lý thiết bị.
- Lập lịch bảo trì định kỳ tự động, quản lý nhà cung cấp, chi phí và hợp đồng bảo trì.
- Điều khiển thiết bị từ xa, tự động giám sát phần cứng và mạng.
- Tích hợp email, ứng dụng chat, hệ thống nhân sự và dịch vụ bên ngoài.
- Quy trình phê duyệt nhiều cấp, SLA nâng cao, tự động phân công ticket và quản trị tài khoản chuyên sâu.
- Ứng dụng di động riêng, phân tích báo cáo nâng cao.

### 4.3 Equipment and Location

Nguồn danh mục thiết bị, mã loại thiết bị và vị trí: [Device.md](input/Device.md), [Back Office Layout](input/LayoutBO.png).

| Location Code | Area | Location | Initial Equipment |
| --- | --- | --- | --- |
| BO-WS-01 | Workspace | Table 1 (Right) | 3 Desktop, 2 Laptop, 1 iPad (6 thiết bị). |
| BO-WS-02 | Workspace | Table 2 (Left) | 5 Desktop, 1 Laptop và 1 Mac mini (7 thiết bị). |
| BO-WS-00 | Workspace | Shared Equipment | EQ-009 Printer 01 và EQ-010 Scanner 01 (2 thiết bị). |
| BO-MR-01 | Meeting Room | Meeting Room | EQ-006 TV Display 01, EQ-007 Screen Sharing Device 01 (2 thiết bị). |
| BO-ST-01 | Storage | Storage | Chưa xác định thiết bị IT trên sơ đồ. |
| BO-CR-01 | Corridor | Corridor | Chưa xác định thiết bị IT trên sơ đồ. |
| BO-CR-02 | Corridor | Stairs Down | Chỉ hiển thị khu vực, không bố trí thiết bị. |
| BO-POOL | Logical location | Unused equipment | Vùng thiết bị chưa sử dụng ngoài sơ đồ; không gán seat hoặc Employee. |

Danh mục đầu vào gồm 30 loại thiết bị tham chiếu, 17 hồ sơ thiết bị mẫu và 7 mã khu vực vật lý thuộc 4 nhóm; 6 khu vực cho phép bố trí 18 position, BO-CR-02 chỉ mô tả cầu thang. BO-POOL là mã nghiệp vụ ngoài sơ đồ. Ưu tiên sử dụng 17 hồ sơ mẫu thuộc 8 loại thiết bị trên LayoutBO.png trong MVP; bổ sung các thiết bị tham khảo khi có dữ liệu thực tế. Số biểu tượng Desktop, người sử dụng, tình trạng hoạt động và nhu cầu bảo trì cần xác nhận khi khảo sát, đặc biệt vị trí Desktop cạnh Mac mini tại Table 2.

## 5. Main Workflows

### 5.1 Submit and Track a Guest Request

1. Nhân viên chọn Quick Support Request mà không cần đăng nhập.
2. Nhập tên người gửi, tiêu đề, nhóm vấn đề và mô tả yêu cầu; có thể chọn thiết bị liên quan từ tên, mã và vị trí hoặc để trống nếu chưa xác định.
3. Hệ thống tạo ticket ở trạng thái Open và hiển thị mã ticket duy nhất, khó đoán; nhân viên lưu lại mã này.
4. Nhân viên nhập mã tại trang Track Request để xem trạng thái và nội dung xử lý dành cho người gửi.
5. Khi ticket ở trạng thái Resolved, nhân viên sử dụng mã để xác nhận hoàn tất hoặc phản hồi vấn đề vẫn tồn tại.

Tên người gửi chỉ dùng để IT nhận biết và liên hệ trực tiếp trong văn phòng khi cần. Mã ticket được dùng như thông tin truy cập riêng của yêu cầu; không cho phép tra cứu ticket khách chỉ bằng tên hoặc xem danh sách ticket của người khác. Người có mã hợp lệ có thể theo dõi và xác nhận ticket tương ứng, vì vậy giao diện cần nhắc nhân viên lưu giữ mã riêng.

### 5.2 Registered Employee Request

1. Nhân viên đăng nhập, tạo yêu cầu hỗ trợ và chọn thiết bị nếu có liên quan.
2. Hệ thống lưu ticket gắn với tài khoản; nhân viên xem các ticket của chính mình tại My Requests.
3. Nhân viên theo dõi kết quả và xác nhận hoàn tất hoặc yêu cầu xử lý tiếp.

### 5.3 IT Support Resolution

1. IT đăng nhập và tiếp nhận ticket từ cả Guest và Registered Employee trong cùng một danh sách.
2. IT phân loại, xác định mức độ ưu tiên, cập nhật trạng thái In Progress và liên kết thiết bị nếu cần.
3. IT chẩn đoán, hướng dẫn hoặc khắc phục vấn đề; ghi nhận phương án xử lý.
4. Nếu thiết bị cần bảo trì, IT cập nhật nhu cầu bảo trì trong hồ sơ thiết bị và ghi lý do.
5. IT chuyển ticket sang Resolved. Khi người gửi xác nhận, ticket chuyển sang Closed; nếu vẫn cần hỗ trợ, ticket trở về In Progress kèm phản hồi.

### 5.4 Equipment Maintenance Monitoring

1. IT mở Equipment List, tìm hoặc lọc thiết bị theo vị trí và nhu cầu bảo trì.
2. IT kiểm tra thiết bị và cập nhật tình trạng hoạt động, nhu cầu bảo trì và ghi chú.
3. Nếu cần xử lý, IT đánh dấu Needs Maintenance, ghi lý do và có thể tra cứu ticket liên quan.
4. Sau khi kiểm tra hoặc bảo trì, IT ghi kết quả, ngày thực hiện và cập nhật tình trạng cùng nhu cầu bảo trì theo kết quả thực tế.

## 6. Feature List

| Feature ID | Feature Name | Description | Priority | Scope |
| --- | --- | --- | --- | --- |
| F-01 | Login & Logout | Cho phép Employee và IT Support đăng nhập, đăng xuất và truy cập theo quyền. Guest có thể gửi, tra cứu, xác nhận ticket bằng mã và đọc hướng dẫn mà không cần đăng nhập. | Must | Supporting |
| F-02 | Submit Support Request | Nhân viên đã đăng nhập tạo ticket gắn với tài khoản; nhập tiêu đề, nhóm vấn đề, mô tả và chọn thiết bị nếu có. | Must | Core |
| F-03 | View My Requests | Nhân viên đã đăng nhập xem danh sách, chi tiết, trạng thái và lịch sử xử lý của ticket gắn với tài khoản của mình. | Must | Core |
| F-04 | Manage Support Requests | IT quản lý chung ticket của Employee và Guest; tìm kiếm, lọc, liên kết thiết bị, cập nhật mức độ ưu tiên, trạng thái và phương án xử lý. | Must | Core |
| F-05 | Confirm Resolution | Employee xác nhận hoặc phản hồi ticket của mình sau đăng nhập; Guest thực hiện tương tự bằng mã ticket hợp lệ. | Must | Core |
| F-06 | Knowledge Base | Mọi nhân viên tra cứu hướng dẫn sử dụng và khắc phục sự cố; IT tạo và chỉnh sửa bài hướng dẫn. | Must | Core |
| F-07 | Equipment Management | IT quản lý danh sách thiết bị, loại, vị trí, người sử dụng và tình trạng; theo dõi nhu cầu bảo trì, lý do, kết quả và lịch sử ticket liên quan. | Must | Core |
| F-08 | Ticket Comments | Người gửi và IT trao đổi bổ sung trực tiếp trong ticket, lưu nội dung, thời điểm và người gửi; Guest truy cập bằng mã hợp lệ. | Should | Core |
| F-09 | Support Dashboard | IT xem thống kê ticket theo trạng thái, nhóm vấn đề và tổng số thiết bị cần bảo trì. | Could | Optional |
| F-10 | Guest Support Request | Cho phép nhân viên gửi ticket không cần đăng nhập bằng cách nhập tên và thông tin yêu cầu; cấp mã ticket sau khi gửi thành công. | Must | Core |
| F-11 | Track Request by Ticket Code | Cho phép Guest tra cứu một ticket bằng mã duy nhất, khó đoán để xem trạng thái và kết quả xử lý dành cho người gửi. | Must | Core |

### MVP Definition

MVP gồm F-01 đến F-07, F-10 và F-11 (9 tính năng bắt buộc trong tổng số 11 tính năng). F-08 và F-09 được triển khai nếu thời gian cho phép. Guest Submission và Ticket Tracking thuộc cùng quy trình hỗ trợ IT; Equipment Management giới hạn ở danh sách, vị trí, tình trạng và nhu cầu bảo trì.

## 7. Data and Business Rules

### 7.1 Support Request

| Field | Description |
| --- | --- |
| Ticket Code | Mã duy nhất do hệ thống sinh, đủ khó đoán để dùng tra cứu ticket khách. |
| Requester Type | Employee hoặc Guest. |
| Requester | Account ID đối với Employee; tên do người gửi nhập đối với Guest. |
| Title / Description | Tiêu đề và mô tả vấn đề. |
| Attachments | Ảnh minh họa tùy chọn, cùng quyền truy cập của ticket. |
| Category | Nhóm yêu cầu theo danh mục trong Device.md. |
| Equipment | Hồ sơ thiết bị liên quan, có thể để trống. |
| Priority | Mức độ ưu tiên do IT cập nhật. |
| Status | Open, In Progress, Resolved hoặc Closed. |
| Resolution / Requester Feedback | Phương án xử lý của IT và phản hồi xác nhận từ người gửi. |
| Created / Updated At | Thời điểm tạo và cập nhật. |

- Guest nhập tên bắt buộc; không cần tài khoản, email hoặc mật khẩu.
- Employee chỉ truy cập ticket gắn với tài khoản của mình. Guest chỉ truy cập ticket khách tương ứng với mã hợp lệ. IT Support truy cập danh sách ticket nội bộ sau khi đăng nhập.
- Ticket của Employee vẫn giữ quyền truy cập theo tài khoản, kể cả khi người khác biết mã ticket.
- Trang tra cứu khách chỉ hiển thị nội dung cần thiết cho yêu cầu tương ứng, không hiển thị thông tin nội bộ của IT hoặc dữ liệu người dùng khác. Mã không hợp lệ trả về thông báo chung; giới hạn số lần thử tra cứu để giảm rủi ro đoán mã.
- Phản hồi khi xác nhận kết quả thuộc F-05; luồng trao đổi nhiều lượt thuộc F-08.

### 7.2 Equipment Record

| Field | Required | Description |
| --- | --- | --- |
| Equipment Code | Yes | Mã định danh duy nhất, ổn định khi thiết bị thay đổi vị trí, ví dụ EQ-001. |
| Equipment Name | Yes | Tên hiển thị; tên mẫu theo loại và số thứ tự, ví dụ Desktop 01. |
| Device Type | Yes | Loại thiết bị theo danh mục Device.md; nhóm được suy ra từ loại. |
| Location | Yes | Khu vực sử dụng thiết bị, ví dụ BO-MR-01. |
| Location Note | No | Mô tả vị trí cụ thể, tách riêng khỏi tên và mã thiết bị. |
| Map Position ID | No | Vị trí thiết bị tại Office Map, tùy chọn và thuộc Location Code tương ứng. |
| Assigned User | No | Nhân viên đang sử dụng, nếu có; để trống với thiết bị dùng chung. |
| Condition | Yes | Unknown, Operational, Issue Reported, Under Repair hoặc Unavailable. |
| Maintenance Need | Yes | Unknown, Not Required hoặc Needs Maintenance. |
| Maintenance Note | Conditional | Lý do cần bảo trì; IT cập nhật kết quả sau khi xử lý. |
| Last Maintenance Date | No | Ngày bảo trì gần nhất (khi đã thực hiện). |

- Khi seat có Employee, thiết bị tại seat nhận Assigned User tương ứng. Khi chuyển về BO-POOL, bỏ Map Position và Assigned User, giữ mã thiết bị và lịch sử ticket.
- Condition phản ánh khả năng hoạt động; Maintenance Need phản ánh nhu cầu bảo trì. Hai thông tin được IT xác định dựa trên kết quả kiểm tra.
- Thiết bị mới chưa được kiểm tra có Condition và Maintenance Need là Unknown.
- IT có thể lọc toàn bộ thiết bị có Needs Maintenance. Khi đã xử lý, IT ghi kết quả và cập nhật hai trạng thái phù hợp; không đánh dấu đã bảo trì chỉ vì ticket đã đóng.
- Nhân viên được xem tên, mã và vị trí thiết bị để chọn khi gửi yêu cầu; quyền chỉnh sửa hồ sơ, ghi chú bảo trì và lịch sử nội bộ thuộc IT Support.

Mô hình dữ liệu chính gồm User, Ticket, Knowledge Article và Equipment. Device Type và Location sử dụng danh mục tham chiếu. F-08 bổ sung Ticket Comment khi được triển khai.

## 8. Expected Result

- Nhân viên có thể gửi yêu cầu nhanh kể cả khi chưa có tài khoản hoặc không thể đăng nhập.
- Guest nhận và sử dụng mã ticket để theo dõi tiến độ, xem kết quả và xác nhận hoàn tất; Employee xem lịch sử ticket cá nhân sau đăng nhập.
- IT có thể xử lý ticket tập trung với trạng thái và phương án xử lý rõ ràng.
- IT có thể xem danh sách thiết bị, xác định vị trí và lọc thiết bị cần bảo trì.
- IT có thể tra cứu lịch sử yêu cầu liên quan và ghi nhận kết quả bảo trì.
- Nhân viên có thể tự tra cứu hướng dẫn sử dụng Desktop, Mac mini, Laptop, iPad, Printer, Scanner, TV Display và Screen Sharing Device.
