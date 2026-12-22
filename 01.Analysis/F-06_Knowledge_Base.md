# F-06 – Knowledge Base

## 1. Feature Overview

| Attribute | Value |
| --- | --- |
| Feature ID | F-06 |
| Feature Name | Knowledge Base |
| Priority | Must |
| Scope | Core |
| Sources | [Project Objective](../00.Planning/Objective.md), [Device Catalog](../00.Planning/input/Device.md), [F-01 Login & Logout](F-01_Login_Logout.md) |

### Business Objective

Tập trung hướng dẫn sử dụng thiết bị và khắc phục sự cố thường gặp để nhân viên Back Office có thể tự tìm câu trả lời trước khi gửi yêu cầu. IT Support có thể duy trì nội dung hướng dẫn dựa trên thiết bị và vấn đề thực tế tại văn phòng.

## 2. Actors

| Actor | Responsibility |
| --- | --- |
| Guest Employee / Registered Employee | Tìm kiếm, lọc và đọc hướng dẫn; chuyển sang gửi ticket nếu cần hỗ trợ thêm. |
| IT Support | Tạo, chỉnh sửa, xem và duy trì nội dung bài hướng dẫn. |
| System | Kiểm tra quyền, cung cấp nội dung đã công bố và lưu thay đổi bài viết. |

## 3. Scope

**In scope**

- Danh sách bài viết, tìm theo tiêu đề hoặc nội dung, lọc theo nhóm vấn đề hoặc loại thiết bị.
- Xem hướng dẫn đã công bố không cần đăng nhập.
- IT tạo và chỉnh sửa bài viết, lưu nháp và công bố; có thể ẩn bài lỗi thời khỏi người đọc nhưng vẫn giữ hồ sơ.
- Liên kết bài hướng dẫn với loại thiết bị trong Device.md nếu phù hợp.
- Điều hướng sang F-02 hoặc F-10 khi người đọc chưa tự giải quyết được vấn đề.

**Out of scope**

- AI chatbot, diễn đàn, bình luận và đánh giá bài viết, quy trình duyệt nhiều cấp.
- Tải tệp/video, quản lý phiên bản nội dung nâng cao và phân tích hành vi người đọc.

## 4. Access and Article Classification

| Actor | Published Articles | Draft / Hidden Articles | Create / Edit / Publish / Hide |
| --- | --- | --- | --- |
| Guest | Read | No | No |
| Employee | Read | No | No |
| IT Support | Read | Read | Yes |

| Status | Meaning |
| --- | --- |
| Draft | Bài đang soạn, chỉ IT xem được. |
| Published | Bài đã công bố, mọi người dùng portal được đọc. |
| Hidden | Bài được ẩn để rà soát hoặc đã lỗi thời, chỉ IT xem được. |

### Initial Content for MVP

| Topic | Related Device Type |
| --- | --- |
| Sử dụng Mac mini và kết nối màn hình, bàn phím, chuột | D-02, D-03, D-04, D-05 |
| Sử dụng iPad để preview nội dung tại Table 1 | D-21 |
| Sử dụng Desktop và khắc phục lỗi hiển thị tại Workspace | D-30 |
| Sử dụng máy in dùng chung giữa hai bàn | D-11 |
| Quét và lưu tài liệu tại Scanner dùng chung tại Shared Equipment | D-13 |
| Kết nối Laptop với TV phòng họp | D-01, D-17 |
| Chia sẻ và dừng chia sẻ màn hình | D-28 |
| Khắc phục sự cố màn hình phòng họp không hiển thị | D-17, D-28 |
| Khắc phục lỗi Laptop không kết nối Wi-Fi | D-01, D-22 |

Nội dung cụ thể cần IT kiểm tra model và thao tác thực tế trước khi công bố; các chủ đề lấy từ [Device.md](../00.Planning/input/Device.md).

## 5. Activity Diagram

### 5.1 Search and Read Knowledge Articles

```mermaid
flowchart TD
    START((Start)) --> A[User opens Knowledge Base]
    A --> B[Load published articles]
    B --> C{Load successful?}
    C -->|No| D[Display error and retry option]
    D -->|Retry| B
    D -->|Leave| END1((End))
    C -->|Yes| E[Display articles or empty state]
    E --> F{Select action}
    F -->|Search or filter| G[Search title or content and filter by category or device type]
    G --> H{Matching articles?}
    H -->|Yes| E
    H -->|No| I[Display no matches and reset option]
    I --> F
    F -->|Open article| J[Load article if still published]
    J --> K{Article available?}
    K -->|No| L[Show unavailable message]
    L --> E
    K -->|Yes| M[Display usage instructions]
    M --> N{Issue resolved by user?}
    N -->|Yes| END2((End))
    N -->|No| O{Current access context?}
    O -->|Employee| P[Open F-02 Submit Support Request]
    O -->|Guest| Q[Open F-10 Quick Support Request]
    O -->|IT Support| R[Return to IT workspace]
    P --> END2
    Q --> END2
    R --> END2
    F -->|Leave| END1
```

### 5.2 Create, Edit and Publish Article

```mermaid
flowchart TD
    START((Start)) --> A[IT opens article management]
    A --> B{Valid IT Support session?}
    B -->|No| C[Require login or deny access]
    C --> END1((End))
    B -->|Yes| D{Create or edit?}
    D -->|Create| E[Open new article form]
    D -->|Edit| F[Load existing article and revision]
    E --> G[Enter title, category, content and device types]
    F --> G
    G --> H{Choose action}
    H -->|Cancel| END1
    H -->|Save draft or edit| I[Prepare Draft or keep existing visibility]
    H -->|Publish or update| J[Prepare Published article]
    I --> K[Validate role, fields and revision]
    J --> K
    K --> L{Valid and saved?}
    L -->|No| M[Display validation error or conflict]
    M --> G
    L -->|Yes| N[Display saved article and actual visibility]
    N --> END2((End))
```

Save draft áp dụng cho bài mới hoặc Draft. Khi sửa bài Published/Hidden, IT lưu cập nhật ở trạng thái hiện tại hoặc công bố lại bằng hành động Publish/Update; hệ thống không tự công bố nội dung nháp hay tự ẩn bài đã công bố.

### 5.3 Hide or Re-publish Article

```mermaid
flowchart TD
    START((Start)) --> A[IT selects existing article]
    A --> B{Valid IT Support access?}
    B -->|No| C[Reject action]
    C --> END1((End))
    B -->|Yes| D{Article status?}
    D -->|Published| E[Choose Hide]
    D -->|Hidden or Draft| F[Review content and choose Publish]
    E --> G[Validate current revision and action]
    F --> G
    G --> H{Valid and saved?}
    H -->|No| I[Display error or reload latest article]
    I --> END1
    H -->|Yes| J[Update public visibility and timestamp]
    J --> END2((End))
```

## 6. Use Case Specification

### UC-01 – Search and Read Article

| Item | Specification |
| --- | --- |
| Primary Actor | Guest / Employee |
| Trigger | Mở Knowledge Base. |
| Precondition | Không cần tài khoản để đọc bài Published. |
| Success Postcondition | Bài hướng dẫn được hiển thị theo phạm vi công bố; dữ liệu bài viết không thay đổi. |

1. Người dùng mở Knowledge Base, hệ thống chỉ tải bài Published.
2. Người dùng nhập từ khóa hoặc lọc theo Category/Device Type nếu cần.
3. Người dùng mở bài; hệ thống kiểm tra bài vẫn Published và hiển thị nội dung.
4. Nếu vẫn cần hỗ trợ, người dùng chuyển đến F-02 khi là Employee hoặc F-10 khi là Guest.

### UC-02 – Manage Knowledge Article

| Item | Specification |
| --- | --- |
| Primary Actor | IT Support |
| Trigger | Chọn tạo, sửa, công bố hoặc ẩn bài. |
| Precondition | Phiên IT hợp lệ. |
| Success Postcondition | Bài viết và trạng thái công bố được lưu; người đọc chỉ thấy Published. |

1. IT mở danh sách quản lý và tạo bài hoặc chọn bài hiện có.
2. IT nhập/cập nhật tiêu đề, nhóm vấn đề, nội dung và loại thiết bị liên quan nếu có.
3. IT lưu nháp hoặc lưu/công bố theo trạng thái bài. Hệ thống xác thực và kiểm tra dữ liệu.
4. Hệ thống lưu người cập nhật, thời điểm và trạng thái; hiển thị kết quả.
5. Khi cần thu hồi nội dung, IT chọn Hide; sau rà soát có thể Publish lại.

**Alternative and exception flows**

| ID | Condition | System Response |
| --- | --- | --- |
| AF-01 | Không có bài hoặc tìm không ra kết quả | Hiển thị trạng thái rỗng và cho phép đổi bộ lọc. |
| AF-02 | Bài đã bị ẩn hoặc không tồn tại | Hiển thị thông báo chung, không cung cấp nội dung Draft/Hidden. |
| AF-03 | Thiếu tiêu đề, Category hoặc nội dung | Báo lỗi, giữ nội dung để chỉnh sửa. |
| AF-04 | Category hoặc loại thiết bị không hợp lệ | Yêu cầu chọn lại hoặc bỏ loại thiết bị tùy chọn. |
| AF-05 | Người dùng thiếu quyền IT hoặc phiên hết hạn | Từ chối quản lý hoặc lưu. |
| AF-06 | Bài đã được IT khác chỉnh sửa | Báo xung đột và tải bản mới; tránh ghi đè. |
| AF-07 | Lỗi tải/lưu | Hiển thị lỗi và cho phép thử lại; không thay đổi một phần nội dung/trạng thái. |

## 7. Data Requirements and Business Rules

| Field | Required | Description |
| --- | --- | --- |
| Article ID | Yes | Mã duy nhất do hệ thống sinh. |
| Title | Yes | Tiêu đề hướng dẫn. |
| Category | Yes | Nhóm vấn đề trong Device.md. |
| Content | Yes | Các bước sử dụng hoặc khắc phục sự cố, dạng văn bản/định dạng an toàn. |
| Related Device Types | No | Một hoặc nhiều mã loại thiết bị hợp lệ. |
| Status | Yes | Draft / Published / Hidden. |
| Author / Updated By | Yes | Tài khoản IT tạo/cập nhật. |
| Created At / Updated At | Yes | Thời điểm hệ thống ghi nhận. |
| Revision | Yes | Phiên bản kiểm tra khi chỉnh sửa. |

| ID | Business Rule |
| --- | --- |
| BR-01 | Guest và Employee chỉ đọc bài Published, kể cả khi truy cập trực tiếp URL. |
| BR-02 | Chỉ IT Support có phiên hợp lệ được tạo, sửa, công bố và ẩn bài. |
| BR-03 | Tiêu đề, Category và Content không rỗng; Category và Device Type phải thuộc danh mục hợp lệ. |
| BR-04 | Draft chưa xuất hiện trên danh sách công khai; Hidden bị loại khỏi tìm kiếm và trang chi tiết công khai. |
| BR-05 | Chỉ hành động Publish hợp lệ đưa bài Draft/Hidden sang Published; chỉnh sửa nội dung không tự đổi trạng thái công bố. |
| BR-06 | Tìm kiếm và lọc của người đọc luôn giới hạn trong bài Published. |
| BR-07 | IT kiểm tra tính phù hợp với model; nội dung không chứa mật khẩu, mã ticket Guest hoặc dữ liệu cá nhân nội bộ. |
| BR-08 | Hiển thị nội dung an toàn, không thực thi HTML/script do người dùng nhập; giới hạn định dạng chi tiết xác định khi Design. |
| BR-09 | Mỗi lần lưu cập nhật người thao tác, thời điểm, revision; không ghi đè dữ liệu đã thay đổi bởi phiên khác. |
| BR-10 | Đọc bài không tạo ticket; chỉ khi người dùng chủ động gửi qua F-02/F-10 mới tạo ticket. |

## 8. Acceptance Criteria

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | Guest chưa đăng nhập | Mở Knowledge Base | Hiển thị bài Published. |
| AC-02 | Có nhiều bài theo nhóm/thiết bị | Người dùng tìm và lọc | Chỉ hiển thị bài Published phù hợp. |
| AC-03 | Không có kết quả | Người dùng tìm | Hiển thị trạng thái rỗng, có thể đổi/xóa bộ lọc. |
| AC-04 | Có bài Draft/Hidden | Guest/Employee mở URL bài | Không hiển thị nội dung bài. |
| AC-05 | IT đăng nhập | Tạo bài và lưu Draft | Bài được lưu, chỉ IT đọc được. |
| AC-06 | Bài hợp lệ | IT Publish | Bài xuất hiện cho Guest/Employee. |
| AC-07 | Bài Published | IT chỉnh sửa và lưu | Nội dung mới được hiển thị, trạng thái Published được giữ. |
| AC-08 | Bài Published | IT Hide | Bài biến mất khỏi tìm kiếm và chi tiết công khai. |
| AC-09 | Thiếu nội dung bắt buộc hoặc mã loại không hợp lệ | IT lưu | Báo lỗi, không ghi dữ liệu sai. |
| AC-10 | Employee hoặc Guest | Trực tiếp gửi yêu cầu chỉnh sửa | Hệ thống từ chối. |
| AC-11 | Nội dung được cập nhật bởi phiên khác | IT lưu bản cũ | Báo xung đột, không ghi đè. |
| AC-12 | Người đọc chưa giải quyết vấn đề | Chọn gửi yêu cầu | Employee chuyển F-02; Guest chuyển F-10. |

## 9. Dependencies and MVP Decisions

- F-01 kiểm tra quyền IT; F-02/F-10 cung cấp đường dẫn gửi ticket khi hướng dẫn chưa đủ; F-07 dùng chung danh mục loại thiết bị.
- Đề xuất Draft/Published/Hidden để IT làm việc với nội dung lỗi thời và chưa hoàn chỉnh. Giới hạn độ dài và định dạng được xác định ở Design.
