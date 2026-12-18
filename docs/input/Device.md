# Back Office Device Catalog

Danh mục đầu vào phục vụ phân loại yêu cầu hỗ trợ (F-02, F-04), xây dựng hướng dẫn sử dụng (F-06) và quản lý hồ sơ thiết bị (F-07) của Back Office IT Support System.

## 1. Office Layout

Nguồn tham chiếu: [BOlayout.webp](BOlayout.webp).

![Back Office Layout](BOlayout.webp)

| Location Code | Location | Thiết bị thể hiện trong sơ đồ |
| --- | --- | --- |
| BO-WS-01 | Workspace 01 - Bàn làm việc bên trái | Mac mini, màn hình máy tính (minh họa), iPad dùng để preview. |
| BO-WS-02 | Workspace 02 - Phòng làm việc giữa | Laptop. |
| BO-WS-03 | Workspace 03 - Phòng làm việc cạnh phòng họp | Laptop. |
| BO-MR-01 | Meeting Room | TV/Display, thiết bị chia sẻ màn hình (Screen Share). |
| BO-CA-01 | Common Area | Chưa có thiết bị IT được xác định trên sơ đồ. |

Mã vị trí được đề xuất để thống nhất dữ liệu trong hệ thống. Sơ đồ dùng để xác định loại thiết bị và vị trí minh họa; số lượng, model, serial, người sử dụng và tình trạng thực tế cần xác nhận tại văn phòng.

## 2. Device Type Catalog

- **Layout:** Thiết bị được ghi nhãn hoặc chú thích rõ trong sơ đồ.
- **Illustrated:** Thiết bị được minh họa trong sơ đồ, cần xác nhận loại cụ thể.
- **Reference:** Thiết bị thường gặp trong văn phòng, bổ sung khi có nhu cầu thực tế.

Nguồn xác định thiết bị là thông tin khảo sát đầu vào, không phải trường bắt buộc trong hồ sơ thiết bị của hệ thống.

| ID | Category | Device Type | Tên tiếng Việt | Nguồn | Nhu cầu hỗ trợ thường gặp |
| --- | --- | --- | --- | --- | --- |
| D-01 | Computer | Laptop | Máy tính xách tay | Layout | Hướng dẫn sử dụng, khởi động, hiệu năng, pin, sạc, kết nối mạng. |
| D-02 | Computer | Mac mini / Desktop PC | Máy tính để bàn (Mac mini/PC) | Layout (Mac mini) | Thiết lập máy, kết nối màn hình, bàn phím, chuột, ứng dụng và sự cố hệ điều hành. |
| D-03 | Peripheral | Monitor | Màn hình máy tính | Illustrated | Chọn nguồn tín hiệu, cài đặt độ phân giải, lỗi hiển thị. |
| D-04 | Peripheral | Keyboard | Bàn phím | Reference | Ghép nối, cấu hình ngôn ngữ, lỗi phím. |
| D-05 | Peripheral | Mouse | Chuột | Reference | Ghép nối, lỗi con trỏ hoặc con lăn. |
| D-06 | Peripheral | Docking Station / USB Hub | Đế kết nối / bộ chia USB | Reference | Kết nối màn hình và thiết bị ngoại vi. |
| D-07 | Peripheral | Webcam | Camera máy tính | Reference | Chọn camera, cấp quyền và lỗi hình ảnh. |
| D-08 | Peripheral | Headset / Microphone | Tai nghe / micro | Reference | Ghép nối, chọn thiết bị âm thanh, lỗi thu phát âm thanh. |
| D-09 | Peripheral | Charger / Power Adapter | Bộ sạc / bộ nguồn | Reference | Sạc pin, cấp nguồn, lỗi kết nối. |
| D-10 | Peripheral | External Storage | USB / ổ lưu trữ di động | Reference | Nhận diện thiết bị và truy cập tệp. |
| D-11 | Printing & Scanning | Printer | Máy in | Reference | Cài đặt máy in, lệnh in, kẹt giấy, kết nối. |
| D-12 | Printing & Scanning | Multifunction Printer (MFP) | Máy in đa chức năng | Reference | In, quét, sao chép và kết nối mạng. |
| D-13 | Printing & Scanning | Scanner | Máy quét | Reference | Thiết lập quét và lưu tệp. |
| D-14 | Printing & Scanning | Photocopier | Máy photocopy | Reference | Hướng dẫn sao chép và in qua mạng. |
| D-15 | Printing & Scanning | Label Printer | Máy in nhãn | Reference | Thiết lập mẫu nhãn và kết nối. |
| D-16 | Meeting Equipment | Projector | Máy chiếu | Reference | Kết nối và trình chiếu. |
| D-17 | Meeting Equipment | TV / Meeting Room Display | TV / màn hình phòng họp | Layout | Bật màn hình, chọn đầu vào, lỗi hiển thị và âm thanh. |
| D-18 | Meeting Equipment | Video Conferencing Camera | Camera hội nghị | Reference | Thiết lập cuộc họp, chọn camera và lỗi hình ảnh. |
| D-19 | Meeting Equipment | Conference Speakerphone | Loa và micro hội nghị | Reference | Chọn thiết bị âm thanh và lỗi thu phát. |
| D-20 | Meeting Equipment | IP Phone | Điện thoại IP | Reference | Cấu hình, lỗi cuộc gọi và kết nối. |
| D-21 | Mobile Device | Tablet / iPad | Máy tính bảng (iPad) | Layout | Preview nội dung, kết nối Wi-Fi, ứng dụng, hiển thị và đồng bộ. |
| D-22 | Network Equipment | Wi-Fi Access Point | Điểm truy cập Wi-Fi | Reference | Tín hiệu yếu, mất hoặc gián đoạn kết nối. |
| D-23 | Network Equipment | Router | Bộ định tuyến | Reference | Sự cố kết nối Internet và mạng nội bộ. |
| D-24 | Network Equipment | Network Switch | Bộ chuyển mạch | Reference | Mất kết nối mạng có dây. |
| D-25 | Network Equipment | Network Adapter | Bộ chuyển đổi mạng | Reference | Lỗi nhận diện Ethernet hoặc Wi-Fi. |
| D-26 | Peripheral | Connection Cable | Cáp HDMI, USB-C, Ethernet | Reference | Kiểm tra kết nối, lỗi tín hiệu và tương thích. |
| D-27 | Peripheral | UPS | Bộ lưu điện | Reference | Cảnh báo nguồn và gián đoạn cấp điện cho thiết bị. |
| D-28 | Meeting Equipment | Screen Sharing Device | Thiết bị chia sẻ màn hình | Layout | Hướng dẫn kết nối, chia sẻ hoặc dừng chia sẻ màn hình, lỗi trình chiếu. |
| D-29 | Mobile Device | Company Smartphone | Điện thoại công ty | Reference | Kết nối Wi-Fi và cấu hình ứng dụng công việc. |

## 3. Initial Equipment Records

Dữ liệu mẫu được đề xuất trực tiếp theo sơ đồ để thử nghiệm tính năng F-07 và liên kết ticket. Mã thiết bị dưới đây là mã minh họa và chỉ nên dùng làm mã thực tế sau khi được xác nhận.

| Equipment Code | Device Type ID | Equipment Name | Location Code |
| --- | --- | --- | --- |
| EQ-001 | D-02 | Mac mini - Workspace 01 | BO-WS-01 |
| EQ-002 | D-03 | Monitor - Workspace 01 | BO-WS-01 |
| EQ-003 | D-21 | iPad Preview - Workspace 01 | BO-WS-01 |
| EQ-004 | D-01 | Laptop - Workspace 02 | BO-WS-02 |
| EQ-005 | D-01 | Laptop - Workspace 03 | BO-WS-03 |
| EQ-006 | D-17 | TV / Display - Meeting Room | BO-MR-01 |
| EQ-007 | D-28 | Screen Sharing Device - Meeting Room | BO-MR-01 |

Thiết bị chia sẻ màn hình được ghi nhận theo chức năng trong hình; cần xác minh model và các phương thức kết nối được hỗ trợ trước khi viết hướng dẫn chi tiết. Không gán sẵn người dùng hoặc tình trạng hoạt động khi chưa có dữ liệu xác nhận.

## 4. Support Request Classification

Nhóm yêu cầu được chọn theo vấn đề người dùng cần hỗ trợ. Một ticket có thể liên kết với một hồ sơ thiết bị cụ thể khi xác định được.

| Request Category | Ví dụ |
| --- | --- |
| Device Usage | Hướng dẫn sử dụng Mac mini, iPad, TV hoặc thiết bị Screen Share. |
| Hardware & Peripheral | Laptop không bật, màn hình không hiển thị, chuột không kết nối. |
| Software & Application | Hỗ trợ cài đặt và cấu hình phần mềm, lỗi ứng dụng công việc. |
| Network & Connectivity | Không vào được mạng, lỗi Wi-Fi hoặc kết nối có dây. |
| Printing & Scanning | Cài đặt, kết nối máy in, lỗi in hoặc quét tài liệu. |
| Meeting & Presentation | Kết nối phòng họp, trình chiếu, lỗi âm thanh hoặc chia sẻ màn hình. |
| Account & Access | Hỗ trợ đăng nhập hoặc truy cập dịch vụ nội bộ. |
| Other | Vấn đề IT chưa thuộc các nhóm trên. |

Với các yêu cầu liên quan đến phần mềm, tài khoản hoặc kết nối chung, trường thiết bị có thể để trống.

## 5. Knowledge Base - Initial Topics

Ưu tiên xây dựng các bài hướng dẫn tương ứng với thiết bị xuất hiện trong sơ đồ và nhu cầu sử dụng hằng ngày.

| Priority | Topic | Device Type |
| --- | --- | --- |
| Must | Hướng dẫn sử dụng Mac mini và kết nối màn hình, bàn phím, chuột. | D-02, D-03, D-04, D-05 |
| Must | Hướng dẫn sử dụng iPad để preview nội dung. | D-21 |
| Must | Hướng dẫn kết nối laptop với TV phòng họp. | D-01, D-17 |
| Must | Hướng dẫn chia sẻ và dừng chia sẻ màn hình trong phòng họp. | D-28 |
| Must | Khắc phục lỗi màn hình phòng họp không hiển thị. | D-17, D-28 |
| Should | Hướng dẫn khắc phục lỗi laptop không kết nối Wi-Fi. | D-01, D-22 |
| Should | Hướng dẫn cài đặt và sử dụng máy in văn phòng khi có thiết bị thực tế. | D-11, D-12 |

## 6. Equipment Record Information

| Field | Required | Description |
| --- | --- | --- |
| Equipment Code | Yes | Mã định danh duy nhất cho từng thiết bị. |
| Equipment Name | Yes | Tên hiển thị của thiết bị. |
| Device Type | Yes | Loại thiết bị từ danh mục tại mục 2; nhóm thiết bị được suy ra từ loại. |
| Assigned User | No | Nhân viên đang sử dụng; để trống đối với thiết bị dùng chung hoặc chưa xác định. |
| Location | Yes | Vị trí sử dụng thiết bị trong văn phòng. |
| Condition | Yes | Tình trạng sử dụng: Unknown, Operational, Issue Reported, Under Repair, hoặc Unavailable. |
| Maintenance Need | Yes | Unknown, Not Required hoặc Needs Maintenance. |
| Maintenance Note | Conditional | Lý do cần bảo trì và kết quả sau khi xử lý. |
| Last Maintenance Date | No | Ngày bảo trì gần nhất, nếu đã thực hiện. |

Lịch sử hỗ trợ được tra cứu từ các ticket liên kết qua Equipment Code. Thiết bị dùng chung như TV phòng họp hoặc Screen Share vẫn có thể được nhân viên chọn khi gửi yêu cầu hỗ trợ.

## 7. MVP Usage

- Sử dụng trước các loại và hồ sơ thiết bị tại mục 3 để kiểm thử quy trình hỗ trợ từ lúc tạo ticket đến khi xác nhận kết quả.
- Bổ sung thiết bị tham khảo vào dữ liệu thực tế sau khi xác nhận nhu cầu sử dụng.
- Áp dụng danh mục thiết bị và nhóm yêu cầu thống nhất cho ticket, Knowledge Base và Equipment Records.
- Quản lý danh sách, vị trí, tình trạng, nhu cầu bảo trì và kết quả xử lý thiết bị để phục vụ hỗ trợ IT.
