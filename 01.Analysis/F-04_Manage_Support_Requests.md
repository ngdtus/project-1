# F-04 – Manage Support Requests

## 1. Feature Overview

| Attribute | Value |
| --- | --- |
| Feature ID | F-04 |
| Feature Name | Manage Support Requests |
| Priority | Must |
| Scope | Core |
| Sources | [Project Objective](../00.Planning/Objective.md), [Device Catalog](../00.Planning/input/Device.md), [F-01](F-01_Login_Logout.md), [F-02](F-02_Submit_Support_Request.md), [F-03](F-03_View_My_Requests.md) |

### Business Objective

Giúp IT Support tiếp nhận tập trung ticket từ Employee và Guest, xác định mức độ ảnh hưởng và thiết bị liên quan, xử lý sự cố, ghi nhận phương án giải quyết và chuyển yêu cầu đến bước chờ người gửi xác nhận. Lịch sử xử lý hỗ trợ tra cứu sự cố lặp lại và giúp nhân viên theo dõi tiến độ.

## 2. Actors

| Actor | Responsibility |
| --- | --- |
| IT Support Staff | Xem hàng đợi, tìm kiếm, phân loại, cập nhật Priority, thiết bị, tiến độ và phương án xử lý. |
| Employee / Guest | Gửi yêu cầu, theo dõi kết quả và xác nhận qua chức năng tương ứng. |
| System | Kiểm tra quyền, dữ liệu và chuyển trạng thái; lưu lịch sử thay đổi. |

## 3. Scope

**In scope**

- Hàng đợi chung cho mọi ticket Employee và Guest, kể cả Closed để tra cứu lịch sử.
- Tìm theo mã, tiêu đề hoặc tên người gửi; lọc theo trạng thái, nhóm vấn đề và mức độ ưu tiên.
- Mở chi tiết, cập nhật Category, Priority và thiết bị liên quan; tra cứu vị trí và tình trạng thiết bị từ F-07.
- Tiếp nhận Open, chuyển In Progress và ghi phương án xử lý trước khi chuyển Resolved.
- Ghi nhận người thao tác, thời điểm, thay đổi trạng thái và nội dung kết quả hiển thị cho người gửi.
- Nhận biết thiết bị cần bảo trì và điều hướng đến F-07 để cập nhật hồ sơ.

**Out of scope**

- Phân công nhiều cấp, SLA tự động, tự động nâng mức ưu tiên, điều khiển thiết bị từ xa.
- Đóng hoặc mở lại ticket thay người gửi; các thao tác này thuộc F-05.
- Xóa ticket, sửa nội dung yêu cầu gốc hoặc thay đổi tài khoản/tên Guest đã gửi.
- Trao đổi nhiều lượt thuộc F-08, thống kê tổng hợp thuộc F-09.
- Lập lịch bảo trì tự động và thay đổi hồ sơ thiết bị ngoài F-07.

## 4. Queue, Priority and Status Rules

### 4.1 Access and Queue

| Actor | Queue | Update Ticket |
| --- | --- | --- |
| IT Support | All Employee and Guest tickets | Yes, within workflow |
| Employee | Own tickets via F-03 | Confirm via F-05 |
| Guest | One authorized guest ticket via F-11 | Confirm via F-05 |

Hàng đợi mặc định hiển thị ticket chưa Closed theo thứ tự tạo cũ nhất trước để IT dễ nhận biết yêu cầu tồn đọng. IT có thể lọc trạng thái Closed hoặc All để tra cứu. Hiển thị mã tham chiếu quản lý, tiêu đề, tên và loại người gửi, Category, Priority, Status, thiết bị và thời điểm tạo/cập nhật. Đối với ticket Guest, mã tham chiếu quản lý là định danh ticket nội bộ, không phải mã tra cứu bí mật do F-10 cấp.

### 4.2 Priority Classification

| Priority | Meaning | Example |
| --- | --- | --- |
| Unclassified | Chưa được IT đánh giá khi ticket mới tạo. | Guest báo TV Display 01 (EQ-006) tại Meeting Room hiển thị No Signal (IT-1047, Open). |
| Low | Vấn đề ít ảnh hưởng, người dùng vẫn làm việc bình thường. | Hỏi cách preview nội dung trên iPad 01 (EQ-003) tại Table 1 (IT-1040). |
| Medium | Ảnh hưởng một phần công việc, có thể xử lý theo thứ tự thông thường. | Scanner 01 (EQ-010) tại Shared Equipment không lưu được PDF (IT-1044). |
| High | Công việc chính bị gián đoạn hoặc nhiều người bị ảnh hưởng. | Desktop 02 (EQ-011) tại Table 1 hiển thị màn hình đen, nhân viên chưa thể làm việc (IT-1045). |
| Urgent | Gián đoạn nghiêm trọng hoặc gần như không có phương án thay thế phù hợp. | Screen Sharing Device 01 (EQ-007) lỗi ngay trước cuộc họp quan trọng và chưa có phương án trình chiếu thay thế. |

Mức Priority là đề xuất cho MVP. IT đánh giá dựa trên tình huống thực tế; loại thiết bị hoặc Category không tự xác định Priority.

### 4.3 Allowed Status Transitions

| From | To | Actor | Required Condition |
| --- | --- | --- | --- |
| Open | In Progress | IT Support | Đã phân loại Priority và bắt đầu xử lý. |
| In Progress | Resolved | IT Support | Có phương án/kết quả xử lý rõ ràng cho người gửi. |
| Resolved | Closed | Requester (F-05) | Xác nhận đã được giải quyết. |
| Resolved | In Progress | Requester (F-05) | Phản hồi vấn đề còn tồn tại. |

Mọi trạng thái đều có thể được xem. F-04 cho phép sửa Category, Priority và liên kết thiết bị khi Open hoặc In Progress. Khi Resolved hoặc Closed, F-04 chỉ đọc ticket; nếu người gửi yêu cầu xử lý tiếp từ Resolved, ticket quay lại In Progress theo F-05.

## 5. Activity Diagram

### 5.1 Open Queue and Select Ticket

```mermaid
flowchart TD
    START((Start)) --> A[IT opens Manage Support Requests]
    A --> B{Valid IT Support session?}
    B -->|No| C[Require login or deny access]
    C --> END1((End))
    B -->|Yes| D[Load Employee and Guest tickets]
    D --> E{Load successful?}
    E -->|No| F[Display error and retry option]
    F -->|Retry| B
    F -->|Leave| END1
    E -->|Yes| G[Display queue or empty state]
    G --> H{IT action?}
    H -->|Search or filter| I[Apply code, title, requester or filters]
    I --> J[Display matching tickets or no matches]
    J --> H
    H -->|Open ticket| K[Load current ticket details and history]
    K --> L{Ticket available?}
    L -->|No| M[Display unavailable or load error]
    M --> G
    L -->|Yes| N[Display allowed actions for current status]
    N --> END2((End))
    H -->|Leave| END1
```

### 5.2 Classify, Process and Resolve Request

```mermaid
flowchart TD
    START((Start)) --> A[IT opens authorized ticket detail]
    A --> B{Current status?}
    B -->|Open| C[Review requester details and classify priority]
    C --> D[Start work and request In Progress]
    D --> E[Validate authority, fields and current state]
    E --> F{Valid and saved?}
    F -->|No| G[Show error or conflict and reload current ticket]
    G --> A
    F -->|Yes| H[Investigate and record processing details]
    B -->|In Progress| H
    B -->|Resolved or Closed| I[Show read-only ticket and history]
    I --> END1((End))
    H --> J{Equipment identified?}
    J -->|Yes| K[Link or verify equipment reference]
    K --> L{Maintenance needed?}
    L -->|Yes| M[Open F-07 to record maintenance need]
    L -->|No| N[Continue ticket handling]
    M --> N
    J -->|No| N
    N --> O{Issue resolved?}
    O -->|No| P[Save current valid updates and keep In Progress]
    O -->|Yes| Q[Enter requester-visible resolution]
    Q --> R[Request status Resolved]
    R --> S[Validate role, state and resolution]
    S --> T{Valid and saved?}
    T -->|No| G
    T -->|Yes| U[Show Resolved and wait for requester F-05]
    P --> V{Saved?}
    V -->|No| G
    V -->|Yes| END1
    U --> END2((End))
```

### 5.3 Save Update and Handle Concurrent Changes

```mermaid
flowchart TD
    START((Start)) --> A[IT submits ticket update]
    A --> B{Valid IT Support access?}
    B -->|No| C[Reject update]
    C --> END1((End))
    B -->|Yes| D[Read current ticket state and revision]
    D --> E{Ticket exists and revision matches?}
    E -->|No| F[Return unavailable or conflict and reload]
    F --> END1
    E -->|Yes| G{Fields and requested transition allowed?}
    G -->|No| H[Return validation errors]
    H --> END1
    G -->|Yes| I[Save update and history in one transaction]
    I --> J{Committed with current revision?}
    J -->|No| K[Return error or conflict and refresh state]
    K --> END1
    J -->|Yes| L[Return latest ticket to IT]
    L --> M[Updated requester-visible data available in F-03 or F-11]
    M --> END2((End))
```

## 6. Use Case Specification

### UC-01 – View and Filter Support Queue

| Item | Specification |
| --- | --- |
| Primary Actor | IT Support |
| Precondition | Phiên IT Support hợp lệ. |
| Trigger | Chọn Manage Support Requests. |
| Success Postcondition | Danh sách phù hợp và chi tiết ticket được hiển thị; không thay đổi dữ liệu. |

1. Hệ thống xác thực quyền IT Support và tải hàng đợi ticket Employee/Guest.
2. IT xem danh sách, tìm kiếm hoặc áp dụng bộ lọc.
3. IT chọn ticket và hệ thống tải chi tiết mới nhất, lịch sử, thiết bị liên quan và các thao tác hợp lệ.

### UC-02 – Process and Resolve Ticket

| Item | Specification |
| --- | --- |
| Primary Actor | IT Support |
| Precondition | Phiên IT Support hợp lệ; ticket Open hoặc In Progress. |
| Trigger | IT tiếp nhận hoặc cập nhật ticket. |
| Success Postcondition | Ticket và lịch sử cập nhật được lưu; khi xử lý xong, trạng thái Resolved và chờ người gửi xác nhận. |
| Failure Postcondition | Thay đổi không hợp lệ không được lưu; trạng thái và lịch sử đã lưu được bảo toàn. |

1. IT xem nội dung gốc, loại người gửi, Category và thiết bị liên quan.
2. IT điều chỉnh Category nếu cần, phân loại Priority và chuyển Open sang In Progress.
3. IT xác định thiết bị liên quan, tìm theo mã, tên hoặc vị trí; có thể cập nhật hoặc bỏ liên kết khi phát hiện thiết bị khác đúng hơn.
4. IT thực hiện chẩn đoán, hướng dẫn hoặc khắc phục. Nếu cần bảo trì, IT sử dụng F-07 để ghi nhận nhu cầu.
5. IT lưu tiến độ/kết quả hiện tại. Nếu vấn đề chưa được giải quyết, duy trì In Progress.
6. Khi đã xử lý, IT nhập kết quả rõ ràng dành cho người gửi và chọn Resolve.
7. Hệ thống kiểm tra phiên, trạng thái, phiên bản dữ liệu và nội dung; lưu ticket và lịch sử cùng lúc.
8. Ticket chuyển Resolved; người gửi xem kết quả qua F-03 hoặc F-11 và xác nhận qua F-05.

**Alternative and exception flows**

| ID | Condition | System Response |
| --- | --- | --- |
| AF-01 | Không có ticket hoặc không có kết quả lọc | Hiển thị trạng thái rỗng và cho phép đổi bộ lọc. |
| AF-02 | Chưa phân loại Priority khi bắt đầu xử lý | Yêu cầu chọn Priority hợp lệ. |
| AF-03 | IT không xác định được thiết bị | Cho phép giữ liên kết trống và tiếp tục. |
| AF-04 | Thiết bị được chọn không còn hợp lệ | Yêu cầu chọn lại hoặc bỏ liên kết. |
| AF-05 | Thiếu kết quả xử lý khi Resolve | Từ chối chuyển Resolved, giữ nội dung đã nhập. |
| AF-06 | Có thao tác chuyển trạng thái trái quy tắc | Từ chối cập nhật và hiển thị trạng thái mới nhất. |
| AF-07 | Ticket bị cập nhật bởi IT khác hoặc người gửi trong lúc đang mở | Từ chối ghi đè dữ liệu cũ; tải lại và thực hiện thay đổi phù hợp trên trạng thái mới. |
| AF-08 | Phiên hết hạn hoặc vai trò không hợp lệ | Từ chối truy cập hoặc lưu dữ liệu. |
| AF-09 | Lỗi lưu ticket hoặc lịch sử | Không lưu thay đổi một phần; thông báo lỗi và kiểm tra lại kết quả trước khi thử lại. |
| AF-10 | Người gửi phản hồi chưa được giải quyết qua F-05 | Ticket quay lại In Progress, IT đọc phản hồi và xử lý lại. |

## 7. Data Requirements and Business Rules

### 7.1 Data and Interface Requirements

| Data / UI | Behavior |
| --- | --- |
| Search and Filters | Từ khóa mã tham chiếu quản lý/tiêu đề/tên người gửi; trạng thái (gồm Pending = Open, In Progress, Resolved và All), Category, Priority. |
| Requester | Loại Employee/Guest và tên hiển thị; thông tin nhận diện nội bộ theo quyền. |
| Original Title / Description | Chỉ đọc để bảo toàn nội dung ban đầu. |
| Category / Priority / Equipment | Có thể cập nhật khi Open hoặc In Progress; equipment tùy chọn. |
| Status and Resolution | Thao tác Start Work / Resolve phù hợp trạng thái; kết quả hiện tại được cập nhật khi xử lý. |
| Processing History | Ticket ID, người thực hiện, thời điểm, trạng thái trước/sau, trường thay đổi và kết quả/ghi chú phù hợp. |
| Revision | Giá trị phiên bản kỹ thuật để phát hiện dữ liệu cũ khi lưu, tăng sau mỗi thay đổi đã lưu. |
| Equipment Link | Hiển thị mã, tên, vị trí, tình trạng; điều hướng F-07 nếu cần cập nhật. |

### 7.2 Business Rules

| ID | Business Rule |
| --- | --- |
| BR-01 | Chỉ IT Support có phiên hợp lệ được truy cập hàng đợi và cập nhật ticket qua F-04. |
| BR-02 | Hàng đợi bao gồm Employee và Guest; các bộ lọc không thay đổi dữ liệu. |
| BR-03 | Category phải thuộc danh mục Device.md; Priority thuộc Low, Medium, High, Urgent sau khi IT phân loại. |
| BR-04 | IT được chỉnh Category, Priority, Equipment và nội dung xử lý khi Open hoặc In Progress; không sửa người gửi, nội dung gốc hoặc mã ticket. |
| BR-05 | Ticket Open chỉ chuyển In Progress khi đã có Priority hợp lệ; không bỏ qua trạng thái này để Resolve trực tiếp. |
| BR-06 | Ticket In Progress chỉ chuyển Resolved nếu có kết quả xử lý không rỗng; kết quả phải dành cho người gửi xem. |
| BR-07 | Chỉ F-05 được thực hiện Resolved → Closed hoặc Resolved → In Progress; F-04 không sửa ticket Resolved/Closed. |
| BR-08 | Thiết bị liên kết phải tồn tại hoặc được để trống. Hồ sơ Condition và Maintenance Need được cập nhật riêng tại F-07, không tự thay đổi theo trạng thái ticket. |
| BR-09 | Mỗi thay đổi đã lưu ghi người thực hiện, thời gian và lịch sử tương ứng; nội dung nội bộ IT không được đưa vào dữ liệu người gửi. |
| BR-10 | Ticket và lịch sử của một thay đổi phải lưu nhất quán; không ghi đè từ phiên bản cũ khi IT hoặc người gửi đã thay đổi trạng thái. |
| BR-11 | F-03/F-11 phải thấy trạng thái và kết quả dành cho người gửi đã lưu sau khi tải lại; F-04 không yêu cầu gửi email. |
| BR-12 | Khi xử lý lại, bổ sung kết quả mới; bảo toàn phương án xử lý và phản hồi của các lượt trước trong lịch sử. |
| BR-13 | Hàng đợi, kết quả tìm kiếm và lịch sử nội bộ dùng mã tham chiếu quản lý, không hiển thị mã tra cứu bí mật của Guest; F-10/F-11 quản lý quyền truy cập bằng mã riêng. |

## 8. Acceptance Criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | IT Support đăng nhập | Mở hàng đợi | Hiển thị ticket Employee và Guest chưa Closed, cũ nhất trước. |
| AC-02 | Có ticket Closed | IT lọc Closed hoặc All | Hiển thị ticket Closed phù hợp để tra cứu. |
| AC-03 | Có nhiều ticket | IT tìm kiếm và lọc | Hiển thị đúng kết quả; ticket không thay đổi. |
| AC-04 | Guest hoặc Employee | Truy cập chức năng quản lý | Từ chối truy cập. |
| AC-05 | Ticket Open đã phân loại Priority | IT chọn Start Work | Lưu In Progress và lịch sử tương ứng. |
| AC-06 | Ticket Open chưa có Priority | IT chọn Start Work | Từ chối chuyển trạng thái và yêu cầu phân loại. |
| AC-07 | Ticket Open hoặc In Progress | IT thay Category, Priority hoặc thiết bị hợp lệ | Lưu đúng dữ liệu và lịch sử mà không sửa nội dung gốc. |
| AC-08 | Thiết bị cần bảo trì | IT mở F-07 và cập nhật | Hồ sơ thiết bị được quản lý qua F-07; trạng thái ticket vẫn theo quy trình F-04. |
| AC-09 | Ticket In Progress chưa có kết quả | IT chọn Resolve | Không chuyển Resolved. |
| AC-10 | Ticket In Progress có kết quả hợp lệ | IT chọn Resolve | Ticket Resolved, kết quả và lịch sử được lưu và người gửi có thể xem. |
| AC-11 | Ticket Resolved hoặc Closed | IT gửi yêu cầu sửa hoặc đóng thay người gửi | Hệ thống từ chối. |
| AC-12 | Người gửi xác nhận chưa giải quyết qua F-05 | IT mở ticket | Hiển thị In Progress và phản hồi mới; cho phép xử lý lại. |
| AC-13 | Ticket được người khác cập nhật sau khi IT mở | IT lưu dữ liệu cũ | Báo xung đột, không ghi đè dữ liệu mới. |
| AC-14 | Lỗi lưu lịch sử | IT cập nhật trạng thái | Không để ticket và lịch sử ở trạng thái không nhất quán. |
| AC-15 | Ticket liên kết thiết bị | IT Resolve | Không tự động thay Condition hoặc Maintenance Need. |
| AC-16 | Phiên IT hết hạn | IT gửi cập nhật | Từ chối lưu và yêu cầu xác thực. |

## 9. Dependencies and MVP Decisions

- F-01 kiểm tra quyền, F-02/F-10 tạo ticket Open, F-03/F-11 hiển thị kết quả, F-05 xác nhận hoặc yêu cầu xử lý lại.
- F-07 cung cấp danh sách thiết bị và nghiệp vụ cập nhật nhu cầu bảo trì; F-08 bổ sung trao đổi nếu triển khai, F-09 dùng dữ liệu thống kê.
- Các mức Priority và thứ tự hàng đợi là đề xuất MVP, có thể điều chỉnh sau khảo sát. Sử dụng lịch sử thay đổi tối thiểu và kiểm tra phiên bản để tránh ghi đè. Chưa yêu cầu lưu bản nháp hoặc cập nhật thời gian thực.
