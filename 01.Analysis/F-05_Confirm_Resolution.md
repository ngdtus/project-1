# F-05 – Confirm Resolution

## 1. Feature Overview

| Attribute | Value |
| --- | --- |
| Feature ID | F-05 |
| Feature Name | Confirm Resolution |
| Priority | Must |
| Scope | Core |
| Sources | [Project Objective](../00.Planning/Objective.md), [F-01](F-01_Login_Logout.md), [F-03](F-03_View_My_Requests.md), [F-04](F-04_Manage_Support_Requests.md) |

### Business Objective

Cho phép người gửi kiểm tra kết quả do IT cung cấp và xác nhận vấn đề đã được giải quyết thực tế. Ticket chỉ được Closed sau xác nhận của người gửi; nếu vấn đề còn tồn tại, ticket quay về In Progress cùng phản hồi để IT xử lý tiếp. Luồng áp dụng cho Employee đã đăng nhập và Guest có mã ticket hợp lệ.

## 2. Actors

| Actor | Responsibility |
| --- | --- |
| Registered Employee | Mở ticket cá nhân, kiểm tra kết quả và xác nhận hoặc phản hồi. |
| Guest Employee | Tra cứu ticket Guest bằng mã hợp lệ, sau đó thực hiện xác nhận hoặc phản hồi. |
| IT Support | Cung cấp kết quả qua F-04; tiếp nhận lại ticket khi vấn đề chưa được giải quyết. |
| System | Kiểm tra quyền và trạng thái hiện tại, lưu quyết định và lịch sử xử lý. |

## 3. Scope

**In scope**

- Mở chức năng xác nhận từ chi tiết ticket Employee tại F-03 hoặc luồng tra cứu Guest tại F-11.
- Hiển thị kết quả xử lý của IT và hai lựa chọn Confirm Resolved / Still Need Support.
- Chuyển Resolved sang Closed khi người gửi xác nhận đã giải quyết.
- Chuyển Resolved sang In Progress khi người gửi cho biết vấn đề vẫn tồn tại, kèm mô tả bắt buộc.
- Lưu quyết định, nội dung phản hồi, thời điểm và lịch sử; hiển thị kết quả mới cho IT và người gửi.
- Kiểm tra quyền, trạng thái và lượt xử lý hiện tại tại thời điểm lưu; xử lý thử lại hoặc xung đột cập nhật.

**Out of scope**

- Tự động đóng sau một khoảng thời gian, IT xác nhận thay người gửi, mở lại ticket Closed hoặc xóa ticket.
- Khảo sát hài lòng nhiều câu hỏi, chấm điểm dịch vụ và tính SLA.
- Trao đổi nhiều lượt ngoài phản hồi xác nhận (F-08).
- Cập nhật Condition hoặc Maintenance Need của thiết bị trong F-05.

## 4. Access and Status Rules

### 4.1 Access Permission

| Actor | Authorization | Can Confirm |
| --- | --- | --- |
| Employee | Phiên Employee hợp lệ và Account ID khớp người gửi ticket Employee. | Yes, when Resolved |
| Guest | Mã hợp lệ của đúng ticket Guest, được kiểm tra qua luồng F-11. | Yes, when Resolved |
| IT Support | Quyền quản lý ticket qua F-04. | No |
| Other / Unauthorized | Không có quyền tài khoản sở hữu hoặc mã Guest hợp lệ. | No |

Quyền Guest chỉ có hiệu lực cho ticket Guest tương ứng. Mã của ticket Employee không cấp quyền xác nhận thông qua Guest. Mã Guest được kiểm tra lại khi gửi quyết định; hệ thống không cấp vai trò Employee hoặc IT Support dựa trên mã này.

### 4.2 Decision and State Transition

| Current Status | Decision | Result | Feedback |
| --- | --- | --- | --- |
| Resolved | Confirm Resolved | Closed | Optional |
| Resolved | Still Need Support | In Progress | Required |
| Open / In Progress / Closed | Any new confirmation | Rejected | Not applicable |

Với một ticket được xử lý lại, IT có thể đưa In Progress sang Resolved bằng F-04. Người gửi xác nhận lại trên lượt kết quả mới nhất.

## 5. Activity Diagram

### 5.1 Verify Requester Access and Ticket Status

```mermaid
flowchart TD
    START((Start)) --> A[Requester opens ticket detail]
    A --> B{Access path?}
    B -->|Employee via F-03| C[Validate session and ticket ownership]
    B -->|Guest via F-11| D[Validate guest ticket code and access]
    C --> E{Access permitted?}
    D --> E
    E -->|No| F[Display access error without protected data]
    F --> END1((End))
    E -->|Yes| G[Load current ticket status and resolution]
    G --> H{Ticket status Resolved?}
    H -->|No| I[Show current status without confirmation action]
    I --> END1
    H -->|Yes| J[Display current resolution and response options]
    J --> END2((End))
```

### 5.2 Confirm or Request Further Support

```mermaid
flowchart TD
    START((Start)) --> A[Requester reviews resolution]
    A --> B{Issue solved?}
    B -->|Yes| C[Choose Confirm Resolved and optional feedback]
    B -->|No| D[Choose Still Need Support and enter feedback]
    D --> E{Feedback provided?}
    E -->|No| F[Display required feedback error]
    F --> D
    E -->|Yes| G[Review decision]
    C --> G
    G --> H{Submit decision?}
    H -->|Cancel| I[Return to detail without change]
    I --> END1((End))
    H -->|Submit| J[Validate access and current resolution revision]
    J --> K{Authorized and current status Resolved?}
    K -->|No| L[Reject new decision and refresh allowed view]
    L --> END1
    K -->|Yes| M{Decision and feedback valid?}
    M -->|No| N[Display validation errors]
    N --> G
    M -->|Yes| O{Selected decision?}
    O -->|Confirm Resolved| P[Prepare Closed status]
    O -->|Still Need Support| Q[Prepare In Progress status with feedback]
    P --> R[Save decision, status and history]
    Q --> R
    R --> S{Save successful?}
    S -->|No or uncertain| T[Resolve prior result or offer safe retry]
    T --> G
    S -->|Yes| U[Show saved result and return to ticket detail]
    U --> END2((End))
```

### 5.3 Handle Repeated or Stale Confirmation

```mermaid
flowchart TD
    START((Start)) --> A[Receive confirmation submission]
    A --> B{Requester access still valid?}
    B -->|No| C[Reject without disclosing protected ticket data]
    C --> END1((End))
    B -->|Yes| D{Same decision submission already committed?}
    D -->|Yes| E[Return recorded decision and current allowed state]
    D -->|No| F{Ticket Resolved and revision matches?}
    F -->|No| G[Return stale state message and refresh details]
    G --> END1
    F -->|Yes| H{Decision and feedback valid?}
    H -->|No| I[Return validation errors]
    I --> END1
    H -->|Yes| J[Save transition, feedback, history and submission identity]
    J --> K{Committed with current revision?}
    K -->|No or uncertain| L[Check prior result or return retryable error]
    L --> END1
    K -->|Yes| M[Return saved decision and status]
    E --> END2((End))
    M --> END2
```

Định danh lần xác nhận gắn với ticket, quyền người gửi và lượt kết quả đang được xác nhận. Khi IT xử lý lại và đưa ticket sang Resolved lần nữa, người gửi phải xác nhận lượt kết quả mới, không dùng hành động cũ để đóng ticket.

## 6. Use Case Specification

### UC-01 – Confirm Resolved

| Item | Specification |
| --- | --- |
| Primary Actor | Employee chủ ticket hoặc Guest có mã hợp lệ |
| Trigger | Chọn Confirm Resolution từ chi tiết ticket Resolved. |
| Precondition | Có quyền với ticket tương ứng; trạng thái hiện tại Resolved. |
| Success Postcondition | Ticket Closed, lưu thời điểm xác nhận và lịch sử; phản hồi bổ sung được lưu nếu có. |

1. Người gửi mở ticket qua F-03 hoặc F-11.
2. Hệ thống xác thực quyền và hiển thị kết quả mới nhất.
3. Người gửi kiểm tra vấn đề thực tế, chọn Confirm Resolved, nhập phản hồi bổ sung nếu muốn và gửi.
4. Hệ thống kiểm tra lại quyền, trạng thái và phiên bản kết quả hiện tại; ghi nhận quyết định và Closed cùng lịch sử.
5. Hệ thống hiển thị kết quả, đóng chức năng xác nhận và cập nhật dữ liệu cho IT.

### UC-02 – Still Need Support

| Item | Specification |
| --- | --- |
| Primary Actor | Employee chủ ticket hoặc Guest có mã hợp lệ |
| Trigger | Người gửi kiểm tra kết quả và thấy vấn đề còn tồn tại. |
| Precondition | Có quyền với ticket tương ứng; trạng thái hiện tại Resolved. |
| Success Postcondition | Ticket trở lại In Progress, phản hồi được lưu; IT có thể tiếp tục xử lý trong F-04. |

1. Người gửi đọc kết quả, chọn Still Need Support.
2. Người gửi mô tả vấn đề còn tồn tại và gửi phản hồi.
3. Hệ thống kiểm tra quyền, trạng thái, phiên bản và nội dung phản hồi.
4. Hệ thống lưu quyết định, phản hồi và chuyển ticket về In Progress cùng lịch sử.
5. Người gửi xem trạng thái mới; IT nhìn thấy phản hồi qua F-04 và tiếp tục xử lý. Kết quả xử lý trước được bảo toàn trong lịch sử.

**Alternative and exception flows**

| ID | Condition | System Response |
| --- | --- | --- |
| AF-01 | Phiên Employee hết hạn hoặc ticket không thuộc tài khoản | Từ chối thao tác; yêu cầu đăng nhập lại nếu cần. |
| AF-02 | Guest dùng mã sai, mã của ticket khác hoặc mã ticket Employee | Từ chối, trả thông báo chung và không tiết lộ dữ liệu ngoài quyền. |
| AF-03 | Ticket không còn Resolved hoặc đã được xử lý ở lượt mới | Từ chối hành động cũ và hiển thị trạng thái mới nhất nếu có quyền. |
| AF-04 | Chọn Still Need Support nhưng thiếu phản hồi | Hiển thị lỗi bắt buộc, giữ lựa chọn; ticket vẫn Resolved. |
| AF-05 | Người gửi hủy trước khi Submit | Quay về chi tiết, không thay đổi ticket. |
| AF-06 | Nhấn lặp hoặc thử lại cùng lần xác nhận đã lưu | Trả kết quả đã ghi nhận, không thêm lần chuyển trạng thái trùng. |
| AF-07 | Lỗi kết nối hoặc lỗi lưu | Kiểm tra kết quả lần gửi trước, cho phép thử lại; không lưu trạng thái và lịch sử một phần. |
| AF-08 | IT hoặc người gửi khác có quyền hợp lệ đã thay đổi ticket | Từ chối ghi đè phiên bản cũ; tải lại dữ liệu hiện tại. |

## 7. Data Requirements and Business Rules

### 7.1 Confirmation Data

| Field | Required | Description |
| --- | --- | --- |
| Ticket ID / Code | Yes | Tham chiếu ticket được xác nhận. |
| Requester Authorization | Yes | Account ID từ phiên Employee hoặc quyền từ mã Guest hợp lệ; mã Guest không được đưa vào lịch sử hiển thị. |
| Resolution Revision | Yes | Phiên bản kết quả đang được người gửi xem, dùng phát hiện thao tác cũ. |
| Decision | Yes | Confirm Resolved hoặc Still Need Support. |
| Requester Feedback | Conditional | Bắt buộc với Still Need Support; tùy chọn với Confirm Resolved. |
| Resulting Status | Yes | Closed hoặc In Progress, do hệ thống xác định. |
| Confirmed At / Updated At | Yes | Thời điểm hệ thống lưu quyết định. |
| Submission Identity | Yes | Định danh lần gửi xác nhận, chống lưu lặp khi thử lại. |
| History | Yes | Trạng thái trước/sau, người xác nhận, thời điểm và phản hồi theo quyền. |

### 7.2 Interface Requirements

| UI Element | Behavior |
| --- | --- |
| Ticket Summary | Mã, tiêu đề, trạng thái Resolved và kết quả IT hiện tại. |
| Confirm Resolved | Lựa chọn khi vấn đề đã được giải quyết. |
| Still Need Support | Lựa chọn khi vấn đề vẫn còn tồn tại. |
| Feedback | Tùy chọn khi Confirm; bắt buộc khi Still Need Support. |
| Submit / Cancel | Xem lại quyết định trước khi gửi; Cancel trở về chi tiết khi chưa gửi. |
| Result Message | Hiển thị trạng thái Closed hoặc In Progress đã lưu và hướng dẫn theo dõi tiếp. |

### 7.3 Business Rules

| ID | Business Rule |
| --- | --- |
| BR-01 | Chỉ người có quyền trên ticket theo F-03/F-11 được xác nhận; IT không xác nhận thay người gửi. |
| BR-02 | Quyền tài khoản hoặc quyền mã Guest phải được kiểm tra lại trên mỗi lần gửi quyết định. |
| BR-03 | Chỉ ticket Resolved tại phiên bản kết quả hiện hành được nhận một quyết định mới. |
| BR-04 | Confirm Resolved đặt Closed; phản hồi bổ sung có thể để trống. |
| BR-05 | Still Need Support đặt In Progress và yêu cầu phản hồi không rỗng, kể cả sau khi loại khoảng trắng. |
| BR-06 | Trạng thái đích được hệ thống xác định từ quyết định, không nhận giá trị tùy ý từ client. |
| BR-07 | Mỗi lượt Resolved nhận tối đa một quyết định hợp lệ; lưu lại cùng lần gửi không tạo thay đổi hay lịch sử trùng. |
| BR-08 | Lưu quyết định, trạng thái và lịch sử nhất quán; nếu phiên bản đã đổi, từ chối thao tác cũ. |
| BR-09 | Khi người gửi yêu cầu xử lý tiếp, kết quả và phản hồi lượt trước được bảo toàn trong lịch sử; IT có thể bổ sung kết quả mới tại F-04. |
| BR-10 | Ticket Closed không được mở lại trong MVP. Vấn đề phát sinh sau đó có thể gửi ticket mới qua F-02 hoặc F-10. |
| BR-11 | Xác nhận không tự thay đổi tình trạng hoạt động hay nhu cầu bảo trì của thiết bị. |
| BR-12 | Mã Guest không xuất hiện trong lịch sử xác nhận; truy cập bằng mã không tạo quyền tài khoản. |

### 7.4 Business Example

Guest báo Scanner 01 (EQ-010) tại Shared Equipment (BO-WS-00) không lưu được PDF. Sau khi IT kiểm tra ứng dụng quét và thư mục lưu, ticket IT-1044 chuyển Resolved. Guest nhập mã tra cứu riêng, thử quét lại và chọn Confirm Resolved nếu lưu thành công. Nếu vẫn lỗi khi lưu PDF, chọn Still Need Support và mô tả hiện tượng; ticket quay lại In Progress. Với Employee, ticket IT-1040 về iPad 01 (EQ-003) tại Table 1 được xác nhận tương tự trong My Requests sau khi đăng nhập.

## 8. Acceptance Criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | Employee sở hữu ticket Resolved | Mở chi tiết | Hiển thị kết quả và hai lựa chọn xác nhận. |
| AC-02 | Guest có mã hợp lệ của ticket Guest Resolved | Mở luồng xác nhận | Có thể xem kết quả và xác nhận không cần tài khoản. |
| AC-03 | Người gửi có quyền, ticket Resolved | Chọn Confirm Resolved và Submit | Ticket Closed, lưu quyết định, thời điểm và lịch sử. |
| AC-04 | Người gửi có quyền, ticket Resolved | Chọn Still Need Support và nhập phản hồi | Ticket In Progress, IT thấy phản hồi và kết quả trước vẫn còn trong lịch sử. |
| AC-05 | Ticket Resolved | Gửi Still Need Support với phản hồi rỗng | Báo lỗi bắt buộc, không thay đổi trạng thái. |
| AC-06 | Ticket Open, In Progress hoặc Closed | Gửi một quyết định mới | Từ chối thay đổi. |
| AC-07 | Employee khác hoặc IT Support | Cố xác nhận qua F-05 | Từ chối thao tác. |
| AC-08 | Guest không có mã hợp lệ hoặc dùng mã ticket Employee | Thực hiện xác nhận | Từ chối và không tiết lộ dữ liệu ngoài quyền. |
| AC-09 | Employee đang xác nhận nhưng phiên hết hạn | Submit | Từ chối lưu, yêu cầu xác thực lại. |
| AC-10 | Người gửi chưa Submit | Chọn Cancel | Không thay đổi trạng thái hoặc lịch sử. |
| AC-11 | Cùng lần xác nhận đã được lưu | Người gửi gửi lại do mất phản hồi | Trả kết quả đã ghi nhận, không thêm lịch sử trùng. |
| AC-12 | Có hai quyết định cạnh tranh trên cùng lượt Resolved | Hệ thống xử lý cả hai | Chỉ một quyết định được lưu; quyết định còn lại nhận kết quả hiện tại/xung đột. |
| AC-13 | IT đã Resolve lượt mới sau khi xử lý lại | Người gửi gửi form xác nhận cũ | Từ chối thao tác cũ; phải xem và xác nhận kết quả lượt mới. |
| AC-14 | Lỗi lưu lịch sử hoặc quyết định | Hệ thống xử lý Submit | Không tạo thay đổi một phần; kiểm tra kết quả trước khi thử lại. |
| AC-15 | Ticket có liên kết thiết bị | Người gửi Confirm hoặc Request Further Support | Condition và Maintenance Need không tự thay đổi. |

## 9. Dependencies and MVP Decisions

- F-01 xác thực Employee; F-03 và F-11 cung cấp đường dẫn từ chi tiết ticket; F-04 tạo kết quả Resolved và nhận ticket In Progress để xử lý lại.
- F-07 cung cấp thông tin thiết bị, quản lý trạng thái bảo trì độc lập; F-08 bổ sung trao đổi nếu triển khai.
- Phản hồi tùy chọn khi xác nhận thành công và bắt buộc khi yêu cầu xử lý tiếp là quyết định MVP. Dùng định danh lần gửi và phiên bản kết quả để chống xác nhận trùng hoặc cũ; chi tiết triển khai thuộc Design.
