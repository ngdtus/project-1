# F-01 – Login & Logout Design

| Attribute | Value |
| --- | --- |
| Feature ID | F-01 |
| Priority / Scope | Must / Supporting |
| Design Status | Draft – Ready for review |
| Analysis | [F-01_Login_Logout.md](../../01.Analysis/F-01_Login_Logout.md) |
| Objective | [Objective.md](../../00.Planning/Objective.md) |

## 1. Design Overview

Thiết kế cơ chế đăng nhập, đăng xuất và phân quyền cho Employee, IT Support, đồng thời duy trì trang hỗ trợ công khai cho Guest. Phương án MVP là ứng dụng web cùng origin, API REST/JSON và phiên đăng nhập được quản lý tại backend. Bộ công nghệ đề xuất được mô tả tại [01.Technical_Stack.md](../01.Technical_Stack.md).

### Design Decisions

| ID | Decision |
| --- | --- |
| DD-01 | Sử dụng username/password và cookie chứa định danh phiên ngẫu nhiên; lưu dữ liệu phiên ở backend. |
| DD-02 | Hệ thống xác định vai trò từ tài khoản Active; Guest là trạng thái chưa đăng nhập, không được cấp vai trò tài khoản. |
| DD-03 | Phiên hết hạn tuyệt đối sau 8 giờ kể từ đăng nhập, không tự gia hạn trong MVP. |
| DD-04 | Giới hạn thử đăng nhập: đề xuất 5 lần thất bại trong 15 phút theo username đã chuẩn hóa và IP; khóa tạm thời cặp này trong 15 phút sau khi chạm ngưỡng. Áp dụng thêm giới hạn 30 lần thử/phút theo IP cho endpoint đăng nhập. |
| DD-05 | Trang công khai, form gửi và tra cứu Guest vẫn truy cập được khi đăng nhập thất bại hoặc bị giới hạn. |

Thời hạn và ngưỡng là giá trị ban đầu để review, điều chỉnh sau khi có yêu cầu vận hành. Phạm vi MVP giữ hai vai trò Employee và IT Support.

## 2. Wireframes

Các màn hình dạng low-fidelity tập trung vào bố cục, trường dữ liệu và điều hướng. Nội dung chữ sử dụng tiếng Anh đồng nhất với tên tính năng hiện tại.

### UI-01 – Public Support Portal (/)

```text
+------------------------------------------------------------------+
| Back Office IT Support                                  [Login] |
+------------------------------------------------------------------+
| How can we help you?                                             |
|                                                                  |
| +------------------+ +------------------+ +--------------------+ |
| | Quick Support    | | Track Request    | | Knowledge Base     | |
| | Report an issue  | | Use ticket code  | | Find device guides | |
| | [Submit request] | | [Track request]  | | [Browse guides]    | |
| +------------------+ +------------------+ +--------------------+ |
+------------------------------------------------------------------+
```

| Element | Action |
| --- | --- |
| Login | Mở UI-02. |
| Submit request | Mở `/guest/requests/new` (F-10). |
| Track request | Mở `/track` (F-11). |
| Browse guides | Mở `/knowledge` (F-06). |

### UI-02 – Login Form (/login)

```text
+------------------------------------------------------------------+
| Back Office IT Support                           [Back to Home] |
+------------------------------------------------------------------+
|                    Sign in                                       |
|                                                                  |
|                    Username                                      |
|                    [________________________]                    |
|                    Password                                      |
|                    [________________________] [Show]             |
|                                                                  |
|                    [        Sign in         ]                    |
|                                                                  |
|                    Need IT help?                                 |
|                    [Quick support request]                      |
|                    [Track request by code]                       |
+------------------------------------------------------------------+
```

| Field / Element | Behavior |
| --- | --- |
| Username | Bắt buộc, văn bản, autocomplete username. |
| Password | Bắt buộc, mặc định ẩn, autocomplete current-password. Show/Hide chỉ thay đổi cách hiển thị. |
| Sign in | Gửi API login; khóa nút khi request đang xử lý, hiển thị kết quả hoặc lỗi. |
| Back to Home | Trở về `/`. |
| Quick support / Track request | Truy cập chức năng Guest mà không phải xác thực. |

Trạng thái giao diện đăng nhập:

| State | Message / Behavior |
| --- | --- |
| Empty fields | `Enter your username.` hoặc `Enter your password.` tại trường thiếu. |
| Invalid credentials / inactive account | `Unable to sign in. Check your credentials and try again.` |
| Rate limited | `Too many sign-in attempts. Try again later.` Hiển thị Retry-After nếu có. |
| Network / service unavailable | `Sign-in is temporarily unavailable. Please try again.` |
| Successful | Điều hướng theo vai trò từ backend, không cho chọn vai trò tại form. |

### UI-03 – Employee Portal (/employee)

```text
+------------------------------------------------------------------+
| Back Office IT Support                 [Employee name] [Logout] |
+------------------------------------------------------------------+
| Employee Portal                                                  |
|                                                                  |
| [Submit Request]  [My Requests]  [Knowledge Base]                 |
|                                                                  |
|       Follow your submitted IT support requests                  |
+------------------------------------------------------------------+
```

### UI-04 – IT Support Workspace (/it)

```text
+------------------------------------------------------------------+
| Back Office IT Support                      [IT name] [Logout]   |
+----------------------+-------------------------------------------+
| Support Requests     | IT Support Workspace                      |
| Equipment List       |                                           |
| Knowledge Base       | Select a function from the navigation.    |
| Dashboard*           |                                           |
+----------------------+-------------------------------------------+
```

Dashboard chỉ xuất hiện khi F-09 được triển khai. Cả Employee Portal và IT Workspace đều có nút Logout gọi API logout. Khi đăng xuất thành công, frontend xóa dữ liệu xác thực trong bộ nhớ và quay về `/`.

### UI-05 – Session Expired / Access Denied

```text
+------------------------------------------------------------------+
| Back Office IT Support                                           |
+------------------------------------------------------------------+
| Session expired                          Access denied           |
| Please sign in again.                    You cannot access       |
|                                         this function.           |
| [Sign in] [Back to Home]                [Back to Portal]         |
+------------------------------------------------------------------+
```

Hai trạng thái được hiển thị theo tình huống: 401 khi phiên không hợp lệ; 403 khi người dùng có phiên nhưng không đủ quyền chức năng. Với truy cập dữ liệu ticket ngoài quyền, tính năng tương ứng có thể dùng phản hồi 404 chung để tránh tiết lộ sự tồn tại của ticket.

## 3. Navigation and Access Design

```mermaid
flowchart TD
    HOME[Public portal /] --> LOGIN[Login /login]
    HOME --> GUEST[Quick support /guest/requests/new]
    HOME --> TRACK[Track /track]
    HOME --> KB[Knowledge Base /knowledge]
    LOGIN --> ROLE{Role returned by server}
    ROLE -->|EMPLOYEE| EMP[Employee Portal /employee]
    ROLE -->|IT_SUPPORT| IT[IT Workspace /it]
    EMP --> ER[Submit Request /employee/requests/new]
    EMP --> MY[My Requests /employee/requests]
    EMP --> KB
    IT --> TQ[Manage Tickets /it/requests]
    IT --> EQ[Equipment /it/equipment]
    IT --> KBA[Manage Knowledge /it/knowledge]
    IT --> DB[Dashboard /it/dashboard]
    EMP -->|Logout or expired| HOME
    IT -->|Logout or expired| HOME
```

| Route | Guest | Employee | IT Support |
| --- | --- | --- | --- |
| `/`, `/knowledge` | Allow | Allow | Allow |
| `/login`, `/guest/requests/new`, `/track` | Allow | Redirect to Employee portal | Redirect to IT workspace |
| `/employee/**` | 401 / Login | Allow own resources | 403 |
| `/it/**` | 401 / Login | 403 | Allow authorized capabilities |

Frontend route guard chỉ quyết định hiển thị và điều hướng; backend kiểm tra phiên, role và quyền đối tượng cho từng API. Quyền Guest từ mã ticket sẽ được thiết kế riêng tại F-11, không đưa vào RBAC dành cho tài khoản.

## 4. Data Design – ERD

```mermaid
erDiagram
    USER ||--o{ AUTH_SESSION : has

    USER {
        uuid user_id PK
        string username UK
        string full_name
        string password_hash
        string role
        string account_status
        datetime created_at
        datetime updated_at
    }

    AUTH_SESSION {
        uuid session_id PK
        uuid user_id FK
        string token_hash UK
        datetime created_at
        datetime expires_at
        datetime revoked_at
    }

    LOGIN_LIMIT {
        string scope_key PK
        string scope_type
        int attempt_count
        datetime window_started_at
        datetime blocked_until
        datetime updated_at
    }
```

LOGIN_LIMIT là bảng/cấu trúc lưu đếm theo khóa giới hạn, độc lập USER vì cần giới hạn cả username chưa tồn tại. Có hai scope gồm cặp username/IP và IP. `scope_key` là giá trị định danh tạo từ phạm vi, username chuẩn hóa (nếu có) và IP theo cấu hình proxy tin cậy; có thể lưu dưới dạng HMAC để tránh đưa username/IP thô vào bảng. Không lưu mật khẩu hoặc token phiên thô.

### 4.1 USER

| Field | Type | Constraints / Meaning |
| --- | --- | --- |
| user_id | UUID | PK, hệ thống sinh. |
| username | VARCHAR(100) | NOT NULL, UNIQUE; chuẩn hóa bằng trim và chữ thường tại lúc tạo tài khoản và login. |
| full_name | VARCHAR(150) | NOT NULL, tên hiển thị. |
| password_hash | TEXT | NOT NULL, hash mật khẩu có salt. Đề xuất dùng Argon2id qua thư viện xác thực đã được kiểm chứng; cấu hình theo môi trường thực tế. |
| role | ENUM | EMPLOYEE / IT_SUPPORT. |
| account_status | ENUM | ACTIVE / INACTIVE. |
| created_at, updated_at | DATETIME | UTC do hệ thống gán. |

MVP khởi tạo tài khoản bằng seed nội bộ. Mật khẩu seed lấy từ cấu hình môi trường và được hash trước khi lưu; dữ liệu minh họa không chứa mật khẩu thật.

### 4.2 AUTH_SESSION

| Field | Type | Constraints / Meaning |
| --- | --- | --- |
| session_id | UUID | PK, mã nội bộ. |
| user_id | UUID | FK → USER.user_id, NOT NULL, indexed. |
| token_hash | CHAR(64) | UNIQUE, SHA-256 digest của token ngẫu nhiên riêng được hệ thống sinh. |
| created_at | DATETIME | UTC. |
| expires_at | DATETIME | created_at + 8 giờ; kiểm tra ở mọi API bảo vệ. |
| revoked_at | DATETIME NULL | NULL khi chưa thu hồi; gán thời điểm khi logout hoặc thu hồi. |

Cookie lưu token ngẫu nhiên tối thiểu 256 bit tạo từ nguồn sinh số ngẫu nhiên phù hợp; database chỉ lưu digest để tra cứu. Khi kiểm tra phiên, hệ thống đọc trạng thái và vai trò hiện tại từ USER, kiểm tra thời hạn và revoked_at. Mỗi lần login thành công tạo token phiên mới; nếu một phiên tài khoản cũ được cung cấp cho endpoint login, phiên cũ bị thu hồi trong cùng thao tác tạo phiên mới.

### 4.3 LOGIN_LIMIT

| Field | Type | Constraints / Meaning |
| --- | --- | --- |
| scope_key | VARCHAR(128) | PK, định danh khóa theo scope. |
| scope_type | ENUM | USERNAME_IP / IP. |
| attempt_count | INTEGER | Số lần thất bại theo username/IP hoặc tổng lần thử theo IP. |
| window_started_at | DATETIME | Thời điểm bắt đầu cửa sổ. |
| blocked_until | DATETIME NULL | Thời gian giới hạn tạm thời nếu áp dụng. |
| updated_at | DATETIME | UTC. |

Kiểm tra và cập nhật giới hạn phải nguyên tử đối với cùng khóa để tránh bỏ lọt yêu cầu đồng thời. Cửa sổ theo IP dài một phút, theo username/IP dài 15 phút. Đăng nhập thành công xóa bộ đếm thất bại của cặp tương ứng; không xóa giới hạn tổng theo IP. Dữ liệu hết hạn có thể được dọn định kỳ.

## 5. API Contract

Base path: `/api/v1/auth`. Request/response dùng JSON UTF-8, trừ logout 204 không có body. Tất cả endpoint xác thực và nội dung cá nhân trả `Cache-Control: no-store`.

| Method | Endpoint | Authentication | Result |
| --- | --- | --- | --- |
| POST | `/api/v1/auth/login` | Public | Xác thực, cấp cookie phiên mới và trả thông tin người dùng. |
| GET | `/api/v1/auth/session` | Optional cookie | Trả ngữ cảnh Guest hoặc tài khoản hiện tại. |
| POST | `/api/v1/auth/logout` | Optional cookie | Thu hồi phiên hiện tại nếu có, xóa cookie và trả 204. |

### 5.1 POST /api/v1/auth/login

**Request**

```json
{
  "username": "employee.demo",
  "password": "<entered-password>"
}
```

Username: 1–100 ký tự sau chuẩn hóa, password: không rỗng, tối đa 256 byte UTF-8. Không trim hoặc thay đổi password. Client và server đều kiểm tra dữ liệu; server là nơi quyết định hợp lệ.

**Success – 200 OK**

```json
{
  "user": {
    "id": "75d6ae77-63d6-48ea-9023-6c68c8a06ef2",
    "fullName": "Demo Employee",
    "role": "EMPLOYEE"
  },
  "redirectTo": "/employee",
  "expiresAt": "2026-12-18T16:00:00Z"
}
```

Với IT Support, `role` là `IT_SUPPORT` và `redirectTo` là `/it`. Mã phiên không xuất hiện trong JSON.

Ví dụ response header (giá trị token minh họa):

```http
Set-Cookie: __Host-bo_session=<random-session-token>; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=28800
Cache-Control: no-store
```

| HTTP Status | Error Code | Meaning |
| --- | --- | --- |
| 400 | VALIDATION_ERROR | Trường thiếu hoặc sai định dạng. |
| 401 | INVALID_CREDENTIALS | Sai thông tin, tài khoản không hoạt động hoặc role không hợp lệ; cùng thông báo chung. |
| 403 | INVALID_ORIGIN | Request thay đổi trạng thái không từ origin cho phép. |
| 429 | TOO_MANY_ATTEMPTS | Vượt giới hạn; cung cấp header Retry-After theo thời gian còn lại. |
| 503 | SERVICE_UNAVAILABLE | Backend không thể xác thực/lưu phiên; không cấp phiên mới. |

Ví dụ lỗi 400:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Check the highlighted fields.",
    "fields": {
      "username": "Enter your username."
    }
  }
}
```

Ví dụ lỗi 401:

```json
{
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Unable to sign in. Check your credentials and try again."
  }
}
```

### 5.2 GET /api/v1/auth/session

Frontend gọi khi mở ứng dụng hoặc cần kiểm tra lại ngữ cảnh. Không có request body.

**200 OK – Guest/no valid session**

```json
{
  "authenticated": false,
  "user": null
}
```

**200 OK – Valid Employee session**

```json
{
  "authenticated": true,
  "user": {
    "id": "75d6ae77-63d6-48ea-9023-6c68c8a06ef2",
    "fullName": "Demo Employee",
    "role": "EMPLOYEE"
  },
  "expiresAt": "2026-12-18T16:00:00Z"
}
```

Cookie không hợp lệ, hết hạn hoặc thuộc tài khoản Inactive được xóa trong response. Nếu truy vấn thất bại, trả 503 để frontend hiển thị lỗi, không giả định rằng kiểm tra quyền đã thành công.

### 5.3 POST /api/v1/auth/logout

Request không có body; browser tự gửi cookie hiện tại. Backend kiểm tra origin, tra cứu token digest và thu hồi phiên nếu còn tồn tại. Trả `204 No Content` cùng cookie hết hạn kể cả khi phiên đã hết hạn hoặc bị thu hồi trước đó.

```http
HTTP/1.1 204 No Content
Set-Cookie: __Host-bo_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0
Cache-Control: no-store
```

Nếu origin không hợp lệ, trả 403. Nếu backend chưa thể xác nhận thu hồi phiên do lỗi dịch vụ, trả 503; frontend hiển thị lỗi và cho phép thử lại, không báo đăng xuất thành công trước khi nhận 204.

### 5.4 Protected API Response

Các API thuộc F-02, F-03, F-04, F-07 và F-09 sử dụng chung bộ kiểm tra phiên/role. Không có phiên hợp lệ trả 401 `SESSION_REQUIRED`; có phiên nhưng thiếu quyền chức năng trả 403 `FORBIDDEN`. Quyền đối tượng như ticket Employee được kiểm tra theo Account ID ở backend của tính năng tương ứng.

## 6. Interaction Design – Sequence Diagrams

### 6.1 Login

```mermaid
sequenceDiagram
    actor User
    participant UI as Login UI
    participant API as Auth API
    participant Limit as Login Limiter
    participant DB as User and Session Store
    User->>UI: Enter username and password
    UI->>API: POST /api/v1/auth/login
    API->>API: Check origin and validate request
    API->>Limit: Check and record attempt limits
    alt Rate limited
        Limit-->>API: Retry-After
        API-->>UI: 429 TOO_MANY_ATTEMPTS
    else Attempt allowed
        API->>DB: Find normalized username
        DB-->>API: Account or no match
        API->>API: Verify password and active valid role
        alt Invalid credentials
            API->>Limit: Record failed attempt
            API-->>UI: 401 INVALID_CREDENTIALS
        else Valid account
            API->>DB: Create token digest session and revoke prior session if present
            DB-->>API: Committed session or failure
            alt Committed
                API->>Limit: Reset account/IP failure counter
                API-->>UI: 200, user role, expiry and session cookie
                UI-->>User: Open role-specific portal
            else Save failed
                API-->>UI: 503 SERVICE_UNAVAILABLE
            end
        end
    end
```

Với username không tồn tại, thiết kế backend vẫn thực hiện kiểm tra hash giả tương đương để giảm khác biệt thời gian xác thực. Việc cấp phiên chỉ xảy ra sau khi lưu thành công.

### 6.2 Protected Request and Authorization

```mermaid
sequenceDiagram
    actor User
    participant UI as Web Client
    participant API as Protected API
    participant AUTH as Auth Middleware
    participant DB as Session and User Store
    User->>UI: Open protected feature
    UI->>API: Request with session cookie
    API->>AUTH: Validate session and required role
    AUTH->>DB: Lookup token digest and current account
    DB-->>AUTH: Session and account state
    alt Missing, expired, revoked or inactive
        AUTH-->>API: Not authenticated
        API-->>UI: 401 SESSION_REQUIRED
        UI-->>User: Sign-in prompt
    else Insufficient role
        AUTH-->>API: Forbidden
        API-->>UI: 403 FORBIDDEN
    else Role allowed
        AUTH-->>API: Verified user identity
        API->>API: Check resource-level permission
        alt Resource permitted
            API-->>UI: Authorized data or result
        else Resource denied
            API-->>UI: Generic resource unavailable
        end
    end
```

### 6.3 Logout

```mermaid
sequenceDiagram
    actor User
    participant UI as Authenticated UI
    participant API as Auth API
    participant DB as Session Store
    User->>UI: Select Logout
    UI->>API: POST /api/v1/auth/logout
    API->>API: Check request origin
    API->>DB: Revoke current token digest if present
    alt Revoked or already invalid
        DB-->>API: Success
        API-->>UI: 204 and expired cookie
        UI->>UI: Clear cached authenticated state
        UI-->>User: Return to public portal
    else Service failure
        DB-->>API: Failure
        API-->>UI: 503 SERVICE_UNAVAILABLE
        UI-->>User: Show retry option
    end
```

## 7. Security and Implementation Notes

- Deploy qua HTTPS; cookie phiên `__Host-bo_session` sử dụng Secure, HttpOnly, SameSite=Lax, Path=/ và không đặt Domain. Môi trường phát triển dùng HTTPS local hoặc cấu hình dev riêng được giới hạn.
- Backend yêu cầu Origin khớp chính xác origin ứng dụng đã cấu hình với các request thay đổi trạng thái (login, logout và các POST/PUT/PATCH/DELETE khác dùng cookie). API login nhận JSON và kiểm tra Content-Type; không bật CORS cho origin không được phép. Kiểm tra tương đương cần được áp dụng cho các API dùng ngữ cảnh Guest.
- Không lưu token phiên trong localStorage; không lưu mật khẩu, token, mã ticket Guest trong log. Log lỗi xác thực chỉ ghi thông tin kỹ thuật cần thiết, giới hạn quyền truy cập và thời hạn lưu.
- Kiểm tra role và trạng thái tài khoản hiện tại ở backend, không tin role do frontend gửi. Tránh trả password_hash, token_hash, cấu hình nội bộ trong API.
- Trạng thái phiên đã thu hồi/hết hạn không cấp quyền lại; giao diện xử lý sự kiện 401, xóa dữ liệu cá nhân đã cache và điều hướng login hoặc portal. Dữ liệu được bảo vệ không lưu cache ở trình duyệt.
- Guest truy cập Knowledge Base, Quick Support và Track Request bằng cơ chế riêng. F-11 xác thực mã trên đúng Guest ticket, F-05/F-08 kiểm tra lại quyền trước khi thay đổi dữ liệu.

## 8. Traceability to Acceptance Criteria

| Acceptance Criterion | Design Coverage |
| --- | --- |
| AC-01, AC-02 | UI-02/03/04, API login, role-based navigation |
| AC-03, AC-04 | Input validation, 400/401 response và login sequence |
| AC-05 | LOGIN_LIMIT, 429 và portal Guest |
| AC-06 | UI-01/02 và route công khai F-10/F-11 |
| AC-07, AC-08 | Route matrix, backend role/resource check và protected sequence |
| AC-09, AC-12 | Tách quyền tài khoản và quyền mã Guest; chi tiết tại F-11 Design |
| AC-10 | API logout, session revoke và logout sequence |
| AC-11 | expires_at, GET session và phản hồi 401 của protected API |

## 9. Design Review Checklist

- [ ] Duyệt wireframe và bố cục Guest, Employee, IT Support.
- [ ] Duyệt auth cookie, cấu trúc dữ liệu và hợp đồng API.
- [ ] Xác nhận thời hạn phiên, ngưỡng giới hạn đăng nhập và thông số hash theo môi trường.
- [ ] Xác nhận quy ước API lỗi, route và cách tạo tài khoản MVP.
- [ ] Đồng bộ thiết kế kiểm tra quyền Guest của F-10/F-11 trước khi triển khai các feature liên quan.
