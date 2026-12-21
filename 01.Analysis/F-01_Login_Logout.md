# F-01 – Login & Logout

## 1. Feature Overview

| Attribute | Value |
| --- | --- |
| Feature ID | F-01 |
| Feature Name | Login & Logout |
| Priority | Must |
| Scope | Supporting |
| Source | [Project Objective](../00.Planning/Objective.md) |

### Business Objective

Xác thực người dùng có tài khoản, điều hướng đến khu vực làm việc phù hợp với vai trò và bảo vệ dữ liệu của hệ thống. Nhân viên vẫn có thể gửi hoặc tra cứu yêu cầu hỗ trợ dưới dạng Guest ngay cả khi chưa đăng nhập hoặc gặp sự cố tài khoản.

## 2. Actors

| Actor | Description |
| --- | --- |
| Guest Employee | Người chưa đăng nhập; có thể đọc hướng dẫn, gửi yêu cầu nhanh và sử dụng mã ticket hợp lệ. |
| Registered Employee | Nhân viên có tài khoản; quản lý các yêu cầu hỗ trợ của chính mình. |
| IT Support Staff | Nhân viên IT có tài khoản; quản lý ticket, thiết bị và bài hướng dẫn theo quyền. |
| System | Xác thực thông tin đăng nhập, quản lý phiên và kiểm tra quyền truy cập. |

## 3. Scope

**In scope**

- Đăng nhập bằng tên tài khoản và mật khẩu.
- Tạo, kiểm tra và kết thúc phiên đăng nhập.
- Phân quyền và điều hướng theo vai trò Employee hoặc IT Support.
- Duy trì các chức năng dành cho Guest khi chưa đăng nhập.
- Xử lý thông tin đăng nhập sai, phiên hết hạn và truy cập thiếu quyền.

**Out of scope**

- Đăng ký tài khoản công khai, đặt lại mật khẩu tự động, đăng nhập một lần (SSO) và xác thực đa yếu tố (MFA).
- Quy trình tạo và quản trị tài khoản chuyên sâu. MVP sử dụng tài khoản Employee và IT Support được tạo sẵn.
- Chi tiết gửi và tra cứu ticket Guest thuộc F-10 và F-11.

## 4. Access Permission Matrix

| Function | Guest | Employee | IT Support |
| --- | --- | --- | --- |
| F-01 Login & Logout | Login | Logout | Logout |
| F-02 Submit Support Request | No | Yes | No |
| F-03 View My Requests | No | Own tickets | No |
| F-04 Manage Support Requests | No | No | Yes |
| F-05 Confirm Resolution | Own guest ticket by code | Own tickets | No |
| F-06 Knowledge Base | Read | Read | Read / Manage |
| F-07 Equipment Management | Select device in request | Select device in request | View / Manage |
| F-08 Ticket Comments (Should) | Guest ticket by code | Own tickets | Yes |
| F-09 Support Dashboard (Could) | No | No | Yes |
| F-10 Guest Support Request | Yes | No | No |
| F-11 Track Request by Ticket Code | Guest ticket by code | No | No |

Guest là trạng thái truy cập chưa đăng nhập. Quyền truy cập ticket Guest phát sinh từ mã ticket hợp lệ. Ma trận sử dụng hai vai trò tài khoản được xác định trong Objective; việc giới hạn F-02/F-03 cho Employee và F-10/F-11 cho Guest là giả định phân tích MVP.

## 5. Activity Diagram

Mermaid flowchart mô tả activity diagram với các bước của người dùng và hệ thống, các điểm quyết định và đường kết thúc.

### 5.1 Login and Role-Based Access

```mermaid
flowchart TD
    START((Start)) --> A[User opens system]
    A --> B{Valid session?}
    B -->|Yes| R{Account role?}
    B -->|No| C[Display public support portal]
    C --> D{Select action}

    D -->|Read guide| G1[Open Knowledge Base F-06]
    D -->|Quick support request| G2[Open guest submission F-10]
    D -->|Track request| G3[Open ticket-code lookup F-11]
    G1 --> END1((End))
    G2 --> END1
    G3 --> END1

    D -->|Login| E[Display login form]
    E --> F[User enters username and password]
    F --> H{Required fields complete?}
    H -->|No| I[Display field validation errors]
    I --> E
    H -->|Yes| J{Login attempt allowed?}
    J -->|No| K[Display temporary retry message]
    K --> M{Retry later?}
    J -->|Yes| L[Validate credentials and account status]
    L --> N{Authentication successful?}
    N -->|No| O[Display generic login error]
    O --> M
    M -->|Yes| E
    M -->|No| C

    N -->|Yes| P[Create authenticated session]
    P --> R
    R -->|Employee| S[Open Employee portal]
    R -->|IT Support| T[Open IT Support workspace]
    R -->|Invalid role| U[Invalidate session and deny access]
    U --> C
    S --> END2((End))
    T --> END2
```

### 5.2 Protected Function Access

```mermaid
flowchart TD
    START((Start)) --> A[User requests a protected function]
    A --> B{Valid session?}
    B -->|No| C[Display login requirement]
    C --> D[Login via F-01 or return to public portal]
    D --> END1((End))
    B -->|Yes| E{Role permits action?}
    E -->|No| F[Display access denied]
    F --> END2((End))
    E -->|Yes| G{Resource access permitted?}
    G -->|No| F
    G -->|Yes| H[Allow access to requested function]
    H --> END2
```

Ví dụ, Employee chỉ được truy cập ticket liên kết với tài khoản của mình. IT Support được truy cập các chức năng quản lý theo ma trận quyền. Kiểm tra quyền được thực hiện tại hệ thống cho mỗi yêu cầu; ẩn nút giao diện chỉ là hỗ trợ hiển thị.

### 5.3 Logout and Session Expiration

```mermaid
flowchart TD
    START((Start)) --> A[User has authenticated session]
    A --> B{Session event}
    B -->|User selects Logout| C[Invalidate authenticated session]
    B -->|Session expires| D[Reject protected access and invalidate session]
    C --> E[Clear authentication state]
    D --> E
    E --> F[Return to public support portal]
    F --> G{User wants protected function?}
    G -->|Yes| H[Display login form]
    G -->|No| I[Continue as Guest]
    H --> END((End))
    I --> END
```

## 6. Use Case Specification

### UC-01 – Login

| Item | Specification |
| --- | --- |
| Primary Actor | Employee / IT Support |
| Trigger | Người dùng chọn Login hoặc truy cập chức năng cần đăng nhập. |
| Precondition | Người dùng có tài khoản hợp lệ được tạo sẵn; chưa có phiên đăng nhập hợp lệ. |
| Success Postcondition | Phiên đăng nhập được tạo và người dùng truy cập khu vực theo đúng vai trò. |
| Failure Postcondition | Không tạo phiên; người dùng vẫn có thể chọn chức năng dành cho Guest. |

**Main flow**

1. Người dùng chọn Login.
2. Hệ thống hiển thị form đăng nhập.
3. Người dùng nhập username, password và chọn Login.
4. Hệ thống kiểm tra dữ liệu, giới hạn thử đăng nhập, xác thực tài khoản và trạng thái hoạt động.
5. Hệ thống tạo phiên đăng nhập, xác định vai trò từ tài khoản và điều hướng đến Employee Portal hoặc IT Support Workspace.

**Alternative and exception flows**

| ID | Condition | System Response |
| --- | --- | --- |
| AF-01 | Thiếu username hoặc password | Hiển thị lỗi tại trường tương ứng, cho phép nhập lại. |
| AF-02 | Sai thông tin đăng nhập hoặc tài khoản không hoạt động | Hiển thị lỗi chung; không tạo phiên. |
| AF-03 | Vượt giới hạn thử đăng nhập | Tạm thời giới hạn thử lại và hiển thị thông báo. Guest portal vẫn có thể sử dụng. |
| AF-04 | Người dùng hủy đăng nhập | Quay về trang hỗ trợ Guest. |
| AF-05 | Vai trò tài khoản không hợp lệ | Từ chối truy cập và hủy phiên nếu đã tạo. |
| AF-06 | Hệ thống không thể xác thực do lỗi kỹ thuật | Thông báo không thể đăng nhập lúc này, cho phép thử lại; không cấp phiên. |

### UC-02 – Logout

| Item | Specification |
| --- | --- |
| Primary Actor | Employee / IT Support |
| Trigger | Người dùng chọn Logout. |
| Precondition | Người dùng đã đăng nhập. |
| Success Postcondition | Phiên đăng nhập mất hiệu lực và người dùng trở về trang hỗ trợ Guest. |

**Main flow**

1. Người dùng chọn Logout.
2. Hệ thống hủy phiên đăng nhập và xóa trạng thái xác thực của phiên trên trình duyệt.
3. Hệ thống điều hướng đến trang hỗ trợ Guest.
4. Khi truy cập lại chức năng yêu cầu đăng nhập, hệ thống yêu cầu một phiên hợp lệ mới.

## 7. Data Requirements and Business Rules

### 7.1 User Data

| Field | Required | Description |
| --- | --- | --- |
| User ID | Yes | Mã định danh duy nhất của tài khoản. |
| Username | Yes | Tên đăng nhập duy nhất. |
| Full Name | Yes | Tên hiển thị của nhân viên. |
| Password Hash | Yes | Giá trị băm mật khẩu dùng để xác thực. |
| Role | Yes | Employee hoặc IT Support. |
| Account Status | Yes | Active hoặc Inactive. |

### 7.2 Rules

| ID | Business Rule |
| --- | --- |
| BR-01 | Đăng nhập yêu cầu username và password; tên người gửi Guest không dùng để xác thực. |
| BR-02 | Chỉ tài khoản Active, có thông tin đăng nhập hợp lệ mới được cấp phiên. |
| BR-03 | Vai trò do hệ thống xác định từ tài khoản; người dùng không tự chọn quyền IT Support khi đăng nhập. |
| BR-04 | Mật khẩu được lưu dưới dạng băm có salt; không hiển thị hoặc ghi log mật khẩu. |
| BR-05 | Hệ thống sử dụng phiên xác thực có thời hạn, kiểm tra hiệu lực phiên và quyền trước mỗi thao tác được bảo vệ. |
| BR-06 | Logout hoặc hết hạn làm phiên mất hiệu lực. Việc quay lại trang trước hoặc sử dụng phiên cũ không được cấp quyền truy cập dữ liệu được bảo vệ. |
| BR-07 | Thông báo đăng nhập sai dùng nội dung chung và không tiết lộ tài khoản có tồn tại hay không. Hệ thống giới hạn các lần thử liên tiếp; ngưỡng và thời gian giới hạn sẽ được xác định trong giai đoạn Design. |
| BR-08 | Guest có thể truy cập trang hỗ trợ, đọc Knowledge Base, gửi ticket và tra cứu bằng mã hợp lệ ngay cả khi không thể đăng nhập. |
| BR-09 | Mã ticket Guest chỉ cấp quyền trên ticket Guest tương ứng; không tạo phiên Employee hay IT Support. |
| BR-10 | Ticket của Employee được bảo vệ theo tài khoản; biết mã ticket không thay thế quyền truy cập. |
| BR-11 | IT Support bị giới hạn theo quyền ở ma trận truy cập; người gửi chỉ được xác nhận kết quả ticket mà họ có quyền truy cập. |

## 8. Acceptance Criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | Employee có tài khoản Active | Đăng nhập bằng thông tin đúng | Hiển thị Employee Portal và cho phép truy cập chức năng Employee. |
| AC-02 | IT Support có tài khoản Active | Đăng nhập bằng thông tin đúng | Hiển thị IT Support Workspace với các chức năng quản lý được cấp quyền. |
| AC-03 | Người dùng chưa đăng nhập | Gửi form thiếu trường bắt buộc | Hiển thị lỗi trường tương ứng, không tạo phiên. |
| AC-04 | Người dùng chưa đăng nhập | Nhập thông tin sai hoặc dùng tài khoản Inactive | Hiển thị thông báo lỗi chung, không tạo phiên. |
| AC-05 | Người dùng vượt giới hạn thử đăng nhập | Tiếp tục thử | Hiển thị thông báo tạm thời giới hạn đăng nhập; Guest portal vẫn truy cập được. |
| AC-06 | Guest chưa đăng nhập | Chọn Quick Support Request hoặc Track Request | Mở đúng chức năng F-10 hoặc F-11 mà không yêu cầu login. |
| AC-07 | Employee đã đăng nhập | Truy cập chức năng quản lý thiết bị của IT | Từ chối thao tác và không cung cấp dữ liệu quản lý. |
| AC-08 | Employee đã đăng nhập | Truy cập ticket của tài khoản khác | Từ chối truy cập, không cung cấp nội dung ticket. |
| AC-09 | Guest biết mã ticket của Employee | Tra cứu bằng mã | Không cấp quyền truy cập ticket Employee. |
| AC-10 | Employee hoặc IT Support đã đăng nhập | Chọn Logout rồi truy cập lại trang được bảo vệ | Trở về Guest portal; truy cập chức năng được bảo vệ yêu cầu đăng nhập lại. |
| AC-11 | Phiên đăng nhập hết hạn | Người dùng thực hiện thao tác được bảo vệ | Từ chối thao tác và yêu cầu đăng nhập lại. |
| AC-12 | Guest có mã ticket hợp lệ | Tra cứu ticket Guest tương ứng | Hiển thị thông tin dành cho người gửi mà không tạo phiên tài khoản. |

## 9. Dependencies

- F-02, F-03, F-04, F-07 và F-09 sử dụng phân quyền theo tài khoản.
- F-05 và F-08 sử dụng quyền theo tài khoản hoặc mã ticket Guest, tùy người gửi.
- F-06 cho phép Guest và Employee đọc bài hướng dẫn; quyền quản lý thuộc IT Support.
- F-10 và F-11 sử dụng luồng Guest của trang hỗ trợ; chi tiết nghiệp vụ được mô tả trong tài liệu phân tích riêng của hai tính năng.
