# F-02 – Submit Support Request

## 1. Feature Overview

| Attribute | Value |
| --- | --- |
| Feature ID | F-02 |
| Feature Name | Submit Support Request |
| Priority | Must |
| Scope | Core |
| Sources | [Project Objective](../00.Planning/Objective.md), [Device Catalog](../00.Planning/input/Device.md), [F-01 Login & Logout](F-01_Login_Logout.md) |

### Business Objective

Cho phép nhân viên Back Office đã đăng nhập gửi yêu cầu hỗ trợ IT với đầy đủ thông tin cần thiết để IT xác định vấn đề, thiết bị và khu vực liên quan. Mỗi yêu cầu thành công được lưu thành một ticket gắn với tài khoản người gửi, có mã riêng và trạng thái Open để IT tiếp nhận và nhân viên theo dõi.

## 2. Actors

| Actor | Responsibility |
| --- | --- |
| Registered Employee | Chọn nhóm yêu cầu, nhập tiêu đề, mô tả, chọn thiết bị nếu có và gửi yêu cầu. |
| System | Kiểm tra phiên, quyền, dữ liệu; tạo ticket và phản hồi kết quả. |
| IT Support | Tiếp nhận ticket mới trong danh sách quản lý tại F-04. |
| Guest Employee | Nếu chưa đăng nhập, có thể sử dụng luồng gửi yêu cầu Guest của F-10. |

## 3. Scope

### In Scope

- Mở form tạo ticket từ Employee Portal sau khi đăng nhập.
- Nhập tiêu đề, nhóm vấn đề và mô tả yêu cầu.
- Tìm và chọn tối đa một thiết bị phù hợp theo mã, tên hoặc vị trí; có thể bỏ qua nếu chưa xác định được thiết bị.
- Kiểm tra dữ liệu, tạo ticket, cấp mã duy nhất, gắn với tài khoản và đặt trạng thái Open.
- Hiển thị thông báo gửi thành công và đường dẫn xem ticket trong My Requests (F-03).
- Xử lý dữ liệu không hợp lệ, phiên hết hạn, lỗi lưu và thao tác gửi trùng.

### Out of Scope

- Gửi yêu cầu không đăng nhập (F-10), tra cứu bằng mã Guest (F-11).
- Chỉnh sửa, phân công, cập nhật mức độ ưu tiên và xử lý ticket (F-04).
- Hủy hoặc mở lại ticket sau khi gửi, ngoài luồng xác nhận kết quả của F-05.
- Tệp đính kèm, theo dõi vị trí tự động, email thông báo, SLA và yêu cầu liên kết nhiều thiết bị trong một ticket.

## 4. Access Permission and Request Classification

### 4.1 Access Permission

| Actor | Create Registered Ticket | Select Equipment | Access Submitted Ticket |
| --- | --- | --- | --- |
| Registered Employee | Yes | Yes | Own ticket via F-03 |
| Guest Employee | No (F-10 available) | Through F-10 | Guest ticket via F-11 |
| IT Support | No | Through F-04 | Through F-04 |

Quyền được kiểm tra khi mở form và khi gửi dữ liệu. Hệ thống xác định tài khoản người gửi từ phiên đăng nhập hợp lệ.

### 4.2 Support Request Categories

Sử dụng thống nhất danh mục nhóm yêu cầu tại [Device.md](../00.Planning/input/Device.md).

| Category | Example | Suggested Equipment |
| --- | --- | --- |
| Device Usage | Hướng dẫn sử dụng iPad để preview nội dung. | EQ-003 iPad 01 · BO-WS-01 |
| Hardware & Peripheral | Laptop không khởi động hoặc màn hình không hiển thị. | EQ-004 Laptop 01 hoặc EQ-002 Desktop 01 · BO-WS-02 |
| Software & Application | Cài đặt, cấu hình hoặc sửa lỗi phần mềm văn phòng. | Desktop / Laptop / Mac mini, nếu xác định được |
| Network & Connectivity | Không vào được Wi-Fi trong văn phòng. | Có thể bỏ trống |
| Printing & Scanning | Không kết nối được máy in hoặc máy quét. | EQ-009 Printer 01 · BO-WS-00 hoặc EQ-010 Scanner 01 · BO-WS-00 |
| Meeting & Presentation | Laptop không chia sẻ được màn hình lên TV phòng họp. | EQ-006 TV Display 01 hoặc EQ-007 Screen Sharing Device 01 |
| Account & Access | Không truy cập được tài khoản hoặc dịch vụ nội bộ. | Có thể bỏ trống |
| Other | Nhu cầu hỗ trợ IT chưa thuộc nhóm trên. | Có thể bỏ trống |

Thiết bị trong bảng chỉ là ví dụ để nhân viên dễ phân loại. Mọi nhóm yêu cầu đều cho phép bỏ trống thiết bị khi chưa xác định được thông tin.

## 5. Activity Diagram

### 5.1 Submit Support Request – Main Flow

```mermaid
flowchart TD
    START((Start)) --> A[Employee opens Submit Request]
    A --> B{Valid Employee session?}
    B -->|No| C[Require login or deny unauthorized access via F-01]
    C --> END1((End))
    B -->|Yes| D[Display ticket form and requester identity]
    D --> E[Enter title, category and description]
    E --> F{Related equipment known?}
    F -->|Yes| G[Search and select equipment]
    F -->|No| H[Leave equipment empty]
    G --> I{Submit or cancel?}
    H --> I
    I -->|Cancel| J[Return to Employee Portal]
    J --> END1
    I -->|Submit| K[Validate session, role and request data]
    K --> L{Session and role valid?}
    L -->|No| C
    L -->|Yes| M{Request data valid?}
    M -->|No| N[Display validation errors and preserve entered values]
    N --> E
    M -->|Yes| O[Generate ticket code and prepare Open ticket]
    O --> P[Save ticket linked to Employee account]
    P --> Q{Save outcome?}
    Q -->|Committed| R[Display success and ticket code]
    Q -->|Failed or uncertain| S[Preserve form and offer safe retry]
    S --> I
    R --> T[Open My Requests or return to portal]
    T --> END2((End))
```

### 5.2 Equipment Selection

```mermaid
flowchart TD
    START((Start)) --> A[Employee opens equipment selector]
    A --> B[Display equipment code, name and location]
    B --> C[Search or filter by name, code or location]
    C --> D{Matching equipment found?}
    D -->|Yes| E{Employee selects equipment?}
    E -->|Yes| F[Set selected equipment reference]
    E -->|No| G[Clear or leave selection empty]
    D -->|No| H{Search again?}
    H -->|Yes| C
    H -->|No| G
    F --> I[Return to request form]
    G --> I
    I --> END((End))
```

Ví dụ, khi báo lỗi trình chiếu, nhân viên tìm theo vị trí BO-MR-01 và chọn EQ-006 TV Display 01 hoặc EQ-007 Screen Sharing Device 01. Tương tự, tìm BO-WS-00 để chọn EQ-009 Printer 01 hoặc EQ-010 Scanner 01. Nếu chưa biết thiết bị nào gây ra vấn đề, nhân viên có thể mô tả hiện tượng và để IT xác định khi xử lý.

### 5.3 Submission Validation and Safe Retry

```mermaid
flowchart TD
    START((Start)) --> A[Receive submitted request]
    A --> B{Session and Employee role valid?}
    B -->|No| C[Reject submission and request appropriate access]
    C --> END1((End))
    B -->|Yes| D{Same submission already committed for account?}
    D -->|Yes| E[Return existing ticket code]
    D -->|No| F{Required fields and category valid?}
    F -->|No| G[Return validation errors]
    G --> END1
    F -->|Yes| H{Equipment reference valid or empty?}
    H -->|No| I[Request equipment reselection or removal]
    I --> END1
    H -->|Yes| J[Create ticket and record submission identity]
    J --> K{Transaction committed?}
    K -->|Yes| L[Return new ticket code and Open status]
    K -->|No or uncertain| M[Return retryable error or resolve prior result]
    M --> END1
    E --> END2((End))
    L --> END2
```

Mỗi lần gửi logic cần có một định danh chống gửi trùng trong phạm vi tài khoản. Khi gửi lại cùng một lần gửi do mất phản hồi hoặc nhấn nút nhiều lần, hệ thống phải trả về ticket đã tạo nếu có. Một yêu cầu mới được chủ động tạo sau đó vẫn có thể có nội dung tương tự.

## 6. Use Case Specification

### UC-01 – Submit Support Request

| Item | Specification |
| --- | --- |
| Primary Actor | Registered Employee |
| Supporting Actor | System, IT Support |
| Trigger | Employee chọn Submit Support Request. |
| Precondition | Tài khoản Employee có phiên đăng nhập hợp lệ. |
| Success Postcondition | Một ticket Open được lưu với mã duy nhất, Account ID người gửi, nội dung yêu cầu và thiết bị nếu có; ticket xuất hiện tại F-03 và F-04. |
| Failure Postcondition | Yêu cầu chưa được lưu không tạo ticket. Nếu kết quả lưu chưa xác định, lần thử lại phải kiểm tra kết quả trước để tránh tạo trùng. |

**Main flow**

1. Employee chọn Submit Support Request từ Employee Portal.
2. Hệ thống kiểm tra quyền và hiển thị form, kèm thông tin tài khoản người gửi.
3. Employee nhập tiêu đề, chọn nhóm vấn đề và mô tả tình huống cần hỗ trợ.
4. Employee chọn một thiết bị từ danh sách nếu xác định được thiết bị liên quan.
5. Employee kiểm tra thông tin và chọn Submit.
6. Hệ thống kiểm tra lại quyền, dữ liệu bắt buộc, nhóm vấn đề và tham chiếu thiết bị.
7. Hệ thống tạo mã ticket, đặt Requester Type là Employee, liên kết Account ID, đặt trạng thái Open và lưu yêu cầu.
8. Hệ thống hiển thị xác nhận gửi thành công, mã ticket và lựa chọn xem My Requests.
9. IT có thể thấy ticket mới trong danh sách quản lý F-04.

**Alternative and exception flows**

| ID | Condition | System Response |
| --- | --- | --- |
| AF-01 | Thiếu tiêu đề, nhóm vấn đề hoặc mô tả | Hiển thị lỗi tương ứng; giữ lại dữ liệu đã nhập và cho phép sửa. |
| AF-02 | Không biết hoặc không tìm thấy thiết bị liên quan | Cho phép bỏ qua thiết bị và tiếp tục gửi. |
| AF-03 | Thiết bị đã chọn không còn tồn tại hoặc tham chiếu không hợp lệ khi gửi | Yêu cầu chọn lại hoặc bỏ liên kết, giữ nội dung còn lại. |
| AF-04 | Nhóm vấn đề không nằm trong danh mục được hỗ trợ | Từ chối dữ liệu nhóm, yêu cầu chọn lại. |
| AF-05 | Phiên hết hạn hoặc người dùng không có quyền Employee | Từ chối tạo ticket bằng phiên đó; yêu cầu đăng nhập lại hoặc điều hướng tới trang phù hợp. |
| AF-06 | Employee hủy trước khi gửi | Quay về Employee Portal; không tạo ticket từ form chưa gửi. |
| AF-07 | Lỗi kết nối hoặc lưu dữ liệu | Thông báo chưa thể xác nhận kết quả; giữ nội dung form trong phiên còn hiệu lực và cho phép thử lại an toàn. |
| AF-08 | Nhấn Submit liên tiếp hoặc gửi lại cùng yêu cầu do mất phản hồi | Chỉ tạo một ticket cho cùng lần gửi logic; trả về ticket đã lưu nếu có. |

## 7. Data Requirements and Business Rules

### 7.1 Form and Ticket Data

| Field | Required | Source / Type | Description |
| --- | --- | --- | --- |
| Requester Name | Display | Authenticated User | Tên người gửi hiển thị từ tài khoản, không cho chỉnh sửa trên form. |
| Requester Account ID | Yes | Session / User ID | Hệ thống lấy từ phiên hợp lệ, lưu liên kết tài khoản. |
| Requester Type | Yes | System enum | Employee. |
| Title | Yes | Text | Tiêu đề ngắn mô tả vấn đề. |
| Category | Yes | Single selection | Một nhóm vấn đề trong danh mục tại mục 4.2. |
| Description | Yes | Multiline text | Mô tả hiện tượng, hoàn cảnh phát sinh và nhu cầu hỗ trợ. |
| Attachments | No | Image files | Ảnh chụp màn hình hoặc ảnh minh họa được lưu cùng ticket. Demo 1 cho phép tối đa 3 ảnh PNG, JPEG, WebP, 8 MB mỗi ảnh trước khi tối ưu. |
| Equipment | No | Equipment reference | Một hồ sơ thiết bị hợp lệ nếu người dùng chọn. |
| Ticket Code | Yes | System-generated unique value | Mã duy nhất của ticket, được cấp khi tạo thành công. |
| Status | Yes | System enum | Open khi tạo mới. |
| Priority | No | System-managed | Chưa xác định khi mới gửi; IT cập nhật trong F-04. |
| Resolution / Requester Feedback | No | Text | Để trống khi tạo mới. |
| Created At / Updated At | Yes | System timestamp | Thời điểm tạo và cập nhật. |
| Submission Identity | Yes | System-generated technical value | Định danh lần gửi, dùng để ngăn tạo trùng khi thử lại. |

### 7.2 Business Rules

| ID | Business Rule |
| --- | --- |
| BR-01 | Chỉ tài khoản có vai trò Employee và phiên hợp lệ được tạo ticket theo F-02. |
| BR-02 | Account ID và Requester Type được gán từ phiên xác thực và luồng hiện tại; bỏ qua hoặc từ chối dữ liệu người gửi do client tự thay đổi. |
| BR-03 | Title, Category và Description là bắt buộc; chuỗi chỉ chứa khoảng trắng không được chấp nhận. Giới hạn độ dài cụ thể sẽ thống nhất ở giai đoạn Design. |
| BR-04 | Category phải thuộc danh mục nhóm yêu cầu hợp lệ; hệ thống kiểm tra lại khi lưu. |
| BR-05 | Equipment là tùy chọn; nếu có, tham chiếu phải tồn tại trong danh sách thiết bị tại F-07. Mỗi ticket liên kết tối đa một thiết bị trong MVP. |
| BR-06 | Danh sách chọn thiết bị chỉ hiển thị mã, tên và vị trí. Employee không có quyền thay đổi tình trạng, nhu cầu bảo trì hoặc dữ liệu quản lý từ form. |
| BR-07 | Ticket được cấp mã duy nhất do hệ thống sinh, gắn với Account ID và có Status = Open sau khi lưu thành công. |
| BR-08 | Employee không tự gán Priority, phương án xử lý hay trạng thái khác khi tạo ticket; IT cập nhật Priority tại F-04. |
| BR-09 | Ticket mới liên kết thiết bị không tự động thay đổi Condition hoặc Maintenance Need; IT kiểm tra và cập nhật tại F-07. |
| BR-10 | Cùng một lần gửi của cùng tài khoản chỉ tạo tối đa một ticket, kể cả khi có thao tác lặp hoặc yêu cầu đồng thời. Dữ liệu ticket và định danh lần gửi được lưu nhất quán. |
| BR-11 | Hệ thống xác nhận thành công và hiển thị mã ticket sau khi dữ liệu đã được lưu; ticket đã lưu phải xuất hiện tại F-03 và F-04. |
| BR-12 | Ticket Employee chỉ được xem theo quyền tài khoản hoặc quyền IT Support; mã ticket không cấp quyền tra cứu Guest. |
| BR-13 | Nội dung do người dùng nhập được xử lý như văn bản khi hiển thị; tránh thực thi nội dung HTML/script và không yêu cầu nhập mật khẩu hay thông tin bí mật trong mô tả. |

### 7.3 Interface Requirements

| UI Element | Behavior |
| --- | --- |
| Requester | Tên tài khoản hiện tại ở chế độ chỉ đọc. |
| Title | Ô nhập văn bản, có nhãn bắt buộc. |
| Category | Danh sách chọn một giá trị. |
| Description | Ô nhập nhiều dòng; gợi ý mô tả vấn đề, thời điểm và những bước đã thử nếu có. |
| Equipment | Ô tìm/chọn theo tên, mã hoặc vị trí; có lựa chọn bỏ liên kết. |
| Submit | Gửi dữ liệu; hiển thị trạng thái đang xử lý và hạn chế nhấn lặp trên giao diện. |
| Cancel | Trở về Employee Portal nếu chưa gửi; không xóa ticket đã được lưu. |
| Success Message | Hiển thị xác nhận, mã ticket, trạng thái Open tại thời điểm tạo và liên kết My Requests. |
| Error Message | Hiển thị lỗi trường hoặc lỗi gửi rõ ràng, giữ nội dung đã nhập khi có thể. |

### 7.4 Example Ticket

| Field | Example |
| --- | --- |
| Requester Type | Employee |
| Requester | demo.employee (tài khoản mẫu) |
| Title | Shared printer queue is stuck |
| Category | Printing & Scanning |
| Description | Yêu cầu in gửi đến máy in dùng chung giữa Table 1 và Table 2 bị giữ trong hàng đợi; máy không in ra giấy. |
| Equipment | EQ-009 – Printer 01 |
| Location (from equipment) | BO-WS-00 – Shared Workspace |
| Ticket Code | IT-1043 (mã minh họa) |
| Status | Open |
| Priority | Chưa xác định |

### 7.5 Sample Request Scenarios

Các request dưới đây là dữ liệu minh họa được đưa vào prototype theo [danh mục thiết bị](../00.Planning/input/Device.md) và [LayoutBO.png](../00.Planning/input/LayoutBO.png). Trạng thái và Priority phản ánh thời điểm trình diễn, không thể hiện sự cố đã được xác minh tại văn phòng.

| Request Reference | Requester | Title / Issue | Category | Equipment | Location code | Status | Priority |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IT-1039 | Employee | Desktop display settings | Hardware & Peripheral | EQ-002 Desktop 01 | BO-WS-02 | Closed | Low |
| IT-1040 | Employee | iPad preview setup | Device Usage | EQ-003 iPad 01 | BO-WS-01 | Resolved | Low |
| IT-1041 | Employee | Laptop cannot connect to Wi-Fi | Network & Connectivity | EQ-004 Laptop 01 | BO-WS-02 | Open | Unclassified |
| IT-1042 | Guest | Screen sharing not working | Meeting & Presentation | EQ-007 Screen Sharing Device 01 | BO-MR-01 | In Progress | High |
| IT-1043 | Employee | Shared printer queue is stuck | Printing & Scanning | EQ-009 Printer 01 | BO-WS-00 | Open | Unclassified |
| IT-1044 | Guest | Scanner cannot save PDF | Printing & Scanning | EQ-010 Scanner 01 | BO-WS-00 | Resolved | Medium |
| IT-1045 | Employee | Desktop screen is blank | Hardware & Peripheral | EQ-011 Desktop 02 | BO-WS-01 | In Progress | High |
| IT-1046 | Employee 2 | Mac mini cannot launch the work app | Software & Application | EQ-001 Mac mini 01 | BO-WS-02 | Resolved | Medium |
| IT-1047 | Guest | Meeting room TV shows no input | Meeting & Presentation | EQ-006 TV Display 01 | BO-MR-01 | Open | Unclassified |
| IT-1048 | Employee | Laptop charging is intermittent | Hardware & Peripheral | EQ-008 Laptop 03 | BO-WS-01 | In Progress | Medium |
| IT-1049 | Employee 2 | Cannot sign in to the internal work service | Account & Access | Chưa xác định thiết bị | BO-WS-02 (vị trí người gửi) | Open | Unclassified |
| IT-1050 | Employee | Desktop application update assistance | Software & Application | EQ-017 Desktop 08 | BO-WS-02 | Closed | Low |

Mã tra cứu Guest trong prototype là DEMO-7K4P (Screen Share), DEMO-SC4N (Scanner) và DEMO-TV01 (TV Display). Đây là mã demo công khai; mã thực tế phải được giữ riêng và cấp theo F-10/F-11. Các mã tham chiếu và thiết bị của hồ sơ mẫu có thể khác khi dữ liệu trình duyệt đã có bản ghi trùng mã.

## 8. Acceptance Criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | Employee có phiên hợp lệ | Chọn Submit Support Request | Hiển thị form cùng thông tin tài khoản hiện tại. |
| AC-02 | Employee điền đầy đủ dữ liệu, chọn thiết bị hợp lệ | Chọn Submit | Một ticket Open được lưu, liên kết đúng tài khoản và thiết bị; hiển thị mã ticket. |
| AC-03 | Employee điền đầy đủ dữ liệu, không chọn thiết bị | Chọn Submit | Ticket được tạo, tham chiếu thiết bị để trống. |
| AC-04 | Form thiếu dữ liệu bắt buộc hoặc chỉ có khoảng trắng | Chọn Submit | Hiển thị lỗi tương ứng, giữ dữ liệu còn lại, không tạo ticket. |
| AC-05 | Category không hợp lệ | Gửi yêu cầu | Từ chối dữ liệu và yêu cầu chọn lại nhóm. |
| AC-06 | Employee tìm thiết bị tại phòng họp | Tìm theo BO-MR-01 | Có thể chọn TV/Display hoặc Screen Sharing Device từ dữ liệu thiết bị đang có. |
| AC-07 | Thiết bị đã chọn không còn hợp lệ | Gửi yêu cầu | Không lưu tham chiếu lỗi; hướng dẫn chọn lại hoặc bỏ thiết bị. |
| AC-08 | Employee có phiên hết hạn | Gửi yêu cầu | Từ chối tạo ticket và yêu cầu xác thực phù hợp. |
| AC-09 | Guest hoặc IT Support | Gửi dữ liệu trực tiếp vào F-02 | Từ chối tạo ticket theo F-02. |
| AC-10 | Employee sửa Account ID, Priority hoặc Status trong dữ liệu gửi | Submit | Hệ thống không cho giả danh người gửi hoặc tự gán quyền quản lý; ticket nếu được tạo phải dùng thông tin hệ thống hợp lệ. |
| AC-11 | Employee chưa gửi form | Chọn Cancel | Trở về Employee Portal và không tạo ticket. |
| AC-12 | Cùng một lần gửi bị nhấn lặp hoặc thử lại sau khi mất phản hồi | Submit nhiều lần | Chỉ có một ticket và trả về cùng mã ticket đã được lưu. |
| AC-13 | Lỗi lưu dữ liệu xảy ra | Employee thử gửi lại | Hệ thống kiểm tra kết quả lần trước, không tạo trùng và xác nhận khi lưu thành công. |
| AC-14 | Ticket đã được tạo thành công | Employee mở My Requests và IT mở danh sách quản lý | Cả hai thấy ticket theo quyền truy cập. |
| AC-15 | Ticket Employee có mã hợp lệ | Guest cố tra cứu qua F-11 | Không hiển thị nội dung ticket Employee. |
| AC-16 | Employee tạo ticket có liên kết thiết bị | Hệ thống lưu thành công | Condition và Maintenance Need của thiết bị không tự thay đổi. |
| AC-17 | Employee có ảnh minh họa hợp lệ | Chọn hoặc dán ảnh, gửi yêu cầu | Hiển thị bản xem trước, lưu ảnh cùng ticket và chỉ người có quyền đọc được. |
| AC-18 | Ảnh sai định dạng, quá số lượng hoặc lỗi lưu | Gửi yêu cầu | Báo lỗi, giữ dữ liệu để thử lại. |

## 9. Dependencies

- **F-01 Login & Logout:** xác thực tài khoản và quyền Employee.
- **F-03 View My Requests:** hiển thị ticket đã gửi và trạng thái theo tài khoản.
- **F-04 Manage Support Requests:** đưa ticket Open vào danh sách tiếp nhận để IT xử lý, phân loại và ưu tiên.
- **F-05 Confirm Resolution:** xác nhận kết quả khi ticket đã được xử lý.
- **F-07 Equipment Management:** cung cấp danh sách thiết bị, vị trí và lưu liên kết ticket để tra cứu lịch sử.
- **F-10 Guest Support Request:** cung cấp luồng tạo yêu cầu cho nhân viên chưa đăng nhập; có thể dùng chung các quy tắc kiểm tra nội dung và tạo ticket với F-02.
- **F-11 Track Request by Ticket Code:** áp dụng quyền tra cứu dành riêng cho ticket Guest.

## 10. Analysis Decisions for MVP

- Sử dụng một form với ba trường bắt buộc do Employee nhập và một trường chọn thiết bị tùy chọn.
- Priority được để chưa xác định cho đến khi IT phân loại, phù hợp với trách nhiệm tại F-04.
- Một lần gửi logic có định danh riêng để bảo đảm lưu đúng một ticket khi thử lại; chi tiết triển khai được xác định ở giai đoạn Design.
- Chưa bổ sung upload tệp, lưu nháp lâu dài hoặc chỉnh sửa ticket sau khi gửi. Giới hạn độ dài trường và mẫu mã ticket chính thức sẽ được thống nhất trong Design.
