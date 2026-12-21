# F-03 – View My Requests

## 1. Feature Overview

| Attribute | Value |
| --- | --- |
| Feature ID | F-03 |
| Feature Name | View My Requests |
| Priority | Must |
| Scope | Core |
| Sources | [Project Objective](../00.Planning/Objective.md), [F-01 Login & Logout](F-01_Login_Logout.md), [F-02 Submit Support Request](F-02_Submit_Support_Request.md) |

### Business Objective

Giúp Employee theo dõi danh sách yêu cầu của chính mình, biết IT đã tiếp nhận, xử lý đến đâu, có cần xác nhận kết quả hay không và tra cứu lịch sử hỗ trợ mà không phải liên hệ IT riêng để hỏi tiến độ.

## 2. Actors

| Actor | Responsibility |
| --- | --- |
| Registered Employee | Xem, tìm kiếm, lọc và mở chi tiết ticket cá nhân. |
| System | Kiểm tra quyền sở hữu, truy vấn và hiển thị dữ liệu mới nhất. |
| IT Support | Cập nhật nội dung và trạng thái qua F-04; các thay đổi được phản ánh tại F-03. |
| Guest Employee | Tra cứu ticket Guest qua F-11. |

## 3. Scope

**In scope**

- Xem danh sách ticket của tài khoản đang đăng nhập, kể cả ticket Closed.
- Tìm theo mã hoặc tiêu đề, lọc theo trạng thái; mặc định sắp xếp mới nhất theo thời điểm tạo.
- Hiển thị chi tiết yêu cầu, thiết bị liên quan, trạng thái, phương án xử lý, phản hồi và lịch sử cập nhật dành cho Employee.
- Điều hướng sang F-02 để tạo yêu cầu mới và F-05 khi ticket Resolved; hiển thị trao đổi F-08 nếu tính năng được triển khai.
- Xử lý danh sách rỗng, không có kết quả, lỗi tải dữ liệu và truy cập ticket thiếu quyền.

**Out of scope**

- Tra cứu ticket Guest, xem ticket của nhân viên khác hoặc danh sách quản lý IT.
- Sửa dữ liệu gốc, cập nhật ưu tiên, phân công và thay đổi trạng thái trực tiếp tại F-03.
- Báo cáo nâng cao hoặc xuất danh sách.

## 4. Access and Display Requirements

| Data / Action | List | Detail |
| --- | --- | --- |
| Ticket Code, Title, Status | Yes | Yes |
| Category, Created At, Updated At | Yes | Yes |
| Description | No | Yes |
| Equipment | Name / optional | Code, name, location if linked |
| Priority | Optional display when classified | Yes, or Not classified |
| Resolution and Requester Feedback | No | Requester-visible content |
| Processing History | No | Status changes and requester-visible resolution updates |
| Confirm Resolution | Indicator when Resolved | Link to F-05 when Resolved |
| Ticket Comments (if F-08 implemented) | No | Own ticket conversation |

### Status Interpretation

| Status | Meaning for Employee |
| --- | --- |
| Open | Yêu cầu đã được gửi và đang chờ IT tiếp nhận. |
| In Progress | IT đang xử lý hoặc xử lý lại sau phản hồi. |
| Resolved | IT đã cập nhật kết quả; người gửi cần xác nhận. |
| Closed | Người gửi đã xác nhận hoàn tất. |

## 5. Activity Diagram

### 5.1 View and Filter My Requests

```mermaid
flowchart TD
    START((Start)) --> A[Employee opens My Requests]
    A --> B{Valid Employee session?}
    B -->|No| C[Require login or deny access via F-01]
    C --> END1((End))
    B -->|Yes| D[Load tickets by authenticated account]
    D --> E{Load successful?}
    E -->|No| F[Display load error and retry option]
    F -->|Retry| D
    F -->|Leave| END1
    E -->|Yes| G{Any personal tickets?}
    G -->|No| H[Display empty state and Submit Request link]
    H --> END1
    G -->|Yes| I[Display personal tickets newest first]
    I --> J{Employee action?}
    J -->|Search or filter| K[Apply code or title search and status filter]
    K --> L{Matches found?}
    L -->|Yes| I
    L -->|No| M[Display no matches and reset option]
    M -->|Change or reset filter| K
    M -->|Leave| END1
    J -->|Open ticket| N[Request ticket detail]
    N --> END2((End))
    J -->|Leave| END1
```

### 5.2 View Ticket Detail and Available Actions

```mermaid
flowchart TD
    START((Start)) --> A[Employee selects ticket or opens detail link]
    A --> B{Valid Employee session?}
    B -->|No| C[Require login or deny access]
    C --> END1((End))
    B -->|Yes| D{Ticket belongs to current account?}
    D -->|No or missing| E[Display generic unavailable message]
    E --> END1
    D -->|Yes| F[Load requester-visible ticket details and history]
    F --> G{Load successful?}
    G -->|No| H[Display error and retry option]
    H -->|Retry| B
    H -->|Leave| END1
    G -->|Yes| I[Display current status, details and equipment]
    I --> J{Current status Resolved?}
    J -->|Yes| K[Display Confirm Resolution action F-05]
    J -->|No| L[Display status and available information]
    K --> M{Employee action?}
    L --> M
    M -->|Confirm if available| N[Open F-05]
    M -->|Back| O[Return to My Requests]
    M -->|Refresh| B
    N --> END2((End))
    O --> END2
```

## 6. Use Case Specification

### UC-01 – View My Requests

| Item | Specification |
| --- | --- |
| Primary Actor | Registered Employee |
| Trigger | Employee chọn My Requests. |
| Precondition | Phiên Employee hợp lệ. |
| Success Postcondition | Danh sách ticket cá nhân được hiển thị theo bộ lọc hiện hành; dữ liệu ticket không thay đổi. |

**Main flow**

1. Employee mở My Requests. Hệ thống xác thực và lấy Account ID từ phiên.
2. Hệ thống lấy các ticket Employee liên kết Account ID, sắp xếp theo Created At giảm dần.
3. Employee xem thông tin tóm tắt, nhập mã/tiêu đề hoặc chọn trạng thái để lọc nếu cần.
4. Hệ thống áp dụng điều kiện tìm kiếm và lọc trong phạm vi ticket của tài khoản.
5. Employee chọn một ticket để xem chi tiết hoặc quay về portal.

### UC-02 – View Ticket Detail

| Item | Specification |
| --- | --- |
| Primary Actor | Registered Employee |
| Trigger | Employee chọn một ticket trong danh sách hoặc mở liên kết chi tiết. |
| Precondition | Phiên Employee hợp lệ và ticket thuộc tài khoản. |
| Success Postcondition | Hiển thị thông tin, trạng thái và lịch sử phù hợp; có thể chuyển sang F-05 khi Resolved. |

**Main flow**

1. Hệ thống kiểm tra phiên và quyền sở hữu ticket ở mỗi lần tải chi tiết.
2. Hệ thống lấy dữ liệu ticket, thông tin thiết bị và lịch sử được phép xem.
3. Hệ thống hiển thị trạng thái hiện tại và kết quả xử lý nếu có.
4. Nếu Resolved, hiển thị hành động Confirm Resolution; Employee có thể chuyển sang F-05.
5. Employee quay về danh sách hoặc tải lại chi tiết để xem cập nhật mới.

**Alternative and exception flows**

| ID | Condition | System Response |
| --- | --- | --- |
| AF-01 | Chưa có ticket | Hiển thị danh sách rỗng và liên kết F-02. |
| AF-02 | Bộ lọc không có kết quả | Hiển thị thông báo phù hợp và cho phép xóa bộ lọc. |
| AF-03 | Phiên hết hạn | Yêu cầu đăng nhập lại, không trả dữ liệu ticket. |
| AF-04 | Ticket không tồn tại hoặc thuộc tài khoản khác | Hiển thị thông báo chung, không tiết lộ dữ liệu hoặc sự tồn tại của ticket ngoài quyền. |
| AF-05 | Ticket không liên kết thiết bị | Hiển thị không có thiết bị liên quan. |
| AF-06 | Lỗi truy vấn danh sách hoặc chi tiết | Hiển thị lỗi và lựa chọn thử lại; không trình bày lỗi như danh sách rỗng. |
| AF-07 | IT thay đổi trạng thái sau khi Employee mở trang | Tải lại để xem dữ liệu mới; F-05 kiểm tra lại trạng thái khi gửi hành động. |

## 7. Data Requirements and Business Rules

| Data | Source / Description |
| --- | --- |
| Account ID | Từ phiên Employee được xác thực; điều kiện sở hữu ticket. |
| Ticket Summary / Detail | Ticket Code, Title, Category, Description, Status, Priority, timestamps. |
| Equipment Summary | Code, name, location theo hồ sơ liên kết, nếu có. |
| Processing History | Thời điểm, trạng thái trước/sau và các cập nhật kết quả, phản hồi được phép hiển thị do F-04/F-05 ghi nhận. |
| Filter | Từ khóa mã hoặc tiêu đề và trạng thái được chọn. |

| ID | Business Rule |
| --- | --- |
| BR-01 | Chỉ Employee có phiên hợp lệ được sử dụng F-03. |
| BR-02 | Truy vấn danh sách, tìm kiếm, lọc và chi tiết đều giới hạn theo Account ID người gửi và Requester Type = Employee. |
| BR-03 | Biết Ticket Code hoặc URL không thay thế quyền sở hữu. Ticket Guest thuộc F-11. |
| BR-04 | Tìm kiếm mã hoặc tiêu đề có thể kết hợp bộ lọc trạng thái; mặc định hiển thị mọi trạng thái, mới nhất theo Created At. |
| BR-05 | Lịch sử được trình bày theo thời gian, gồm sự kiện tạo và thay đổi trạng thái/kết quả dành cho người gửi; phân biệt với ghi chú nội bộ IT và không hiển thị dữ liệu ngoài quyền. |
| BR-06 | F-03 chỉ đọc dữ liệu; thao tác xác nhận chuyển sang F-05, trao đổi nhiều lượt thuộc F-08 nếu có. |
| BR-07 | Hành động xác nhận chỉ hiển thị khi dữ liệu hiện tại cho thấy Resolved. F-05 phải tái kiểm tra điều kiện lúc ghi. |
| BR-08 | Tải lại trang phản ánh dữ liệu đã lưu mới nhất; không yêu cầu cập nhật thời gian thực trong MVP. |
| BR-09 | Thiết bị và Priority có thể chưa xác định; giao diện hiển thị giá trị trống phù hợp. |

## 8. Acceptance Criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | Employee có ticket cá nhân | Mở My Requests | Hiển thị đúng ticket thuộc tài khoản, kể cả Closed, mới nhất trước. |
| AC-02 | Có ticket của nhiều tài khoản | Employee xem hoặc lọc danh sách | Không trả ticket của tài khoản khác hoặc Guest. |
| AC-03 | Employee chưa tạo ticket | Mở danh sách | Hiển thị trạng thái rỗng và liên kết tạo yêu cầu. |
| AC-04 | Employee có ticket nhiều trạng thái | Tìm mã/tiêu đề và lọc Open | Chỉ hiển thị ticket cá nhân phù hợp cả hai điều kiện. |
| AC-05 | Bộ lọc không khớp | Xem kết quả và xóa lọc | Thông báo không có kết quả; xóa lọc phục hồi danh sách phù hợp. |
| AC-06 | Ticket thuộc Employee | Mở chi tiết | Hiển thị dữ liệu, trạng thái và lịch sử dành cho người gửi. |
| AC-07 | Ticket thuộc tài khoản khác hoặc không tồn tại | Mở URL chi tiết | Từ chối với thông báo chung, không rò rỉ dữ liệu. |
| AC-08 | Guest hoặc phiên hết hạn | Yêu cầu My Requests | Không trả dữ liệu; yêu cầu đăng nhập phù hợp. |
| AC-09 | Ticket Resolved | Mở chi tiết | Có điều hướng sang F-05. |
| AC-10 | Ticket Open, In Progress hoặc Closed | Mở chi tiết | Không có thao tác xác nhận kết quả. |
| AC-11 | IT cập nhật ticket | Employee tải lại trang | Hiển thị trạng thái và kết quả mới đã lưu. |
| AC-12 | Ticket chưa liên kết thiết bị hoặc chưa có Priority | Mở chi tiết | Hiển thị giá trị chưa xác định, vẫn xem được ticket. |
| AC-13 | Lỗi tải dữ liệu | Mở danh sách/chi tiết | Hiển thị lỗi và cho phép thử lại. |

## 9. Dependencies and MVP Decisions

- F-01 xác thực và phân quyền; F-02 cung cấp ticket cá nhân.
- F-04 và F-05 tạo dữ liệu trạng thái và lịch sử; F-07 cung cấp thông tin thiết bị; F-08 cung cấp trao đổi nếu triển khai.
- F-11 quản lý tra cứu Guest riêng.
- Tìm kiếm theo mã hoặc tiêu đề, lọc trạng thái và xem lịch sử là phạm vi MVP đề xuất. Phân trang nếu cần sẽ được xác định ở Design.
