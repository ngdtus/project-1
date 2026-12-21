# Back Office IT Support System

**Repository:** [ngdtus/project-1](https://github.com/ngdtus/project-1)

**Current phase:** Interactive Prototype – Ready for review

Hệ thống hỗ trợ IT nội bộ cho nhân viên Back Office, kết hợp tra cứu hướng dẫn tự hỗ trợ, tiếp nhận yêu cầu và quản lý thiết bị. Prototype hiện có thể tương tác với cả 11 chức năng đã phân tích, phục vụ trình diễn và review luồng nghiệp vụ trước khi triển khai hệ thống thực tế.

[Open Prototype](03.Implementation/source/index.html) · [Project Objective](00.Planning/Objective.md) · [Feature Analysis](01.Analysis/) · [Design](02.Design/)

## Problem Statement

Nhân viên Back Office thường gặp vấn đề khi sử dụng máy tính, iPad, thiết bị ngoại vi và thiết bị trình chiếu phòng họp. Việc gửi yêu cầu qua nhiều kênh khiến nhân viên khó theo dõi tiến độ, trong khi IT khó tổng hợp sự cố, xác định vị trí thiết bị và theo dõi nhu cầu bảo trì.

## Objective

Hệ thống giúp nhân viên Back Office tra cứu hướng dẫn sử dụng thiết bị, gửi và theo dõi yêu cầu bằng tài khoản hoặc mã ticket. Đội ngũ IT quản lý tập trung các yêu cầu, hướng dẫn, danh sách thiết bị, vị trí và nhu cầu bảo trì nhằm giảm gián đoạn công việc.

## Target Users

| User Type | Main Goal |
| --- | --- |
| Guest Employee | Đọc IT Guides, gửi yêu cầu không cần đăng nhập, tra cứu và xác nhận kết quả bằng mã ticket riêng. |
| Registered Employee | Đăng nhập, gửi yêu cầu, xem lịch sử cá nhân, trao đổi với IT và tra cứu hướng dẫn. |
| IT Support | Tiếp nhận và xử lý yêu cầu, quản lý thiết bị, theo dõi bảo trì và công bố hướng dẫn sử dụng. |

## Scope

### In Scope

- **IT Helpdesk:** Gửi, tìm kiếm, theo dõi, xử lý và xác nhận yêu cầu hỗ trợ; trao đổi qua bình luận và đính kèm hướng dẫn liên quan.
- **Self-service Support (IT Guides):** Tìm kiếm bài hướng dẫn, thực hiện các bước tự xử lý sự cố, quản lý và công bố bài viết.
- **Equipment Management:** Hồ sơ thiết bị, danh mục loại thiết bị, vị trí, người sử dụng, tình trạng, lịch sử yêu cầu và nhu cầu bảo trì.
- **Account & Dashboard:** Đăng nhập, đăng xuất, phân quyền và thống kê ticket, thiết bị cần bảo trì.

MVP theo mục tiêu ban đầu gồm 9 tính năng Must. Prototype hiện mô phỏng cả 2 tính năng mở rộng F-08 và F-09, nâng tổng số lên 11 chức năng.

### Out of Scope

- Mua sắm, kiểm kê tài sản chuyên sâu, khấu hao và thanh lý thiết bị.
- Bảo trì tự động theo lịch, giám sát phần cứng và điều khiển từ xa.
- Tích hợp hệ thống bên ngoài, SLA nâng cao, quy trình phê duyệt nhiều cấp và ứng dụng di động riêng.

## Feature List and Analysis

| ID | Feature | Priority | Scope | Prototype | Analysis |
| --- | --- | --- | --- | --- | --- |
| F-01 | Login & Logout | Must | Supporting | Available | [View](01.Analysis/F-01_Login_Logout.md) |
| F-02 | Submit Support Request | Must | Core | Available | [View](01.Analysis/F-02_Submit_Support_Request.md) |
| F-03 | View My Requests | Must | Core | Available | [View](01.Analysis/F-03_View_My_Requests.md) |
| F-04 | Manage Support Requests | Must | Core | Available | [View](01.Analysis/F-04_Manage_Support_Requests.md) |
| F-05 | Confirm Resolution | Must | Core | Available | [View](01.Analysis/F-05_Confirm_Resolution.md) |
| F-06 | Knowledge Base (IT Guides) | Must | Core | Available | [View](01.Analysis/F-06_Knowledge_Base.md) |
| F-07 | Equipment Management | Must | Core | Available | [View](01.Analysis/F-07_Equipment_Management.md) |
| F-08 | Ticket Comments | Should | Core | Available | [View](01.Analysis/F-08_Ticket_Comments.md) |
| F-09 | Support Dashboard | Could | Optional | Available | [View](01.Analysis/F-09_Support_Dashboard.md) |
| F-10 | Guest Support Request | Must | Core | Available | [View](01.Analysis/F-10_Guest_Support_Request.md) |
| F-11 | Track Request by Ticket Code | Must | Core | Available | [View](01.Analysis/F-11_Track_Request_by_Ticket_Code.md) |

Trạng thái Available thể hiện chức năng có luồng tương tác trong prototype. Các quy tắc và tiêu chí nghiệm thu đầy đủ được mô tả trong tài liệu Analysis.

## Interactive Prototype

### User Interfaces

| Role | Navigation |
| --- | --- |
| Guest | Overview · Quick Support · Track Request · IT Guides |
| Employee | Overview · Submit Request · My Requests · IT Guides |
| IT Support | Dashboard · Support Requests · Equipment Management · IT Guides |

- Sidebar có thể thu gọn thành dạng icon và ghi nhớ tùy chọn hiển thị.
- Support Requests và Equipment List hỗ trợ Card/List, tìm kiếm, lọc, sắp xếp và phân trang.
- Equipment Management gồm bốn tab Equipment List, Office Map, Device Catalog và Maintenance.
- Office Map hiển thị sơ đồ Back Office tương tác với 26 vị trí chỉ định, 17 thiết bị mẫu; IT có thể xem chi tiết khi rê chuột, thêm thiết bị vào vị trí trống và chỉnh sửa vị trí.
- IT Guides có khu vực truy cập riêng, bộ lọc theo nhóm thiết bị và loại vấn đề. IT có thể đề xuất nhiều hướng dẫn trực tiếp trong ticket.

### Ticket Workflow

~~~mermaid
flowchart LR
    A([Open]) -->|IT starts work| B[In Progress]
    B -->|IT provides resolution| C[Resolved]
    C -->|Requester confirms| D([Closed])
    C -->|Requester needs more support| B
~~~

| Ticket type | Tracking method | Access |
| --- | --- | --- |
| Employee | Tìm mã ticket trong My Requests | Tài khoản Employee sở hữu ticket hoặc IT Support |
| Guest | Nhập mã riêng tại Track Request | Guest có mã hợp lệ hoặc IT Support |

IT Support quản lý cả hai loại ticket. Người gửi có thể xác nhận kết quả hoặc yêu cầu tiếp tục xử lý khi ticket ở trạng thái Resolved.

### Equipment Catalog

Danh mục tham chiếu gồm 30 loại thiết bị và 17 hồ sơ thiết bị mẫu xác định theo LayoutBO.png, gồm 8 Desktop, 3 Laptop, 1 Mac mini, 1 iPad, 1 Printer, 1 Scanner, 1 TV Display và 1 Screen Sharing Device. Prototype tổ chức thiết bị thành 8 nhóm hiển thị, bổ sung Input & Audio và Power & Cabling từ nhóm Peripheral trong tài liệu đầu vào. Bảy mã vị trí thuộc 4 khu vực: Workspace (Table 1, Table 2, Shared Equipment), Meeting Room, Storage và Corridor (gồm Stairs Down). Số lượng Desktop theo biểu tượng cần xác minh khi kiểm kê.

Tên mẫu được chuẩn hóa theo loại và số thứ tự như Desktop 01 hoặc Laptop 01, mã EQ-xxx định danh ổn định từng thiết bị. Location Code và Location Note mô tả vị trí độc lập với tên và mã. IT có thể tạo hồ sơ thiết bị từ Device Catalog, cập nhật tình trạng, nhu cầu bảo trì và xem các ticket liên quan. Danh mục thiết bị tham khảo được sử dụng để thêm hồ sơ khi xác nhận có thiết bị và vị trí tương ứng. Khi mở prototype với dữ liệu đã lưu từ phiên bản trước, dữ liệu mẫu được cập nhật theo layout mới; ticket, bình luận, ảnh đính kèm và hồ sơ tự tạo được giữ lại. Các vị trí cũ chưa thể đối chiếu chắc chắn được đánh dấu Location needs review để IT xác nhận.

Nguồn dữ liệu: [Device.md](00.Planning/input/Device.md), [Back Office Layout](00.Planning/input/LayoutBO.png).

## How to Run

### Option 1 – Open in browser

Mở [index.html](03.Implementation/source/index.html) bằng Chrome hoặc Microsoft Edge. Prototype sử dụng HTML, CSS và JavaScript thuần, không cần cài đặt dependency hoặc khởi động backend.

### Option 2 – Run with a local HTTP server

Nếu máy đã cài Python, mở terminal tại thư mục gốc repository và chạy:

~~~bash
python -m http.server 8000
~~~

Truy cập [http://localhost:8000/03.Implementation/source/](http://localhost:8000/03.Implementation/source/).

Chạy server từ thư mục gốc để trình duyệt có thể tải logo và sơ đồ Back Office từ các thư mục Planning và Design.

### Demo Accounts

| Role | Username | Password |
| --- | --- | --- |
| Employee | demo.employee | Demo123! |
| Employee (second account) | demo.employee2 | Demo123! |
| IT Support | demo.it | Demo123! |

Guest có thể sử dụng Quick Support, Track Request và IT Guides ngay từ trang Overview. Prototype có 12 request minh họa theo LayoutBO.png, với đủ trạng thái Open, In Progress, Resolved và Closed. Xem danh sách tại [Sample Request Scenarios](01.Analysis/F-02_Submit_Support_Request.md#75-sample-request-scenarios).

| Guest demo code | Request | Initial status |
| --- | --- | --- |
| DEMO-7K4P | Screen sharing not working (EQ-007) | In Progress |
| DEMO-SC4N | Scanner cannot save PDF (EQ-010) | Resolved |
| DEMO-TV01 | Meeting room TV shows no input (EQ-006) | Open |

Các request demo được bổ sung khi cập nhật dữ liệu hiện có. Ticket do người dùng tạo và lịch sử đã lưu được giữ lại.

### Suggested Demo Flow

1. Guest tạo yêu cầu và lưu mã ticket.
2. Đăng nhập IT Support, mở Support Requests, chuyển ticket sang In Progress, cập nhật mức ưu tiên và đề xuất IT Guides.
3. Ghi phương án xử lý và chuyển ticket sang Resolved.
4. Đăng xuất và sử dụng Track Request để xem kết quả, đọc Guide được đề xuất và xác nhận Closed hoặc yêu cầu tiếp tục hỗ trợ.
5. Đăng nhập Employee để tạo ticket và tra cứu trong My Requests.
6. Đăng nhập IT Support để xem Office Map, thêm thiết bị vào vị trí trống, tra cứu người sử dụng và cập nhật bảo trì trong Equipment Management.

Dữ liệu mẫu, tài khoản và thao tác được mô phỏng trong trình duyệt. LocalStorage lưu ticket, thiết bị, bài hướng dẫn và một số tùy chọn giao diện theo origin của trình duyệt. Sử dụng dữ liệu demo khi trải nghiệm prototype.

## Technical Stack

| Layer | Interactive Prototype | Proposed Implementation |
| --- | --- | --- |
| Frontend | HTML5, CSS3, JavaScript | React, TypeScript, Vite, Tailwind CSS |
| Backend | Browser-side mock logic | Node.js, Express, TypeScript |
| Data | LocalStorage, sample data | PostgreSQL, Prisma ORM |
| Authentication | Demo account and role simulation | Server-side session, HTTP-only cookie, Argon2id |

Kiến trúc và công nghệ triển khai thực tế được đề xuất tại [Technical Stack](02.Design/01.Technical_Stack.md) và [Overall Architecture](02.Design/02.Overall_Architecture.md). Xác thực, phân quyền, bảo vệ dữ liệu và tính nhất quán dữ liệu đa người dùng cần được triển khai phía backend trước khi vận hành thực tế.

## Repository Structure

~~~text
project-1/
├── 00.Planning/
│   ├── Objective.md
│   └── input/
│       ├── Assignment.Requirements.md
│       ├── Device.md
│       └── LayoutBO.png
├── 01.Analysis/
│   ├── F-01_...md to F-11_...md
│   └── explanation/
├── 02.Design/
│   ├── 01.Technical_Stack.md
│   ├── 02.Overall_Architecture.md
│   ├── 03.Design_System.md
│   ├── DESIGN.md
│   ├── docs/
│   │   └── F-01_Login_Logout_Design.md
│   ├── logo/
│   └── sample/
│       └── Sample.01.bmp
├── 03.Implementation/
│   └── source/
│       ├── index.html
│       ├── styles.css
│       └── app.js
└── README.md
~~~

## Project Status

| SDLC Phase | Status | Deliverable |
| --- | --- | --- |
| Planning & Scope | Completed | [Objective](00.Planning/Objective.md) |
| Feature Analysis | Completed (11/11, ready for review) | [Analysis](01.Analysis/) |
| Design | In progress | [Technical Stack](02.Design/01.Technical_Stack.md), [Overall Architecture](02.Design/02.Overall_Architecture.md), [Design System](02.Design/03.Design_System.md), [F-01 Design](02.Design/docs/F-01_Login_Logout_Design.md) |
| Interactive Prototype | Ready for review (11/11 feature flows) | [Prototype](03.Implementation/source/index.html) |
| Production Implementation | Pending | Frontend, REST API, database and authentication |
| Testing | In progress (prototype verification) | Manual and automated test cases, browser end-to-end tests |
| Deployment | Pending | Environment setup and deployment guide |

### Prototype Verification

Các vòng kiểm thử mô phỏng trước đây đã kiểm tra những luồng chính, bao gồm:

- Tạo ticket Guest, tra cứu bằng mã, giới hạn thử mã và kiểm tra quyền truy cập theo loại ticket.
- Xử lý ticket Open → In Progress → Resolved → Closed, phản hồi và bình luận.
- Tìm kiếm, lọc, chuyển đổi Cards/List, thêm và chỉnh sửa thiết bị, ghi nhận bảo trì.
- Tìm kiếm IT Guides, quyền đọc bài Published, công bố bài viết và đề xuất hướng dẫn trong ticket.
- Thu gọn sidebar, ghi nhớ tùy chọn hiển thị và điều hướng theo vai trò.

Kiểm thử end-to-end trên trình duyệt, kiểm tra responsive và regression toàn bộ phiên bản giao diện mới nhất vẫn cần hoàn tất. Các kết quả mô phỏng chưa thay thế bộ test chính thức của dự án.

### Assignment Deliverables

- [x] Repository có tài liệu giới thiệu, mục tiêu, phạm vi và danh sách chức năng.
- [x] Hoàn thành tài liệu Planning và Analysis cho 11 tính năng.
- [x] Bổ sung 11 tài liệu giải thích luồng nghiệp vụ bằng tiếng Việt.
- [x] Chuẩn bị tài liệu kiến trúc, công nghệ, Design System và thiết kế chi tiết F-01.
- [x] Xây dựng Interactive Prototype phục vụ review.
- [ ] Hoàn thiện các tài liệu Design còn lại và review prototype.
- [ ] Triển khai frontend, backend, database và bộ kiểm thử chính thức.
- [ ] Chuẩn bị tài liệu deployment và cấu hình môi trường.
- [ ] Hoàn thiện feature branch và pull request để review theo yêu cầu đề bài.

## Documentation

- [Assignment Requirements](00.Planning/input/Assignment.Requirements.md)
- [Project Objective and Feature List](00.Planning/Objective.md)
- [Office Device Catalog](00.Planning/input/Device.md)
- [Back Office Layout](00.Planning/input/LayoutBO.png)
- [Feature Analysis](01.Analysis/)
- [Vietnamese Flow Explanations](01.Analysis/explanation/)
- [Technical Stack](02.Design/01.Technical_Stack.md)
- [Overall Architecture](02.Design/02.Overall_Architecture.md)
- [Design System](02.Design/03.Design_System.md)
- [IKIGAI Design Reference](02.Design/DESIGN.md)
- [Login & Logout Design](02.Design/docs/F-01_Login_Logout_Design.md)
- [Interactive Prototype](03.Implementation/source/index.html)
