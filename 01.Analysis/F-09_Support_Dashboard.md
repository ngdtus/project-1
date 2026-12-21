# F-09 – Support Dashboard

## 1. Feature Overview

| Attribute | Value |
| --- | --- |
| Feature ID | F-09 |
| Feature Name | Support Dashboard |
| Priority | Could |
| Scope | Optional |
| Sources | [Project Objective](../00.Planning/Objective.md), [F-04 Manage Support Requests](F-04_Manage_Support_Requests.md), [F-07 Equipment Management](F-07_Equipment_Management.md) |

### Business Objective

Cung cấp cái nhìn tổng quan nhanh về khối lượng yêu cầu IT, số lượng ticket theo trạng thái/nhóm vấn đề và số thiết bị cần bảo trì để IT xác định khu vực công việc đang tồn đọng. Đây là phạm vi tùy chọn, thực hiện khi các chức năng bắt buộc ổn định.

## 2. Actors

| Actor | Responsibility |
| --- | --- |
| IT Support | Xem số liệu tổng quan và mở danh sách chi tiết tương ứng. |
| System | Kiểm tra quyền, tổng hợp từ dữ liệu ticket/thiết bị đã lưu, hiển thị kết quả. |
| Employee / Guest | Không có quyền dashboard nội bộ IT. |

## 3. Scope

**In scope**

- Tổng ticket Employee và Guest, số lượng theo bốn trạng thái, nhóm vấn đề, số ticket chưa đóng.
- Tổng số thiết bị và số thiết bị Needs Maintenance; có thể mở danh sách F-07 đã lọc.
- Hiển thị thẻ số liệu, bảng/biểu đồ đơn giản theo trạng thái và Category.
- Tải lại dữ liệu theo thao tác Refresh; điều hướng sang F-04/F-07 tương ứng.

**Out of scope**

- Phân tích SLA, thời gian phản hồi trung bình, chi phí, dự báo, xuất báo cáo và dashboard theo thời gian thực.
- Dashboard riêng cho quản lý cấp cao, cấu hình biểu đồ và phân quyền mới.
- Bộ lọc thời gian nâng cao; chỉ dùng dữ liệu hiện tại và toàn bộ ticket đã lưu trong phiên bản đầu tiên.

## 4. Metric Definition

| Metric | Definition |
| --- | --- |
| Total Tickets | Đếm mỗi ticket Employee và Guest đã lưu đúng một lần; gồm cả Closed. |
| Open / In Progress / Resolved / Closed | Đếm ticket theo trạng thái hiện tại tương ứng. |
| Pending Tickets | Open + In Progress + Resolved; Resolved đang chờ xác nhận và vẫn chưa đóng. |
| Tickets by Category | Đếm theo Category hiện tại của mỗi ticket, gồm các nhóm trong Device.md. |
| Total Equipment | Đếm hồ sơ thiết bị đã lưu. |
| Needs Maintenance | Đếm thiết bị có Maintenance Need = Needs Maintenance. Unknown không được tính là Needs Maintenance. |

Số liệu phản ánh ảnh chụp dữ liệu tại thời điểm tải dashboard. Tổng các trạng thái bằng Total Tickets; tổng nhóm yêu cầu bằng Total Tickets khi mọi ticket có Category hợp lệ. Một ticket liên kết thiết bị không làm tăng số lượng thiết bị, một thiết bị có nhiều ticket chỉ được tính một lần.

## 5. Activity Diagram

### 5.1 Load and Refresh Dashboard

```mermaid
flowchart TD
    START((Start)) --> A[IT opens Support Dashboard]
    A --> B{Valid IT Support access?}
    B -->|No| C[Require login or deny access]
    C --> END1((End))
    B -->|Yes| D[Load ticket and equipment aggregates]
    D --> E{Load successful?}
    E -->|No| F[Display error and refresh option]
    F -->|Retry| B
    F -->|Leave| END1
    E -->|Yes| G[Calculate totals, status groups, category and maintenance count]
    G --> H[Display metrics, zero values and snapshot time]
    H --> I{IT action?}
    I -->|Refresh| B
    I -->|Open metric| J[Open relevant filtered list]
    I -->|Leave| END1
    J --> END2((End))
```

### 5.2 Drill Down to Source Lists

```mermaid
flowchart TD
    START((Start)) --> A[IT selects dashboard metric]
    A --> B{Metric type?}
    B -->|Ticket total or status| C[Prepare matching ticket status filter]
    B -->|Ticket category| D[Prepare ticket category filter]
    B -->|Equipment total or maintenance| E[Prepare all or Needs Maintenance filter]
    C --> F[Open F-04]
    D --> F
    E --> G[Open F-07]
    F --> H{Access and list load successful?}
    G --> H
    H -->|No| I[Show access or load error at destination]
    H -->|Yes| J[Display matching current records]
    I --> END((End))
    J --> END
```

Nếu dữ liệu thay đổi sau thời điểm dashboard được tải, danh sách đích phản ánh dữ liệu mới nhất và số lượng có thể khác ảnh chụp vừa xem. Refresh cập nhật toàn bộ số liệu.

## 6. Use Case Specification

### UC-01 – View Support Dashboard

| Item | Specification |
| --- | --- |
| Primary Actor | IT Support |
| Precondition | Phiên IT hợp lệ; dữ liệu F-04/F-07 có thể truy vấn. |
| Success Postcondition | Số liệu tổng hợp nhất quán được hiển thị cùng thời điểm tải; dữ liệu gốc không thay đổi. |

1. IT chọn Support Dashboard.
2. Hệ thống kiểm tra quyền IT, truy vấn số liệu ticket và thiết bị từ cùng ảnh chụp nhất quán.
3. Hệ thống tính tổng, nhóm trạng thái, Category và Needs Maintenance.
4. Hệ thống hiển thị thẻ và biểu đồ/bảng; dữ liệu chưa có hiển thị 0.
5. IT chọn Refresh để lấy dữ liệu mới hoặc chọn số liệu để mở danh sách chi tiết.

### UC-02 – Drill Down

| Item | Specification |
| --- | --- |
| Primary Actor | IT Support |
| Trigger | Chọn số liệu tổng, trạng thái, Category hoặc nhu cầu bảo trì. |
| Success Postcondition | F-04 hoặc F-07 được mở với bộ lọc tương ứng. |

| ID | Condition | System Response |
| --- | --- | --- |
| AF-01 | Chưa có ticket/thiết bị | Hiển thị 0, biểu đồ hoặc bảng rỗng phù hợp. |
| AF-02 | Lỗi truy vấn một phần/tất cả dữ liệu | Hiển thị lỗi tải, không thay lỗi bằng 0; cho phép Refresh. |
| AF-03 | Phiên hết hạn hoặc vai trò sai | Từ chối dashboard và danh sách chi tiết nội bộ. |
| AF-04 | Dữ liệu thay đổi sau khi tải | Danh sách đích phản ánh hiện tại; Refresh cập nhật số liệu dashboard. |

## 7. Data Requirements and Business Rules

| Data | Source |
| --- | --- |
| Ticket ID, Requester Type, Status, Category | Ticket từ F-02/F-10 và F-04/F-05. |
| Equipment ID, Maintenance Need | Equipment từ F-07. |
| Snapshot Time | Thời điểm dữ liệu tổng hợp được đọc. |
| Aggregates | Tổng và nhóm số lượng được tính từ dữ liệu gốc, không nhập tay. |

| ID | Business Rule |
| --- | --- |
| BR-01 | Chỉ IT Support có phiên hợp lệ xem dashboard. |
| BR-02 | Tất cả phép đếm ticket bao gồm Employee và Guest, không đếm comment hoặc lịch sử thay trạng thái như ticket bổ sung. |
| BR-03 | Các nhóm dùng trạng thái và Category hiện tại, không cộng dồn các trạng thái cũ. |
| BR-04 | Pending = Open + In Progress + Resolved; Closed vẫn nằm trong Total Tickets. |
| BR-05 | Needs Maintenance đếm hồ sơ thiết bị theo Maintenance Need, không suy ra từ Condition hoặc số ticket. |
| BR-06 | Các số liệu của một lần tải lấy từ ảnh chụp dữ liệu nhất quán; lỗi truy vấn được phân biệt với số 0 thực. |
| BR-07 | Dashboard chỉ đọc và điều hướng; thay đổi ticket/thiết bị thực hiện tại F-04/F-07. |
| BR-08 | Bộ lọc chuyển sang danh sách đúng metric, bao gồm All cho tổng và mọi trạng thái chưa đóng cho Pending. Kiểm tra lại quyền ở chức năng đích. |

## 8. Acceptance Criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | IT có phiên hợp lệ | Mở Dashboard | Hiển thị tổng, trạng thái, nhóm yêu cầu và thiết bị cần bảo trì. |
| AC-02 | Có ticket Employee và Guest ở nhiều trạng thái | Tải số liệu | Total bằng tổng bốn trạng thái, mỗi ticket tính một lần. |
| AC-03 | Có ticket Resolved | Xem Pending | Resolved được tính vì chưa Closed. |
| AC-04 | Thiết bị Unknown và Needs Maintenance | Xem số thiết bị cần bảo trì | Chỉ đếm Needs Maintenance. |
| AC-05 | Một thiết bị có nhiều ticket | Tải số liệu | Thiết bị được đếm một lần. |
| AC-06 | Không có dữ liệu | Mở Dashboard | Hiển thị giá trị 0, không báo lỗi. |
| AC-07 | Lỗi truy vấn | Mở Dashboard | Hiển thị lỗi và Refresh; không hiển thị 0 giả. |
| AC-08 | Employee hoặc Guest | Truy cập Dashboard | Từ chối. |
| AC-09 | IT chọn số ticket In Progress | Mở chi tiết | F-04 lọc In Progress. |
| AC-10 | IT chọn Needs Maintenance | Mở chi tiết | F-07 lọc Needs Maintenance. |
| AC-11 | Dữ liệu thay đổi sau lần tải | IT Refresh | Số liệu phản ánh dữ liệu mới, thời điểm tải được cập nhật. |

## 9. Dependencies and MVP Decisions

- F-01 phân quyền; F-02/F-10 tạo ticket; F-04/F-05 quản lý trạng thái; F-07 quản lý Maintenance Need và cung cấp danh sách đích.
- Could/Optional: chỉ phát triển khi thời gian cho phép. Dùng số liệu hiện tại, không giới hạn theo thời gian và không cần kho dữ liệu báo cáo riêng.
