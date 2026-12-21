# F-11 – Track Request by Ticket Code

## 1. Feature Overview

| Attribute | Value |
| --- | --- |
| Feature ID | F-11 |
| Feature Name | Track Request by Ticket Code |
| Priority | Must |
| Scope | Core |
| Sources | [Project Objective](../00.Planning/Objective.md), [F-01](F-01_Login_Logout.md), [F-05](F-05_Confirm_Resolution.md), [F-10](F-10_Guest_Support_Request.md) |

### Business Objective

Cho phép Guest tự theo dõi yêu cầu bằng mã riêng nhận được từ quá trình gửi F-10, xem tiến độ và kết quả mà không cần đăng nhập. Quyền tra cứu phải giới hạn đúng một ticket Guest và cho phép chuyển đến F-05 khi ticket Resolved.

## 2. Actors

| Actor | Responsibility |
| --- | --- |
| Guest Employee | Nhập mã, xem một ticket Guest và kiểm tra kết quả xử lý. |
| System | Kiểm tra định dạng, giới hạn thử, xác thực mã và trả dữ liệu dành cho người gửi. |
| IT Support | Cập nhật trạng thái, phương án xử lý qua F-04. |
| Registered Employee | Sử dụng My Requests (F-03) cho ticket tài khoản. |

## 3. Scope

**In scope**

- Trang Track Request công khai dành cho Guest, nhập mã ticket duy nhất.
- Kiểm tra mã, loại người gửi, giới hạn thử và quyền truy cập đúng ticket.
- Xem trạng thái, nội dung yêu cầu, thiết bị liên quan, kết quả và lịch sử dành cho người gửi.
- Mở xác nhận F-05 khi Resolved và hội thoại F-08 nếu được triển khai.
- Tải lại thông tin, kết thúc tra cứu và nhập mã khác; xử lý mã không hợp lệ, mất mã, lỗi tải và giới hạn thử.

**Out of scope**

- Tra cứu bằng tên, tìm kiếm danh sách Guest, xem ticket Employee theo mã, tự kết nối ticket Guest vào tài khoản.
- Khôi phục mã tự động qua email/OTP hoặc công khai mã bí mật từ danh sách IT.
- Cập nhật trạng thái trực tiếp trong F-11, hiển thị ghi chú nội bộ, thông tin nhân viên/ticket khác.

## 4. Access and Display Requirements

| Access Condition | Result |
| --- | --- |
| Mã hợp lệ và ticket có Requester Type = Guest | Xem ticket Guest tương ứng. |
| Mã sai, không tồn tại, hoặc trùng với mã ticket Employee | Thông báo chung không tìm thấy yêu cầu hợp lệ, không tiết lộ ticket có tồn tại hay không. |
| Vượt giới hạn thử | Tạm thời từ chối tra cứu, thông báo thử lại sau. |
| Employee đang đăng nhập | Dùng F-03 cho ticket tài khoản; có thể quay về Guest portal theo F-01 để dùng mã Guest đã giữ. |
| IT Support đang đăng nhập | Dùng F-04 để quản lý ticket. |

| Display Field | Guest Access |
| --- | --- |
| Title, Description, Category, Status, Created At, Updated At | Yes – ticket tương ứng |
| Requester Name | Yes – tên đã khai báo trên chính ticket |
| Equipment | Code, name, location if linked |
| Priority | Nếu đã phân loại, theo dữ liệu dành cho người gửi |
| Resolution, Requester Feedback, History | Chỉ các nội dung dành cho người gửi |
| Guest Code | Được nhập để tra cứu; không hiển thị lại trong lịch sử/hội thoại |
| IT internal notes, maintenance notes, account data, unrelated tickets | No |

## 5. Activity Diagram

### 5.1 Track Guest Request by Code

```mermaid
flowchart TD
    START((Start)) --> A[Guest opens Track Request]
    A --> B{Authenticated account session?}
    B -->|Employee| C[Redirect to My Requests]
    B -->|IT Support| D[Redirect to Manage Support Requests]
    C --> END1((End))
    D --> END1
    B -->|No| E[Display ticket code input]
    E --> F[Enter code and submit lookup]
    F --> G{Lookup attempt allowed?}
    G -->|No| H[Display temporary retry message]
    H --> END1
    G -->|Yes| I{Code format valid?}
    I -->|No| J[Display generic invalid request message]
    J --> E
    I -->|Yes| K[Safely look up matching Guest ticket]
    K --> L{Lookup completed?}
    L -->|No| M[Display load error and retry option]
    M --> E
    L -->|Yes| N{Valid Guest ticket found?}
    N -->|No| J
    N -->|Yes| O[Display requester-visible ticket data]
    O --> END2((End))
```

### 5.2 View Guest Status and Available Actions

```mermaid
flowchart TD
    START((Start)) --> A[Guest views authorized ticket detail]
    A --> B[Validate access and load latest permitted data]
    B --> C{Access and load successful?}
    C -->|No| D[Show generic access or load error]
    D --> END1((End))
    C -->|Yes| E[Display status, resolution and history]
    E --> F{Status Resolved?}
    F -->|Yes| G[Offer Confirm Resolution F-05]
    F -->|No| H[Display current status]
    G --> I{Guest action?}
    H --> I
    I -->|Confirm if available| J[Open F-05 with ticket-specific authorization]
    I -->|Comments if enabled| K[Open F-08 with ticket-specific authorization]
    I -->|Refresh| B
    I -->|Track another or leave| L[Clear current lookup context and return to form or portal]
    J --> END2((End))
    K --> END2
    L --> END1
```

### 5.3 Validate Access for Follow-up Actions

```mermaid
flowchart TD
    START((Start)) --> A[Receive detail refresh or follow-up action]
    A --> B{Valid guest lookup context for requested ticket?}
    B -->|No| C[Require code lookup again]
    C --> END1((End))
    B -->|Yes| D[Revalidate authorization against current Guest ticket]
    D --> E{Authorization still valid?}
    E -->|No| F[Reject and clear invalid access context]
    F --> END1
    E -->|Yes| G{Requested action permitted?}
    G -->|No| H[Reject action and display allowed current view]
    H --> END1
    G -->|Yes| I[Provide authorized data or delegate to F-05 or F-08]
    I --> END2((End))
```

Ngữ cảnh truy cập Guest sau khi tra cứu chỉ gắn đúng ticket và có thời hạn; chi tiết biểu diễn được xác định tại Design. Mỗi lần xác nhận hoặc gửi comment phải kiểm tra lại quyền và trạng thái tại F-05/F-08. Không tạo phiên tài khoản từ mã Guest.

## 6. Use Case Specification

### UC-01 – Track Guest Request

| Item | Specification |
| --- | --- |
| Primary Actor | Guest Employee |
| Trigger | Chọn Track Request hoặc chuyển từ xác nhận gửi F-10. |
| Precondition | Guest có mã hợp lệ nhận từ F-10 để xem nội dung ticket. |
| Success Postcondition | Hiển thị đúng một ticket Guest cùng trạng thái, kết quả và lịch sử được phép; không sửa dữ liệu. |
| Failure Postcondition | Không tiết lộ ticket ngoài quyền; guest có thể nhập lại theo giới hạn. |

1. Guest mở Track Request và nhập mã đã lưu.
2. Hệ thống kiểm tra ngữ cảnh Guest, giới hạn thử, định dạng và mã.
3. Hệ thống chỉ tìm ticket Requester Type = Guest phù hợp; mã sai hoặc ticket Employee trả thông báo chung.
4. Nếu hợp lệ, hệ thống thiết lập ngữ cảnh truy cập giới hạn theo ticket và hiển thị dữ liệu dành cho người gửi.
5. Guest xem trạng thái, kết quả và lịch sử; Refresh để xem cập nhật mới.
6. Nếu Resolved, chọn Confirm Resolution để chuyển F-05; nếu F-08 triển khai, có thể mở hội thoại theo quyền và trạng thái.
7. Guest chọn tra cứu khác hoặc rời trang, hệ thống kết thúc ngữ cảnh tra cứu hiện tại.

| ID | Condition | System Response |
| --- | --- | --- |
| AF-01 | Mã trống, sai định dạng, không tồn tại, hoặc thuộc ticket Employee | Hiển thị thông báo chung, cho nhập lại theo giới hạn. |
| AF-02 | Vượt số lần/thời gian thử | Tạm thời giới hạn tra cứu, thông báo thử lại sau. |
| AF-03 | Guest mất mã | Hướng dẫn hỏi IT trực tiếp hoặc gửi yêu cầu mới; không tra cứu bằng tên. |
| AF-04 | Ticket Closed | Cho xem lịch sử đúng mã, không hiển thị chức năng xác nhận mới. |
| AF-05 | Ngữ cảnh truy cập hết hạn hoặc yêu cầu tài nguyên ticket khác | Yêu cầu mã hợp lệ/từ chối, không trả dữ liệu ngoài quyền. |
| AF-06 | IT cập nhật trạng thái sau khi Guest mở trang | Refresh phản ánh dữ liệu mới; F-05 kiểm tra lại trước khi ghi. |
| AF-07 | Lỗi truy vấn/lỗi kết nối | Thông báo không thể tải, cho thử lại; không tiết lộ chi tiết backend. |
| AF-08 | Người dùng đã đăng nhập | Điều hướng Employee sang F-03 hoặc IT sang F-04 theo vai trò. |

## 7. Data Requirements and Business Rules

| Data | Source / Description |
| --- | --- |
| Ticket Code Input | Mã riêng do F-10 cấp, do người dùng nhập. |
| Guest Ticket Identifier | Định danh nội bộ sau khi xác thực mã; không phải quyền độc lập. |
| Lookup Context | Ngữ cảnh truy cập giới hạn ticket, có thời hạn và xác thực lại khi cần. |
| Requester Type | Bắt buộc Guest để được tra cứu bằng mã. |
| Ticket Summary and Detail | Nội dung, trạng thái, Priority nếu có và thiết bị liên quan an toàn. |
| Resolution and Processing History | Kết quả, phản hồi, các sự kiện được phép hiển thị từ F-04/F-05. |
| Lookup Attempt State | Dữ liệu kỹ thuật phục vụ giới hạn thử, không ghi mã bí mật vào log. |

| ID | Business Rule |
| --- | --- |
| BR-01 | F-11 tra cứu bằng mã duy nhất khó đoán do F-10 cấp; không yêu cầu tên, tài khoản, email hoặc mật khẩu bổ sung. |
| BR-02 | Chỉ ticket Guest được truy cập qua F-11. Không cho xem ticket Employee kể cả biết mã của ticket đó. |
| BR-03 | Mã được kiểm tra tại hệ thống, thông báo chung với mã sai/không tồn tại/sai loại để tránh tiết lộ tồn tại ticket. |
| BR-04 | Áp dụng giới hạn số lần thử kể cả yêu cầu không hợp lệ; thông số và thời gian giới hạn được xác định tại Design. |
| BR-05 | Ngữ cảnh truy cập chỉ cấp quyền trên ticket Guest tương ứng; mọi lượt refresh/action phải kiểm tra lại quyền, không cho phép đổi Ticket ID để truy cập ticket khác. |
| BR-06 | Không đưa mã bí mật vào URL, log, dữ liệu hiển thị không cần thiết hoặc lịch sử; form gửi mã qua kênh phù hợp ở Design. |
| BR-07 | Chỉ hiển thị dữ liệu dành cho người gửi; không trả ghi chú nội bộ, dữ liệu tài khoản khác hay lịch sử toàn bộ thiết bị. |
| BR-08 | Guest xem được ticket Closed bằng mã hợp lệ; Confirm Resolution chỉ xuất hiện khi Resolved, việc ghi trạng thái thuộc F-05. |
| BR-09 | F-08 nếu có chỉ nhận comment trên ticket đúng mã và trạng thái được phép. |
| BR-10 | F-11 không sửa ticket hoặc tự liên kết vào tài khoản. Rời ngữ cảnh hoặc hết hạn phải tra cứu lại bằng mã. |
| BR-11 | Refresh đọc dữ liệu mới nhất đã lưu; lỗi hệ thống không hiển thị như kết quả tra cứu thành công. |

## 8. Acceptance Criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | Guest chưa đăng nhập | Mở Track Request | Hiển thị form nhập mã không đòi login. |
| AC-02 | Guest có mã hợp lệ | Gửi tra cứu | Hiển thị đúng một ticket Guest cùng dữ liệu cho phép. |
| AC-03 | Mã sai hoặc không tồn tại | Gửi tra cứu | Hiển thị thông báo chung; không cung cấp dữ liệu ticket. |
| AC-04 | Guest biết mã của Employee | Tra cứu | Không cấp quyền, thông báo chung. |
| AC-05 | Vượt giới hạn thử | Tra cứu tiếp | Từ chối tạm thời, hướng dẫn thử lại sau. |
| AC-06 | Guest đã tra cứu ticket A | Sửa tham số để truy cập ticket B | Không trả dữ liệu B; cần mã/quyền riêng. |
| AC-07 | Ticket có ghi chú nội bộ/thiết bị liên quan | Mở chi tiết Guest | Chỉ trả nội dung dành cho người gửi và mã, tên, vị trí thiết bị. |
| AC-08 | IT cập nhật kết quả | Guest Refresh | Hiển thị trạng thái và kết quả mới nhất đã lưu. |
| AC-09 | Ticket Resolved | Guest mở chi tiết | Hiển thị liên kết F-05 với quyền riêng của ticket. |
| AC-10 | Ticket Closed | Guest tra cứu | Xem được lịch sử, không có xác nhận mới; comment theo quy tắc F-08 nếu triển khai. |
| AC-11 | Guest mất mã | Xem hướng dẫn | Không có chức năng tìm theo tên hoặc trả mã tự động. |
| AC-12 | Ngữ cảnh tra cứu hết hạn | Refresh hoặc gửi xác nhận | Yêu cầu tra cứu lại hoặc từ chối, không cấp phiên tài khoản. |
| AC-13 | Employee đã đăng nhập | Mở F-11 | Điều hướng F-03, không tự nhận ticket Guest. |
| AC-14 | Lỗi truy vấn | Guest gửi mã | Hiển thị lỗi tải và thử lại an toàn. |

## 9. Dependencies and MVP Decisions

- F-10 tạo Guest ticket và cấp mã; F-01 cung cấp portal; F-04 cập nhật nội dung; F-05 thực hiện xác nhận; F-08 cung cấp hội thoại nếu triển khai; F-07 cung cấp tóm tắt thiết bị.
- Mã Guest hoạt động như thông tin truy cập riêng cho một ticket. Ngưỡng giới hạn thử, thời hạn ngữ cảnh, cấu trúc mã và bảo vệ mã lưu trữ được xác định trong Design. Không triển khai tự động khôi phục mã trong MVP.
