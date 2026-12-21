# F-07 – Equipment Management

## 1. Feature Overview

| Attribute | Value |
| --- | --- |
| Feature ID | F-07 |
| Feature Name | Equipment Management |
| Priority | Must |
| Scope | Core |
| Sources | [Project Objective](../00.Planning/Objective.md), [Device Catalog](../00.Planning/input/Device.md), [Office Layout](../00.Planning/input/LayoutBO.png), [F-04](F-04_Manage_Support_Requests.md) |

### Business Objective

Cung cấp danh sách tập trung thiết bị Back Office, cho biết từng thiết bị đang ở đâu, ai sử dụng (nếu có), tình trạng hoạt động và có cần bảo trì hay không. Giúp IT tra cứu lịch sử ticket liên quan, xác định nhu cầu kiểm tra/bảo trì và hỗ trợ nhân viên chọn đúng thiết bị khi báo sự cố.

## 2. Actors

| Actor | Responsibility |
| --- | --- |
| IT Support | Quản lý hồ sơ, vị trí, tình trạng, nhu cầu bảo trì, kết quả kiểm tra và lịch sử hỗ trợ liên quan. |
| Employee / Guest | Xem mã, tên, vị trí thiết bị trong bộ chọn khi tạo ticket. |
| System | Kiểm tra quyền, mã duy nhất, danh mục tham chiếu; lưu hồ sơ và truy vấn ticket liên kết. |

## 3. Scope

**In scope**

- Xem danh sách, tìm và lọc theo mã, tên, loại/nhóm, vị trí, Condition hoặc Maintenance Need.
- Tạo và cập nhật hồ sơ thiết bị bằng danh mục loại thiết bị, mã vị trí từ Device.md.
- Theo dõi người sử dụng nếu có, thiết bị dùng chung có thể để trống.
- Ghi nhận kết quả kiểm tra, đánh dấu Needs Maintenance, lý do, kết quả và ngày bảo trì gần nhất.
- Tra cứu lịch sử ticket Employee/Guest liên kết với từng thiết bị; cung cấp bộ chọn thiết bị giới hạn cho F-02/F-10 và danh sách liên kết cho F-04.

**Out of scope**

- Mua sắm, kiểm kê kho, khấu hao, thanh lý và xóa hồ sơ thiết bị có lịch sử hỗ trợ.
- Lập lịch bảo trì tự động, công việc bảo trì nhiều bước, hợp đồng, bảo hành, chi phí và nhà cung cấp.
- Giám sát phần cứng tự động, tích hợp điều khiển từ xa hoặc tự suy luận Condition từ ticket.
- Quản lý phân cấp địa điểm/loại thiết bị chuyên sâu; dữ liệu tham chiếu MVP được chuẩn bị trước.

## 4. Access, Initial Data and Status Rules

### 4.1 Access Permission

| Actor | Equipment Selector | Full Equipment Record / Linked Tickets | Create / Update |
| --- | --- | --- | --- |
| Guest | Code, name, location in F-10 | No | No |
| Employee | Code, name, location in F-02 | No | No |
| IT Support | Yes | Yes | Yes |

### 4.2 Initial Equipment Records

Danh mục mẫu dựa trên [LayoutBO.png](../00.Planning/input/LayoutBO.png), chi tiết tại [Device.md](../00.Planning/input/Device.md).

| Equipment | Type ID | Location |
| --- | --- | --- |
| EQ-001 Mac mini - Table 2 | D-02 | BO-WS-02 |
| EQ-002 Desktop - Table 2 (Upper left) | D-30 | BO-WS-02 |
| EQ-003 iPad - Table 1 | D-21 | BO-WS-01 |
| EQ-004 Laptop - Table 2 (Middle right) | D-01 | BO-WS-02 |
| EQ-005 Laptop - Table 1 (Upper left) | D-01 | BO-WS-01 |
| EQ-006 TV Display - Meeting Room | D-17 | BO-MR-01 |
| EQ-007 Screen Sharing Device - Meeting Room | D-28 | BO-MR-01 |
| EQ-008 Laptop - Table 1 (Lower right) | D-01 | BO-WS-01 |
| EQ-009 Printer - Shared Workspace | D-11 | BO-WS-00 |
| EQ-010 Scanner - Table 2 | D-13 | BO-WS-02 |
| EQ-011 Desktop - Table 1 (Upper right) | D-30 | BO-WS-01 |
| EQ-012 Desktop - Table 1 (Middle left) | D-30 | BO-WS-01 |
| EQ-013 Desktop - Table 1 (Lower left) | D-30 | BO-WS-01 |
| EQ-014 Desktop - Table 2 (Upper right) | D-30 | BO-WS-02 |
| EQ-015 Desktop - Table 2 (Middle left) | D-30 | BO-WS-02 |
| EQ-016 Desktop - Table 2 (Lower left) | D-30 | BO-WS-02 |
| EQ-017 Desktop - Table 2 (Lower right) | D-30 | BO-WS-02 |

Table 1 (BO-WS-01) có 6 thiết bị; Table 2 (BO-WS-02) có 8 thiết bị; BO-WS-00 có Printer dùng chung và BO-MR-01 có 2 thiết bị trình chiếu. Storage (BO-ST-01), Corridor (BO-CR-01) và Stairs Down (BO-CR-02) chưa thể hiện thiết bị IT. Danh mục có 30 loại tham chiếu, 17 hồ sơ mẫu và 7 mã vị trí thuộc 4 khu vực. Các Desktop được đếm theo biểu tượng trên sơ đồ; cần xác minh Desktop cạnh Mac mini ở Table 2 và model thực tế. Khởi tạo Condition và Maintenance Need = Unknown, người sử dụng để trống cho đến khi xác nhận.

### 4.3 Device Condition and Maintenance Need

| Condition | Meaning |
| --- | --- |
| Unknown | Chưa kiểm tra hoặc chưa có thông tin. |
| Operational | Thiết bị hoạt động bình thường sau khi kiểm tra. |
| Issue Reported | Ghi nhận vấn đề về thiết bị cần kiểm tra. |
| Under Repair | Thiết bị đang được sửa chữa/bảo trì. |
| Unavailable | Thiết bị hiện không thể sử dụng. |

| Maintenance Need | Meaning |
| --- | --- |
| Unknown | Chưa đánh giá nhu cầu bảo trì. |
| Not Required | Đã đánh giá và chưa cần bảo trì. |
| Needs Maintenance | Cần kiểm tra hoặc bảo trì, phải ghi lý do. |

Condition và Maintenance Need là hai trường độc lập do IT xác định. Thiết bị hoạt động được vẫn có thể cần bảo trì; ticket khai báo lỗi hoặc Closed không tự thay đổi hai trường này.

## 5. Activity Diagram

### 5.1 View and Filter Equipment List

```mermaid
flowchart TD
    START((Start)) --> A[IT opens Equipment List]
    A --> B{Valid IT Support session?}
    B -->|No| C[Require login or deny access]
    C --> END1((End))
    B -->|Yes| D[Load equipment and reference data]
    D --> E{Load successful?}
    E -->|No| F[Show error and retry option]
    F -->|Retry| B
    F -->|Leave| END1
    E -->|Yes| G[Display list or empty state]
    G --> H{IT action?}
    H -->|Search or filter| I[Apply name, code, type, location, condition or maintenance filter]
    I --> J[Display matching equipment or no matches]
    J --> H
    H -->|Create| K[Open new equipment form]
    H -->|Open detail| L[Load equipment and linked ticket history]
    K --> END2((End))
    L --> END2
    H -->|Leave| END1
```

### 5.2 Create or Update Equipment Record

```mermaid
flowchart TD
    START((Start)) --> A[IT opens create or edit equipment form]
    A --> B{Valid IT Support access?}
    B -->|No| C[Reject access]
    C --> END1((End))
    B -->|Yes| D{New equipment?}
    D -->|Yes| E[Enter code and initialize unknown status]
    D -->|No| F[Load existing equipment and revision]
    E --> G[Enter name, type, location and optional assigned user]
    F --> G
    G --> H{Save or cancel?}
    H -->|Cancel| END1
    H -->|Save| I[Validate role, code, references and revision]
    I --> J{Data valid?}
    J -->|No| K[Display field errors or reload conflict]
    K --> G
    J -->|Yes| L[Save equipment record and update metadata]
    L --> M{Save successful?}
    M -->|No| N[Display error and retry option]
    N --> G
    M -->|Yes| O[Display saved equipment detail]
    O --> END2((End))
```

### 5.3 Assess and Record Maintenance

```mermaid
flowchart TD
    START((Start)) --> A[IT opens equipment record]
    A --> B{Valid IT Support access?}
    B -->|No| C[Reject update]
    C --> END1((End))
    B -->|Yes| D[Review equipment condition and linked tickets]
    D --> E[Inspect device and assess current condition]
    E --> F{Maintenance assessment?}
    F -->|Not assessed| G[Set Maintenance Need Unknown]
    F -->|Not required| H[Set Not Required]
    F -->|Required| I[Set Needs Maintenance and enter reason]
    G --> J{Maintenance performed?}
    H --> J
    I --> J
    J -->|Yes| K[Record actual date and result, reassess condition and need]
    J -->|No| L[Retain last maintenance date and existing result context]
    K --> M[Validate fields and record revision]
    L --> M
    M --> N{Valid and saved?}
    N -->|No| O[Display error or conflict and reload]
    O --> D
    N -->|Yes| P[Display updated condition and maintenance need]
    P --> END2((End))
```

### 5.4 Equipment Selector and Linked Ticket History

```mermaid
flowchart TD
    START((Start)) --> A{Access context?}
    A -->|F-02 or F-10 request form| B[Display restricted equipment code, name and location]
    B --> C[Select valid reference or leave empty]
    C --> D[Return selection to request form]
    D --> END1((End))
    A -->|IT record detail| E{Valid IT Support session?}
    E -->|No| F[Deny internal history access]
    F --> END1
    E -->|Yes| G[Load tickets linked by equipment identifier]
    G --> H[Display linked tickets or empty state]
    H --> I{Open ticket?}
    I -->|Yes| J[Open F-04 with role check]
    I -->|No| END1
    J --> END2((End))
```

## 6. Use Case Specification

### UC-01 – View Equipment

| Item | Specification |
| --- | --- |
| Primary Actor | IT Support |
| Precondition | Phiên IT hợp lệ. |
| Success Postcondition | Xem danh sách/chi tiết và lịch sử ticket liên quan theo quyền. |

1. IT mở Equipment List; hệ thống tải danh sách và dữ liệu tham chiếu.
2. IT tìm kiếm hoặc lọc theo loại, vị trí, tình trạng và nhu cầu bảo trì.
3. IT chọn hồ sơ; hệ thống hiển thị thông tin và ticket đang liên kết theo định danh thiết bị.

### UC-02 – Create or Edit Equipment Record

| Item | Specification |
| --- | --- |
| Primary Actor | IT Support |
| Precondition | Phiên IT hợp lệ; loại thiết bị/vị trí đã có trong danh mục tham chiếu. |
| Success Postcondition | Hồ sơ hợp lệ được lưu, giữ các liên kết ticket hiện tại khi chỉnh sửa. |

1. IT chọn tạo hoặc chỉnh sửa thiết bị.
2. IT nhập mã khi tạo, tên, loại, vị trí và người sử dụng tùy chọn. Mã định danh đã lưu được giữ ổn định.
3. Hệ thống kiểm tra quyền, mã duy nhất, trường bắt buộc, tham chiếu và phiên bản hồ sơ.
4. Hệ thống lưu; hồ sơ mới khởi tạo Unknown cho tình trạng và nhu cầu bảo trì.

### UC-03 – Record Maintenance Assessment

| Item | Specification |
| --- | --- |
| Primary Actor | IT Support |
| Precondition | Có hồ sơ thiết bị và quyền IT. |
| Success Postcondition | Condition, Maintenance Need và thông tin kiểm tra/bảo trì được cập nhật đúng thực tế. |

1. IT mở hồ sơ, xem lịch sử ticket và kiểm tra thiết bị thực tế.
2. IT cập nhật Condition và đánh giá nhu cầu bảo trì. Needs Maintenance yêu cầu lý do.
3. Nếu đã thực hiện bảo trì, nhập ngày thực hiện và kết quả, đánh giá lại Condition và Maintenance Need. Nếu chưa thực hiện, giữ ngày bảo trì gần nhất.
4. Hệ thống kiểm tra dữ liệu, lưu hồ sơ và cho phép lọc theo đánh giá mới.

**Alternative and exception flows**

| ID | Condition | System Response |
| --- | --- | --- |
| AF-01 | Danh sách rỗng hoặc lọc không khớp | Hiển thị trạng thái tương ứng, cho phép tạo mới hoặc đổi lọc. |
| AF-02 | Mã trùng, thiếu trường bắt buộc hoặc loại/vị trí không hợp lệ | Báo lỗi, không tạo hồ sơ sai. |
| AF-03 | Không biết người sử dụng | Cho phép để trống, đặc biệt thiết bị dùng chung. |
| AF-04 | Chọn Needs Maintenance nhưng thiếu lý do | Yêu cầu bổ sung trước khi lưu. |
| AF-05 | Bảo trì chưa hoàn thành hoặc kết quả vẫn cần sửa | Cho phép giữ Needs Maintenance và ghi nhận kết quả thực tế. |
| AF-06 | Nhập ngày bảo trì trong tương lai hoặc không có kết quả khi ghi ngày mới | Từ chối thay đổi không hợp lệ. |
| AF-07 | Hồ sơ không tồn tại hoặc đã được cập nhật | Thông báo lỗi/xung đột, tải lại trước khi sửa. |
| AF-08 | Không đủ quyền | Không cung cấp dữ liệu quản lý hoặc lưu thay đổi. |
| AF-09 | Lỗi lưu | Hiển thị lỗi, giữ bản đã lưu và cho phép thử lại an toàn. |

## 7. Data Requirements and Business Rules

| Field | Required | Description |
| --- | --- | --- |
| Equipment ID / Code | Yes | Định danh ổn định/mã duy nhất, ví dụ EQ-001. |
| Equipment Name | Yes | Tên hiển thị. |
| Device Type | Yes | Mã loại thiết bị; Category được suy ra từ loại. |
| Location | Yes | Mã vị trí trong danh mục. |
| Assigned User | No | Account ID nhân viên được cấp thiết bị nếu xác định được. |
| Condition | Yes | Unknown / Operational / Issue Reported / Under Repair / Unavailable. |
| Maintenance Need | Yes | Unknown / Not Required / Needs Maintenance. |
| Maintenance Note | Conditional | Lý do nếu Needs Maintenance; bổ sung kết quả kiểm tra/bảo trì. Giữ bối cảnh lần bảo trì gần nhất trong ghi chú kết quả. |
| Last Maintenance Date | No | Ngày công việc bảo trì gần nhất đã thực hiện, không phải ngày dự kiến. |
| Updated By / Updated At | Yes | IT cập nhật và thời điểm hệ thống. |
| Revision | Yes | Phiên bản hồ sơ chống ghi đè. |

| ID | Business Rule |
| --- | --- |
| BR-01 | Chỉ IT Support có phiên hợp lệ xem toàn bộ hồ sơ, lịch sử và chỉnh sửa. |
| BR-02 | Bộ chọn Employee/Guest chỉ cung cấp mã, tên và vị trí; không trả người sử dụng, ghi chú bảo trì hoặc lịch sử nội bộ. |
| BR-03 | Equipment Code duy nhất, không rỗng; mã đã lưu được giữ ổn định để truy vết. |
| BR-04 | Name, Device Type và Location bắt buộc; loại/vị trí tồn tại trong danh mục. Assigned User có thể trống hoặc tham chiếu Employee hợp lệ. |
| BR-05 | Hồ sơ mới chưa được kiểm tra mặc định Unknown cho Condition và Maintenance Need. |
| BR-06 | Condition và Maintenance Need được đánh giá riêng bởi IT; ticket không tự thay đổi chúng. |
| BR-07 | Needs Maintenance yêu cầu lý do không rỗng. Khi ghi nhận bảo trì đã thực hiện, cần có ngày thực tế không ở tương lai và kết quả. |
| BR-08 | Chưa thực hiện bảo trì thì không thay đổi Last Maintenance Date; khi bảo trì xong có thể tiếp tục Needs Maintenance nếu kết quả chưa đáp ứng. |
| BR-09 | Lịch sử hỗ trợ được truy vấn từ ticket liên kết theo Equipment ID; không sao chép ticket vào hồ sơ hoặc gán lịch sử giữa các thiết bị khác nhau. |
| BR-10 | Không xóa hồ sơ trong MVP; thiết bị không sử dụng được cập nhật Condition phù hợp. |
| BR-11 | Cập nhật từ phiên bản cũ bị từ chối, ghi nhận người cập nhật và thời điểm. Lỗi lưu không tạo hồ sơ một phần. |
| BR-12 | Bộ lọc Needs Maintenance chỉ lấy giá trị Needs Maintenance; Unknown hiển thị riêng để IT biết hồ sơ chưa đánh giá. |

## 8. Acceptance Criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | IT đăng nhập và có dữ liệu mẫu | Mở Equipment List | Hiển thị hồ sơ với mã, tên, loại, vị trí, Condition, Maintenance Need. |
| AC-02 | Có nhiều khu vực và thiết bị | IT lọc BO-WS-01, BO-WS-02, BO-WS-00 hoặc BO-MR-01 | Lần lượt hiển thị 6 thiết bị Table 1, 8 thiết bị Table 2, Printer dùng chung hoặc 2 thiết bị Meeting Room trong dữ liệu mẫu. |
| AC-03 | IT nhập hồ sơ hợp lệ | Chọn Create | Hồ sơ được tạo với mã duy nhất và hai trạng thái Unknown. |
| AC-04 | Mã thiết bị đã tồn tại | IT tạo mã trùng | Từ chối; không tạo bản ghi trùng. |
| AC-05 | Thiếu vị trí hoặc loại không hợp lệ | IT lưu | Báo lỗi; không lưu hồ sơ sai. |
| AC-06 | Thiết bị dùng chung chưa gán người | IT lưu hồ sơ hợp lệ | Cho phép Assigned User trống. |
| AC-07 | Thiết bị có vấn đề cần bảo trì | IT chọn Needs Maintenance và nhập lý do | Lưu đánh giá, thiết bị xuất hiện trong bộ lọc cần bảo trì. |
| AC-08 | Needs Maintenance thiếu lý do | IT lưu | Báo lỗi; giữ dữ liệu đã lưu trước đó. |
| AC-09 | Đã kiểm tra/bảo trì thiết bị | IT nhập kết quả, ngày thực tế và đánh giá lại | Lưu dữ liệu, bộ lọc phản ánh nhu cầu mới. |
| AC-10 | Chưa thực hiện bảo trì | IT chỉ cập nhật chẩn đoán | Ngày bảo trì gần nhất không thay đổi. |
| AC-11 | Ticket liên kết thiết bị chuyển Closed | IT mở hồ sơ | Condition và Maintenance Need không tự đổi; lịch sử ticket cập nhật. |
| AC-12 | Có nhiều ticket liên kết | IT xem hồ sơ | Hiển thị đúng ticket của thiết bị, có đường dẫn F-04. |
| AC-13 | Employee hoặc Guest mở bộ chọn | Tìm thiết bị | Chỉ thấy mã, tên, vị trí; có thể chọn hoặc bỏ qua. |
| AC-14 | Guest/Employee truy cập hồ sơ quản lý | Yêu cầu xem hoặc sửa | Hệ thống từ chối. |
| AC-15 | Hồ sơ đã được IT khác cập nhật | IT lưu phiên bản cũ | Báo xung đột và không ghi đè. |
| AC-16 | Có thiết bị Unknown và Needs Maintenance | IT lọc Needs Maintenance | Chỉ hiển thị thiết bị Needs Maintenance. |

## 9. Dependencies and MVP Decisions

- F-01 bảo vệ chức năng quản lý; F-02/F-10 sử dụng bộ chọn; F-04 xem và sửa liên kết ticket; F-05 không thay đổi hồ sơ thiết bị; F-09 dùng số thiết bị cần bảo trì.
- Device.md cung cấp danh mục; mã thiết bị và vị trí mẫu cần được xác nhận trước khi dùng như dữ liệu thực tế.
- Giữ quản lý bảo trì ở mức đánh giá hiện tại, ghi chú/kết quả và ngày gần nhất, chưa tách thành hệ thống công việc bảo trì riêng. Không xóa hồ sơ trong MVP để giữ liên kết hỗ trợ.
