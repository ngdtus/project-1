# Back Office Device Catalog

Danh mục đầu vào phục vụ phân loại yêu cầu hỗ trợ (F-02, F-04), xây dựng hướng dẫn sử dụng (F-06) và quản lý hồ sơ thiết bị (F-07) của Back Office IT Support System.

## 1. Office Layout

Nguồn tham chiếu: [LayoutBO.png](LayoutBO.png).

![Back Office Layout](LayoutBO.png)

Sơ đồ Back Office có 4 nhóm khu vực: Workspace, Meeting Room, Storage và Corridor. Workspace nằm phía dưới bên phải, gồm Table 1 ở bên phải, Table 2 ở bên trái và máy in dùng chung ở giữa hai bàn gần tường phía dưới. Meeting Room nằm phía trên bên trái; Storage nằm phía trên bên phải. Cửa sổ nằm phía bên phải Workspace; khu vực cầu thang thông xuống tầng dưới thuộc Corridor.

| Location Code | Area | Location | Thiết bị theo khu vực quản lý trong prototype |
| --- | --- | --- | --- |
| BO-WS-01 | Workspace | Table 1 (Right) | 3 Desktop, 2 Laptop, 1 iPad. |
| BO-WS-02 | Workspace | Table 2 (Left) | 5 Desktop, 1 Laptop, 1 Mac mini. |
| BO-WS-00 | Workspace | Shared Equipment | 1 Printer và 1 Scanner dùng chung. |
| BO-MR-01 | Meeting Room | Meeting Room | 1 TV Display, 1 Screen Sharing Device. |
| BO-ST-01 | Storage | Storage | Chưa thể hiện thiết bị IT. |
| BO-CR-01 | Corridor | Corridor | Chưa thể hiện thiết bị IT. |
| BO-CR-02 | Corridor | Stairs Down | Khu vực hiển thị, không bố trí thiết bị. |
| BO-POOL | Logical location | Unused equipment | Thiết bị chưa sử dụng, không có position hoặc người được gán. |

Bảy mã vị trí được đề xuất theo 4 nhóm khu vực của sơ đồ. Scanner được thể hiện tại Table 2 trên ảnh nguồn, nhưng được bố trí cùng Printer trong Shared Equipment của prototype theo phương án quản lý mới. Số lượng 17 thiết bị là số biểu tượng nhận diện trên ảnh để tạo dữ liệu mẫu. Desktop được thể hiện bằng biểu tượng màn hình; cần xác minh từng máy/trạm làm việc và mối liên hệ giữa Desktop phía trên bên trái của Table 2 với Mac mini trước khi xác lập hồ sơ tài sản thực tế. Model, serial, người sử dụng, tình trạng và nhu cầu bảo trì cũng cần xác nhận tại văn phòng.

## 2. Device Type Catalog

- **Layout:** Thiết bị được ghi nhãn hoặc chú thích rõ trong sơ đồ.
- **Illustrated:** Thiết bị được minh họa trong sơ đồ, cần xác nhận loại cụ thể.
- **Reference:** Thiết bị thường gặp trong văn phòng, bổ sung khi có nhu cầu thực tế.

Nguồn xác định thiết bị là thông tin khảo sát đầu vào, không phải trường bắt buộc trong hồ sơ thiết bị của hệ thống.

| ID | Category | Device Type | Tên tiếng Việt | Nguồn | Nhu cầu hỗ trợ thường gặp |
| --- | --- | --- | --- | --- | --- |
| D-01 | Computer | Laptop | Máy tính xách tay | Layout | Hướng dẫn sử dụng, khởi động, hiệu năng, pin, sạc, kết nối mạng. |
| D-02 | Computer | Mac mini | Máy tính Mac mini | Layout | Thiết lập máy, kết nối màn hình, bàn phím, chuột, ứng dụng và sự cố hệ điều hành. |
| D-03 | Peripheral | Monitor | Màn hình máy tính rời | Reference | Chọn nguồn tín hiệu, cài đặt độ phân giải, lỗi hiển thị. |
| D-04 | Peripheral | Keyboard | Bàn phím | Reference | Ghép nối, cấu hình ngôn ngữ, lỗi phím. |
| D-05 | Peripheral | Mouse | Chuột | Reference | Ghép nối, lỗi con trỏ hoặc con lăn. |
| D-06 | Peripheral | Docking Station / USB Hub | Đế kết nối / bộ chia USB | Reference | Kết nối màn hình và thiết bị ngoại vi. |
| D-07 | Peripheral | Webcam | Camera máy tính | Reference | Chọn camera, cấp quyền và lỗi hình ảnh. |
| D-08 | Peripheral | Headset / Microphone | Tai nghe / micro | Reference | Ghép nối, chọn thiết bị âm thanh, lỗi thu phát âm thanh. |
| D-09 | Peripheral | Charger / Power Adapter | Bộ sạc / bộ nguồn | Reference | Sạc pin, cấp nguồn, lỗi kết nối. |
| D-10 | Peripheral | External Storage | USB / ổ lưu trữ di động | Reference | Nhận diện thiết bị và truy cập tệp. |
| D-11 | Printing & Scanning | Printer | Máy in | Layout | Cài đặt máy in, lệnh in, kẹt giấy, kết nối. |
| D-12 | Printing & Scanning | Multifunction Printer (MFP) | Máy in đa chức năng | Reference | In, quét, sao chép và kết nối mạng. |
| D-13 | Printing & Scanning | Scanner | Máy quét | Layout | Thiết lập quét và lưu tệp. |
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
| D-30 | Computer | Desktop | Máy tính để bàn / trạm làm việc | Illustrated | Hỗ trợ khởi động, kết nối màn hình, thiết bị ngoại vi, mạng và ứng dụng. |

## 3. Initial Equipment Records

Dữ liệu mẫu gồm 17 thiết bị được nhận diện trên LayoutBO.png. Quy ước đặt tên và mã định danh độc lập với khu vực sử dụng:

- **Device Type ID (D-xxx):** mã loại thiết bị trong danh mục tham chiếu.
- **Equipment Code (EQ-xxx):** mã duy nhất của từng hồ sơ thiết bị, được cấp tuần tự trên toàn bộ danh sách và giữ ổn định khi thiết bị đổi vị trí.
- **Equipment Name:** tên loại thiết bị kèm số thứ tự trong cùng loại, ví dụ Desktop 01, Desktop 02 hoặc Laptop 01. Tên mẫu không bao gồm phòng, bàn hoặc vị trí trên sơ đồ.
- **Location Code và Location Note:** mã khu vực hiện tại và mô tả vị trí, lưu tách riêng khỏi tên và mã thiết bị. Mô tả ban đầu dưới đây dựa trên hình minh họa, cần xác nhận khi khảo sát.

| Equipment Code | Device Type ID | Equipment Name | Location Code | Location Note (illustrated) | Map Position ID |
| --- | --- | --- | --- | --- | --- | --- |
| EQ-001 | D-02 | Mac mini 01 | BO-WS-02 | Upper section of Table 2, beside Desktop 01. | T2-L1 |
| EQ-002 | D-30 | Desktop 01 | BO-WS-02 | Upper-left position of Table 2, beside Mac mini 01. | T2-L1 |
| EQ-003 | D-21 | iPad 01 | BO-WS-01 | Upper section of Table 1. | T1-L1 |
| EQ-004 | D-01 | Laptop 01 | BO-WS-02 | Middle-right position of Table 2. | T2-R2 |
| EQ-005 | D-01 | Laptop 02 | BO-WS-01 | Upper-left position of Table 1. | T1-L1 |
| EQ-006 | D-17 | TV Display 01 | BO-MR-01 | Wall-mounted display in the meeting room. | MR-TV |
| EQ-007 | D-28 | Screen Sharing Device 01 | BO-MR-01 | On the meeting table. | MR-TABLE |
| EQ-008 | D-01 | Laptop 03 | BO-WS-01 | Lower-right position of Table 1. | T1-R3 |
| EQ-009 | D-11 | Printer 01 | BO-WS-00 | Between Table 1 and Table 2 near the lower wall. | SH-01 |
| EQ-010 | D-13 | Scanner 01 | BO-WS-00 | Shared equipment area. | SH-01 |
| EQ-011 | D-30 | Desktop 02 | BO-WS-01 | Upper-right position of Table 1. | T1-R1 |
| EQ-012 | D-30 | Desktop 03 | BO-WS-01 | Middle-left position of Table 1. | T1-L2 |
| EQ-013 | D-30 | Desktop 04 | BO-WS-01 | Lower-left position of Table 1. | T1-L3 |
| EQ-014 | D-30 | Desktop 05 | BO-WS-02 | Upper-right position of Table 2. | T2-R1 |
| EQ-015 | D-30 | Desktop 06 | BO-WS-02 | Middle-left position of Table 2. | T2-L2 |
| EQ-016 | D-30 | Desktop 07 | BO-WS-02 | Lower-left position of Table 2. | T2-L3 |
| EQ-017 | D-30 | Desktop 08 | BO-WS-02 | Lower-right position of Table 2. | T2-R3 |

Tổng theo loại: 8 Desktop, 3 Laptop, 1 Mac mini, 1 iPad, 1 Printer, 1 Scanner, 1 TV Display và 1 Screen Sharing Device. Cần xác minh Desktop 01 (EQ-002) có phải màn hình nối với Mac mini 01 (EQ-001) hay một Desktop độc lập; mô hình mẫu hiện sử dụng biểu tượng Desktop theo chú giải của ảnh. Thiết bị chia sẻ màn hình cần xác minh model và phương thức kết nối. Khởi tạo Condition và Maintenance Need là Unknown; Assigned User để trống.

### 3.1 Office Map Positions

Office Map mô phỏng 18 vị trí chỉ định. Mỗi Table có 6 chỗ ngồi, 3 chỗ bên trái và 3 chỗ bên phải. Shared Equipment có một vị trí chung chứa nhiều thiết bị, gồm Printer 01 và Scanner 01. Bộ mẫu 17 thiết bị được đặt tại 14 vị trí; Mac mini 01 và Desktop 01 dùng chung Seat L1 của Table 2, iPad 01 và Laptop 02 dùng chung Seat L1 của Table 1. Các vị trí trống trên prototype cần xác nhận số lượng, điều kiện và vị trí thực tế trước khi sử dụng để bố trí thiết bị tại văn phòng.

| Location Code | Position IDs |
| --- | --- |
| BO-WS-01 | T1-L1, T1-R1, T1-L2, T1-R2, T1-L3, T1-R3 |
| BO-WS-02 | T2-L1, T2-R1, T2-L2, T2-R2, T2-L3, T2-R3 |
| BO-WS-00 | SH-01 |
| BO-MR-01 | MR-TV, MR-TABLE, MR-AUX |
| BO-ST-01 | ST-01 |
| BO-CR-01 | CR-01 |
| BO-CR-02 | Chỉ hiển thị khu vực cầu thang, không bố trí thiết bị. |
| BO-POOL | Vùng ngoài sơ đồ, không có Map Position. |

Map Position ID là trường tùy chọn và độc lập với Equipment Code. Một vị trí hoặc chỗ ngồi có thể liên kết nhiều thiết bị, phù hợp khi một nhân viên sử dụng đồng thời Desktop, Laptop, Mac mini hoặc iPad. IT có thể kéo thả thiết bị đến vị trí khác hoặc khu vực khác, hoặc chỉnh sửa/bỏ liên kết vị trí mà vẫn giữ nguyên tên, mã, người sử dụng và lịch sử thiết bị. Thiết bị đã có Location Code nhưng chưa được đặt trên sơ đồ vẫn hiển thị trong danh sách khu vực tương ứng.

Mỗi seat có tên hiển thị và tài khoản Employee được gán tùy chọn, độc lập với Map Position ID. Khi một seat đã gán Employee, thiết bị được thêm hoặc di chuyển vào seat tự động nhận Assigned User của seat. Khi thay đổi Employee của seat, hệ thống đồng bộ các thiết bị hiện có tại seat; khi bỏ gán hoặc chuyển thiết bị sang vị trí chưa gán Employee, thiết bị giữ thông tin người sử dụng hiện tại cho đến khi IT cập nhật. Tên seat có thể là tên nhân viên hoặc nhãn do IT tùy chỉnh.

Office Map hiển thị tối đa hai thẻ tại mỗi seat. Từ ba thiết bị, hiển thị icon trong lưới 2 × 2 với tối đa ba icon và ô `+N` khi có thiết bị còn lại. Meeting Room hiển thị một thẻ mỗi position; từ hai thiết bị hiển thị một icon và ô +N. Shared Equipment hiển thị tối đa ba thẻ và ô `+N` trên một hàng. Stairs Down chỉ hiển thị khu vực. Storage có một position, hiển thị tối đa ba icon; từ bốn thiết bị, hiển thị hai icon và ô `+N`. Rê chuột hoặc focus vào icon để xem chi tiết, chọn `+N` để mở danh sách thiết bị còn lại cạnh map và kéo thả trực tiếp. Vùng Unused equipment (BO-POOL) nằm dưới sơ đồ, chứa thiết bị không có vị trí và người được gán khi chuyển vào vùng này. Layout view đọc cùng dữ liệu phân bổ hiện tại, mô phỏng bàn làm việc và các khu vực, hỗ trợ xem chi tiết thiết bị. Edit map dùng để thêm và di chuyển thiết bị.

## 4. Support Request Classification

Nhóm yêu cầu được chọn theo vấn đề người dùng cần hỗ trợ. Một ticket có thể liên kết với một hồ sơ thiết bị cụ thể khi xác định được.

| Request Category | Ví dụ theo LayoutBO.png |
| --- | --- |
| Device Usage | Nhân viên cần hướng dẫn preview trên iPad 01 (EQ-003) tại Table 1 (BO-WS-01). |
| Hardware & Peripheral | Desktop 02 (EQ-011) tại Table 1 không hiển thị; Laptop 03 (EQ-008) tại Table 1 ngắt sạc liên tục. |
| Software & Application | Ứng dụng công việc trên Mac mini 01 (EQ-001) tại Table 2 không khởi chạy; Desktop 08 (EQ-017) cần cập nhật ứng dụng. |
| Network & Connectivity | Laptop 01 (EQ-004) tại Table 2 thường xuyên mất kết nối Wi-Fi. |
| Printing & Scanning | Lệnh in bị giữ tại Printer 01 (EQ-009) dùng chung (BO-WS-00); Scanner 01 (EQ-010) tại Shared Equipment không lưu được PDF. |
| Meeting & Presentation | Screen Sharing Device 01 (EQ-007) kết nối nhưng TV Display không hiển thị; TV Display 01 (EQ-006) báo No Signal trong Meeting Room. |
| Account & Access | Nhân viên tại Table 2 không đăng nhập được dịch vụ nội bộ, có thể gửi ticket mà chưa xác định thiết bị. |
| Other | Nhân viên cần IT khảo sát nhu cầu bố trí thiết bị tại Workspace, chưa xác định thiết bị liên quan. |

Với các yêu cầu liên quan đến phần mềm, tài khoản hoặc kết nối chung, trường thiết bị có thể để trống. Danh sách 12 request minh họa cùng trạng thái và mã tham chiếu được mô tả tại [F-02 – Sample Request Scenarios](../../01.Analysis/F-02_Submit_Support_Request.md#75-sample-request-scenarios).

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
| Must | Hướng dẫn sử dụng Desktop và khắc phục lỗi hiển thị tại Workspace. | D-30 |
| Must | Hướng dẫn sử dụng máy in dùng chung và kiểm tra lỗi in. | D-11 |
| Must | Hướng dẫn quét và lưu tài liệu từ Scanner tại Shared Equipment. | D-13 |

## 6. Equipment Record Information

| Field | Required | Description |
| --- | --- | --- |
| Equipment Code | Yes | Mã định danh duy nhất, ổn định, không phụ thuộc vào vị trí thiết bị. |
| Equipment Name | Yes | Tên hiển thị, mẫu theo loại thiết bị và số thứ tự, ví dụ Desktop 01. |
| Device Type | Yes | Loại thiết bị từ danh mục tại mục 2; nhóm thiết bị được suy ra từ loại. |
| Assigned User | No | Nhân viên đang sử dụng; để trống đối với thiết bị dùng chung hoặc chưa xác định. |
| Location | Yes | Mã khu vực sử dụng thiết bị trong văn phòng. |
| Location Note | No | Mô tả vị trí cụ thể, ví dụ cạnh bàn hoặc máy in dùng chung; có thể thay đổi khi thiết bị di chuyển. |
| Map Position ID | No | Vị trí chỉ định trong Office Map, thuộc Location Code tương ứng; một vị trí có thể chứa nhiều thiết bị. |
| Condition | Yes | Tình trạng sử dụng: Unknown, Operational, Issue Reported, Under Repair, hoặc Unavailable. |
| Maintenance Need | Yes | Unknown, Not Required hoặc Needs Maintenance. |
| Maintenance Note | Conditional | Lý do cần bảo trì và kết quả sau khi xử lý. |
| Last Maintenance Date | No | Ngày bảo trì gần nhất, nếu đã thực hiện. |

Lịch sử hỗ trợ được tra cứu từ các ticket liên kết qua Equipment Code. Thiết bị dùng chung như TV phòng họp hoặc Screen Share vẫn có thể được nhân viên chọn khi gửi yêu cầu hỗ trợ.

## 7. MVP Usage

- Sử dụng trước 17 hồ sơ thiết bị mẫu thuộc 8 loại xuất hiện trong sơ đồ tại mục 3 để kiểm thử quy trình hỗ trợ từ lúc tạo ticket đến khi xác nhận kết quả.
- Bổ sung thiết bị tham khảo vào dữ liệu thực tế sau khi xác nhận nhu cầu sử dụng.
- Áp dụng danh mục thiết bị và nhóm yêu cầu thống nhất cho ticket, Knowledge Base và Equipment Records.
- Quản lý danh sách, vị trí, tình trạng, nhu cầu bảo trì và kết quả xử lý thiết bị để phục vụ hỗ trợ IT.
