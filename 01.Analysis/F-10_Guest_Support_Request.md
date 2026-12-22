# F-10 – Guest Support Request

## 1. Feature Overview

| Attribute | Value |
| --- | --- |
| Feature ID | F-10 |
| Feature Name | Guest Support Request |
| Priority | Must |
| Scope | Core |
| Sources | [Project Objective](../00.Planning/Objective.md), [Device Catalog](../00.Planning/input/Device.md), [F-01](F-01_Login_Logout.md), [F-02](F-02_Submit_Support_Request.md) |

### Business Objective

Giúp nhân viên gửi yêu cầu IT nhanh khi chưa có tài khoản hoặc không thể đăng nhập. Người gửi chỉ cần nhập tên và thông tin sự cố, sau đó nhận mã ticket riêng để theo dõi qua F-11. IT xử lý ticket Guest trong cùng hàng đợi với Employee.

## 2. Actors

| Actor | Responsibility |
| --- | --- |
| Guest Employee | Nhập tên, tiêu đề, nhóm vấn đề, mô tả; chọn thiết bị nếu có; gửi và lưu mã ticket. |
| System | Kiểm tra dữ liệu và giới hạn gửi, tạo ticket Guest, cấp mã duy nhất khó đoán, hiển thị kết quả. |
| IT Support | Tiếp nhận ticket Guest trong F-04. |
| Registered Employee | Có thể đăng nhập và sử dụng F-02 thay vì luồng Guest. |

## 3. Scope

**In scope**

- Mở Quick Support Request từ trang hỗ trợ công khai mà không cần tài khoản.
- Nhập tên người gửi, tiêu đề, Category, mô tả và tối đa một thiết bị tùy chọn.
- Kiểm tra dữ liệu, giới hạn gửi để giảm spam, tạo ticket Open, Requester Type = Guest.
- Cấp mã tra cứu duy nhất khó đoán; cho phép sao chép/lưu mã và chuyển sang F-11.
- Xử lý validation, lỗi lưu, gửi lặp và mất phản hồi an toàn.

**Out of scope**

- Đăng ký tài khoản, xác thực tên người gửi, OTP, email, số điện thoại bắt buộc hoặc gửi mã qua dịch vụ bên ngoài.
- Tra cứu bằng tên, xem danh sách toàn bộ ticket Guest, tự liên kết ticket Guest với tài khoản nếu người gửi đăng nhập sau đó.
- Khôi phục mã tự động khi người gửi mất mã; tra cứu và xác nhận thuộc F-11/F-05.
- Upload tệp, tự phân công và xác định Priority.

## 4. Access and Form Requirements

| Actor | Access |
| --- | --- |
| Guest | Mở và gửi form Quick Support Request không cần đăng nhập. |
| Employee | Khi đang đăng nhập, sử dụng F-02 để ticket gắn với tài khoản. |
| IT Support | Quản lý kết quả qua F-04; không sử dụng F-10 khi đang đăng nhập. |

| Form Element | Required | Behavior |
| --- | --- | --- |
| Requester Name | Yes | Nhập tên để IT nhận biết khi hỗ trợ trực tiếp; không dùng như thông tin xác thực. |
| Title | Yes | Tiêu đề ngắn của vấn đề. |
| Category | Yes | Chọn một trong tám nhóm theo [Device.md](../00.Planning/input/Device.md). |
| Description | Yes | Mô tả hiện tượng, khu vực nếu biết và nhu cầu hỗ trợ. |
| Equipment | No | Tìm theo mã, tên, vị trí; chọn một thiết bị hoặc bỏ qua. |
| Submit / Cancel | — | Gửi hoặc quay về portal khi chưa gửi. |
| Confirmation | — | Hiển thị mã tra cứu, trạng thái Open tại thời điểm tạo, lưu ý giữ mã riêng và liên kết Track Request. |

## 5. Activity Diagram

### 5.1 Submit Guest Request

```mermaid
flowchart TD
    START((Start)) --> A[Open Quick Support Request]
    A --> B{Authenticated account session?}
    B -->|Employee| C[Open registered request F-02]
    B -->|IT Support| D[Return to IT workspace]
    C --> END1((End))
    D --> END1
    B -->|No| E[Display guest request form]
    E --> F[Enter name, title, category and description]
    F --> G{Related equipment known?}
    G -->|Yes| H[Select equipment by code, name or location]
    G -->|No| I[Leave equipment empty]
    H --> J{Submit or cancel?}
    I --> J
    J -->|Cancel| K[Return to public portal]
    K --> END1
    J -->|Submit| L[Validate guest context, data and submission limits]
    L --> M{Request accepted for saving?}
    M -->|No| N[Display appropriate error or access route]
    N -->|Correct or retry| E
    N -->|Leave| END1
    M -->|Yes| O[Prepare Open guest ticket and private lookup code]
    O --> P[Save ticket and submission identity]
    P --> Q{Committed or prior result found?}
    Q -->|Yes| R[Display success and private ticket code]
    Q -->|No or uncertain| S[Offer safe retry with same submission identity]
    S --> J
    R --> END2((End))
```

### 5.2 Receipt and Ticket Code Storage

```mermaid
flowchart TD
    START((Start)) --> A[Guest receives successful ticket confirmation]
    A --> B[Display ticket code, Open status and private-code instruction]
    B --> C{Guest action?}
    C -->|Copy code| D[Attempt clipboard copy]
    D --> E{Copy successful?}
    E -->|Yes| F[Display copied confirmation]
    E -->|No| G[Keep code visible for manual copy or note]
    F --> C
    G --> C
    C -->|Track request| H[Open F-11 and allow code lookup]
    C -->|Return to portal| I[Return after reminding guest to keep code]
    H --> END((End))
    I --> END
```

### 5.3 Validation and Safe Guest Retry

```mermaid
flowchart TD
    START((Start)) --> A[Receive guest submission]
    A --> B{Guest context and submission allowed?}
    B -->|No| C[Return access route or temporary limit message]
    C --> END1((End))
    B -->|Yes| D{Same private submission identity already committed?}
    D -->|Yes| E[Return original result only to holder of valid retry identity]
    D -->|No| F{Required fields and category valid?}
    F -->|No| G[Return validation errors]
    G --> END1
    F -->|Yes| H{Equipment reference valid or empty?}
    H -->|No| I[Request reselection or removal]
    I --> END1
    H -->|Yes| J[Generate unique unpredictable lookup code]
    J --> K[Create guest ticket and protected retry result atomically]
    K --> L{Committed?}
    L -->|Yes| M[Return original code to guest]
    L -->|No or uncertain| N[Resolve prior result or return retryable error]
    N --> END1
    E --> END2((End))
    M --> END2
```

Định danh chống gửi trùng của Guest phải riêng tư, khó đoán và gắn với lần gửi, được bảo toàn khi thử lại. Không dùng tên hoặc nội dung giống nhau để trả mã ticket. Cơ chế cấp lại kết quả khi mất phản hồi chỉ áp dụng cho cùng lần gửi hợp lệ trong thời hạn retry được xác định tại Design.

## 6. Use Case Specification

### UC-01 – Submit Guest Support Request

| Item | Specification |
| --- | --- |
| Primary Actor | Guest Employee |
| Trigger | Chọn Quick Support Request trên portal. |
| Precondition | Truy cập portal ở trạng thái Guest; không cần tài khoản. |
| Success Postcondition | Một ticket Guest Open được tạo; mã duy nhất khó đoán được cung cấp cho người gửi, IT thấy ticket trong F-04. |
| Failure Postcondition | Không tạo ticket nếu dữ liệu không hợp lệ; kết quả chưa xác định được kiểm tra trước khi thử lại. |

1. Guest chọn Quick Support Request. Hệ thống hiển thị form dành cho Guest.
2. Guest nhập tên, tiêu đề, Category, mô tả và chọn thiết bị nếu biết.
3. Guest chọn Submit. Hệ thống kiểm tra ngữ cảnh truy cập, dữ liệu, tham chiếu thiết bị và giới hạn gửi.
4. Hệ thống sinh mã duy nhất khó đoán, lưu ticket với Guest, tên người gửi, Status = Open, Priority chưa xác định.
5. Hệ thống xác nhận gửi thành công, hiển thị mã và nhắc giữ mã riêng.
6. Guest sao chép/ghi lại mã, chuyển sang F-11 hoặc quay về portal.

| ID | Condition | System Response |
| --- | --- | --- |
| AF-01 | Chưa nhập tên, tiêu đề, Category hoặc mô tả | Báo lỗi tại trường, giữ nội dung để sửa. |
| AF-02 | Không biết thiết bị | Cho phép bỏ trống và gửi. |
| AF-03 | Category/thiết bị không hợp lệ | Yêu cầu chọn lại, với thiết bị có thể bỏ liên kết. |
| AF-04 | Vượt giới hạn gửi | Thông báo tạm thời, cho phép thử lại sau; không tạo ticket mới. |
| AF-05 | Đã đăng nhập trong lúc mở form Guest | Điều hướng theo vai trò F-01/F-02, không tạo ticket Guest từ ngữ cảnh tài khoản. |
| AF-06 | Người dùng hủy trước khi gửi | Quay lại portal, không lưu ticket chưa gửi. |
| AF-07 | Lỗi lưu hoặc mất phản hồi sau khi đã lưu | Sử dụng định danh riêng của lần gửi để kiểm tra, trả kết quả đã lưu hoặc thử lại, không tạo trùng. |
| AF-08 | Sao chép mã thất bại | Giữ mã trên màn hình để người dùng ghi lại thủ công. |
| AF-09 | Người gửi làm mất mã sau khi rời trang | Hướng dẫn liên hệ IT trực tiếp hoặc gửi yêu cầu mới nếu cần; không cung cấp mã qua tra cứu tên. |

## 7. Data Requirements and Business Rules

| Field | Required | Description |
| --- | --- | --- |
| Requester Type | Yes | Guest, do hệ thống gán. |
| Requester Name | Yes | Tên người gửi tự khai báo, không xác minh danh tính. |
| Requester Account ID | No | Trống với Guest. |
| Title / Category / Description | Yes | Nội dung yêu cầu như F-02. |
| Attachments | No | Ảnh minh họa tùy chọn, áp dụng quy tắc F-02 và quyền riêng của Guest ticket. |
| Equipment | No | Tham chiếu một thiết bị hợp lệ hoặc để trống. |
| Ticket Code | Yes | Mã duy nhất, khó đoán, dùng như thông tin truy cập riêng của ticket Guest. |
| Status | Yes | Open khi tạo. |
| Priority | No | Chưa xác định đến khi IT phân loại. |
| Resolution / Requester Feedback | No | Trống khi mới gửi. |
| Created At / Updated At | Yes | Thời điểm tạo và cập nhật. |
| Private Submission Identity | Yes | Định danh khó đoán của lần gửi, giới hạn dùng cho retry đúng lần gửi. |

| ID | Business Rule |
| --- | --- |
| BR-01 | Guest không cần tài khoản, email, số điện thoại hoặc mật khẩu. Tên bắt buộc để IT nhận biết, không dùng xác thực. |
| BR-02 | Requester Type = Guest, Account ID trống, Priority chưa xác định, Status = Open do hệ thống gán; người gửi không tự thay đổi. |
| BR-03 | Tên, Title, Category và Description bắt buộc, không chấp nhận chuỗi chỉ khoảng trắng. Category phải thuộc Device.md. |
| BR-04 | Equipment tùy chọn và phải tham chiếu hồ sơ hợp lệ nếu chọn; chỉ cung cấp mã, tên, vị trí trong bộ chọn. |
| BR-05 | Mã ticket Guest duy nhất và sinh từ nguồn ngẫu nhiên an toàn trong triển khai; không dùng mã tuần tự dễ đoán hoặc suy ra từ tên. |
| BR-06 | Mã là thông tin truy cập riêng. Giao diện nhắc lưu riêng; không đưa mã tra cứu bí mật vào log, URL công khai, thống kê, hội thoại hay danh sách quản lý hiển thị không cần thiết. IT có thể dùng định danh ticket nội bộ để xử lý. |
| BR-07 | Hệ thống giới hạn gửi Guest để giảm spam; ngưỡng, thời gian và cách nhận diện được thống nhất khi Design. |
| BR-08 | Một lần gửi logic hợp lệ chỉ tạo một ticket. Lưu ticket và định danh lần gửi nhất quán; chỉ trả lại mã khi có định danh retry hợp lệ của đúng lần gửi, không trả theo tên/nội dung. |
| BR-09 | Chỉ hiển thị thành công khi ticket đã lưu. Ticket Guest mới xuất hiện tại F-04; không xuất hiện tại My Requests của tài khoản chỉ vì người dùng đăng nhập sau đó. |
| BR-10 | Tên và mô tả hiển thị dưới dạng văn bản an toàn; không yêu cầu nhập mật khẩu hay dữ liệu bí mật của nhân viên. |
| BR-11 | Tra cứu mã thuộc F-11; không cấp quyền tài khoản hay quyền xem danh sách ticket Guest. |

## 8. Acceptance Criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | Guest chưa đăng nhập | Mở Quick Support Request | Hiển thị form không yêu cầu tài khoản. |
| AC-02 | Guest nhập đủ thông tin, chọn thiết bị hợp lệ | Submit | Tạo một ticket Guest Open với mã khó đoán, Account ID trống. |
| AC-03 | Guest không biết thiết bị | Gửi thông tin bắt buộc | Ticket được tạo không liên kết thiết bị. |
| AC-04 | Thiếu tên hoặc trường bắt buộc | Submit | Báo lỗi, không tạo ticket. |
| AC-05 | Category hoặc tham chiếu thiết bị sai | Submit | Báo lỗi, cho phép sửa hoặc bỏ thiết bị. |
| AC-06 | Guest vượt giới hạn gửi | Gửi thêm | Thông báo tạm thời và từ chối tạo ticket. |
| AC-07 | Ticket đã được lưu | Màn hình xác nhận xuất hiện | Hiển thị mã, Open, hướng dẫn giữ mã riêng và liên kết F-11. |
| AC-08 | Guest không thể sao chép tự động | Chọn Copy | Mã còn hiển thị để ghi lại thủ công. |
| AC-09 | Lần gửi mất phản hồi sau commit | Thử lại với định danh hợp lệ | Trả đúng kết quả đã lưu, không tạo trùng. |
| AC-10 | Người khác chỉ biết tên hoặc nội dung giống ticket | Gửi/đòi lại kết quả | Không trả mã của ticket đã có dựa trên tên hoặc nội dung. |
| AC-11 | Employee đang có phiên | Mở F-10 | Điều hướng sang F-02 để tạo yêu cầu theo tài khoản. |
| AC-12 | Ticket Guest đã tạo | IT mở F-04 | Ticket xuất hiện, phân biệt Requester Type = Guest. |
| AC-13 | Guest đăng nhập sau khi gửi | Mở My Requests | Không tự liên kết ticket Guest vào tài khoản. |
| AC-14 | Guest chưa Submit | Chọn Cancel | Không tạo ticket mới. |
| AC-15 | Guest chọn ảnh hợp lệ khi gửi yêu cầu | Tra cứu bằng mã riêng | Ảnh hiển thị trong ticket tương ứng; mã khác không cấp quyền xem ảnh. |

## 9. Dependencies and MVP Decisions

- F-01 cung cấp portal Guest và điều hướng tài khoản; F-02 dùng chung quy tắc tạo yêu cầu; F-07 cung cấp bộ chọn thiết bị; F-04 xử lý ticket Guest; F-11 tra cứu bằng mã; F-05 xác nhận khi Resolved.
- Không yêu cầu liên hệ điện tử hoặc xác thực tên. Mã tra cứu và định danh retry cần thiết kế riêng tư; định dạng mã, thời hạn retry, giới hạn gửi và xử lý mã trong kho dữ liệu sẽ được xác định tại Design.
