# F-08 – Ticket Comments

## 1. Feature Overview

| Attribute | Value |
| --- | --- |
| Feature ID | F-08 |
| Feature Name | Ticket Comments |
| Priority | Should |
| Scope | Core |
| Sources | [Project Objective](../00.Planning/Objective.md), [F-01](F-01_Login_Logout.md), [F-03](F-03_View_My_Requests.md), [F-04](F-04_Manage_Support_Requests.md), [F-05](F-05_Confirm_Resolution.md) |

### Business Objective

Cho phép người gửi và IT trao đổi bổ sung thông tin ngay trong ticket, giúp lưu lại yêu cầu làm rõ, hướng dẫn và phản hồi mà không phải chuyển sang nhiều kênh liên lạc. Đây là tính năng Should, triển khai sau những tính năng Must.

## 2. Actors

| Actor | Responsibility |
| --- | --- |
| Registered Employee | Đọc và gửi comment trên ticket cá nhân. |
| Guest Employee | Đọc và gửi comment trên đúng ticket Guest bằng mã hợp lệ. |
| IT Support | Trao đổi với người gửi qua ticket thuộc danh sách quản lý. |
| System | Kiểm tra quyền, trạng thái, lưu comment và hiển thị hội thoại theo thời gian. |

## 3. Scope

**In scope**

- Hiển thị danh sách comment trong chi tiết ticket tại F-03, F-04 hoặc F-11.
- Gửi văn bản bổ sung, lưu danh tính hiển thị, loại người gửi và thời điểm.
- Hỗ trợ trao đổi nhiều lượt khi ticket Open, In Progress hoặc Resolved; Closed chỉ đọc lịch sử.
- Xử lý nội dung rỗng, phiên hết hạn, mã không hợp lệ và gửi lặp.

**Out of scope**

- Chat thời gian thực, đính kèm tệp, email/push notification, nhắn tin riêng, bản nháp lâu dài.
- Sửa/xóa comment đã gửi, ghi chú IT nội bộ trong luồng hội thoại chung.
- Thay đổi trạng thái hoặc xác nhận bằng comment; các hành động đó thuộc F-04/F-05.

## 4. Permission and State Matrix

| Actor | Read / Add Comment | Boundary |
| --- | --- | --- |
| Employee | Own Employee ticket | Account ID from valid session |
| Guest | Authorized Guest ticket | Valid ticket code for same Guest ticket |
| IT Support | All support tickets | Valid IT Support session |
| Unauthorized | No | No comment data returned |

| Ticket Status | Read | Add |
| --- | --- | --- |
| Open | Yes | Yes |
| In Progress | Yes | Yes |
| Resolved | Yes | Yes |
| Closed | Yes | No |

Comment ở trạng thái Resolved không tự đưa ticket về In Progress; người gửi cần dùng F-05 nếu vấn đề chưa được giải quyết. F-08 lưu comment riêng, không cho IT sửa các trường ticket Resolved trái quy tắc F-04.

## 5. Activity Diagram

### 5.1 View Ticket Conversation

```mermaid
flowchart TD
    START((Start)) --> A[Open ticket conversation]
    A --> B{Access path?}
    B -->|Employee| C[Validate session and ticket ownership]
    B -->|Guest| D[Validate guest ticket code]
    B -->|IT Support| E[Validate IT session]
    C --> F{Authorized?}
    D --> F
    E --> F
    F -->|No| G[Deny access without comment data]
    G --> END1((End))
    F -->|Yes| H[Load comments and current status]
    H --> I{Load successful?}
    I -->|No| J[Show error and retry option]
    J -->|Retry| A
    J -->|Leave| END1
    I -->|Yes| K[Display comments oldest first or empty state]
    K --> L{Ticket Closed?}
    L -->|Yes| M[Display read-only conversation]
    L -->|No| N[Display add comment form]
    M --> END2((End))
    N --> END2
```

### 5.2 Add Comment and Retry Safely

```mermaid
flowchart TD
    START((Start)) --> A[User enters comment text]
    A --> B{Submit or cancel?}
    B -->|Cancel| END1((End))
    B -->|Submit| C[Revalidate ticket access]
    C --> D{Authorized?}
    D -->|No| E[Reject and request valid access]
    E --> END1
    D -->|Yes| F{Same comment submission already saved?}
    F -->|Yes| G[Return saved comment and current permitted view]
    F -->|No| H{Ticket still writable?}
    H -->|No| I[Show read-only conversation and reject new comment]
    I --> END1
    H -->|Yes| J{Comment text valid?}
    J -->|No| K[Show field error and preserve input]
    K --> A
    J -->|Yes| L[Save comment with sender and timestamp]
    L --> M{Saved while ticket remains writable?}
    M -->|Yes| N[Refresh conversation with new comment]
    M -->|No or uncertain| O[Check prior result or show retryable error]
    O --> B
    G --> END2((End))
    N --> END2
```

## 6. Use Case Specification

### UC-01 – View Ticket Comments

| Item | Specification |
| --- | --- |
| Primary Actor | Employee / Guest / IT Support authorized on ticket |
| Precondition | Quyền truy cập ticket hợp lệ. |
| Success Postcondition | Hội thoại được hiển thị theo thời gian từ cũ đến mới. |

1. Người dùng mở chi tiết ticket qua F-03, F-04 hoặc F-11.
2. Hệ thống kiểm tra quyền, tải danh sách comment và trạng thái.
3. Hệ thống hiển thị tên/loại người gửi, nội dung, thời điểm; nếu chưa có thì hiển thị trạng thái rỗng.
4. Nếu Closed chỉ cho đọc; trạng thái còn lại cho nhập comment.

### UC-02 – Add Comment

| Item | Specification |
| --- | --- |
| Primary Actor | Employee / Guest / IT Support authorized on ticket |
| Precondition | Có quyền truy cập; ticket chưa Closed tại thời điểm gửi. |
| Success Postcondition | Một comment được lưu và hiển thị cho người gửi và IT có quyền; trạng thái ticket giữ nguyên. |

1. Người dùng nhập nội dung trao đổi và chọn Send.
2. Hệ thống kiểm tra lại quyền, lần gửi, trạng thái và nội dung.
3. Hệ thống xác định người gửi theo tài khoản hoặc danh tính Guest đã ghi nhận trên ticket, tự gán thời điểm.
4. Hệ thống lưu comment; hiển thị hội thoại cập nhật.

| ID | Condition | System Response |
| --- | --- | --- |
| AF-01 | Không có comment | Hiển thị trạng thái rỗng. |
| AF-02 | Nội dung rỗng hoặc vượt giới hạn | Báo lỗi và giữ nội dung để sửa. |
| AF-03 | Mã Guest sai, ticket khác hoặc phiên hết hạn | Từ chối truy cập/gửi. |
| AF-04 | Ticket chuyển Closed trong lúc đang nhập | Từ chối comment mới và hiển thị hội thoại chỉ đọc. |
| AF-05 | Nhấn gửi nhiều lần hoặc mất phản hồi | Cùng lần gửi logic trả comment đã lưu, không thêm trùng. |
| AF-06 | Lỗi tải/lưu | Thông báo lỗi, cho phép thử lại an toàn. |

## 7. Data Requirements and Business Rules

| Field | Required | Description |
| --- | --- | --- |
| Comment ID | Yes | Mã duy nhất do hệ thống sinh. |
| Ticket ID | Yes | Ticket chứa comment. |
| Author Type | Yes | Employee / Guest / IT Support. |
| Author Reference / Display Name | Yes | Account ID và tên đối với tài khoản; danh tính Guest lấy từ ticket. |
| Body | Yes | Văn bản trao đổi. |
| Created At | Yes | Thời điểm hệ thống tạo. |
| Submission Identity | Yes | Định danh lần gửi chống lưu trùng. |

| ID | Business Rule |
| --- | --- |
| BR-01 | Kiểm tra quyền theo F-03/F-11/F-04 ở cả đọc và ghi. |
| BR-02 | Chỉ ticket Open, In Progress, Resolved nhận comment mới; kiểm tra trạng thái ngay lúc lưu để không ghi sau khi Closed. |
| BR-03 | Comment không rỗng sau khi loại khoảng trắng; giới hạn độ dài xác định trong Design. |
| BR-04 | Danh tính người gửi do hệ thống xác định; mã Guest không hiển thị trong hội thoại. |
| BR-05 | Comment là hội thoại chung dành cho các bên có quyền; không chứa ghi chú nội bộ hoặc dữ liệu đăng nhập. |
| BR-06 | Hiển thị văn bản an toàn, không thực thi HTML/script; sắp xếp theo thời gian và ID khi trùng thời điểm. |
| BR-07 | Cùng lần gửi, ticket và danh tính chỉ tạo một comment; thử lại sau khi đã lưu trả chính comment cũ nếu vẫn có quyền. |
| BR-08 | Comment không tự đổi trạng thái, Priority, kết quả giải quyết hay nhu cầu bảo trì; xác nhận thuộc F-05. |
| BR-09 | Comment đã lưu không sửa/xóa trong MVP; bổ sung bằng comment mới khi ticket còn mở. |

## 8. Acceptance Criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | Employee có ticket cá nhân | Mở hội thoại | Hiển thị comment theo thời gian. |
| AC-02 | Guest có mã hợp lệ | Gửi comment trên ticket Guest chưa Closed | Lưu comment đúng ticket và tên Guest. |
| AC-03 | IT đăng nhập | Gửi comment hợp lệ | Employee/Guest tương ứng có thể đọc khi tải lại. |
| AC-04 | Người dùng không có quyền | Đọc/gửi trực tiếp | Từ chối, không trả dữ liệu. |
| AC-05 | Nội dung rỗng | Gửi | Báo lỗi, không tạo comment. |
| AC-06 | Ticket Closed | Thử gửi comment | Từ chối ghi, vẫn xem được lịch sử nếu có quyền. |
| AC-07 | Ticket đóng trong lúc nhập | Gửi | Không tạo comment sau khi Closed. |
| AC-08 | Cùng lần gửi đã được lưu | Thử lại | Trả comment cũ, không tạo trùng. |
| AC-09 | Ticket Resolved | Gửi comment hợp lệ | Comment được lưu, trạng thái vẫn Resolved. |
| AC-10 | Phiên hết hạn hoặc mã sai | Gửi | Từ chối, yêu cầu truy cập hợp lệ. |
| AC-11 | Lỗi lưu/tải | Thử lại | Thông báo và cho phép thử lại, không hiển thị thành công trước khi lưu. |

## 9. Dependencies and MVP Decisions

- F-01, F-03, F-04 và F-11 cung cấp quyền và màn hình chi tiết; F-05 giữ vai trò xác nhận, độc lập comment.
- F-08 là Should, có thể triển khai sau MVP Must. Comment chỉ dạng văn bản, tải lại để xem mới; Closed chỉ đọc là đề xuất phạm vi để bảo toàn lịch sử hoàn tất.
