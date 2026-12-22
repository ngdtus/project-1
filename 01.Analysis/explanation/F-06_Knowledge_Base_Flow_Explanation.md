# F-06 – Giải thích luồng Knowledge Base

Nguồn: [F-06_Knowledge_Base.md](../F-06_Knowledge_Base.md).

## 1. Sơ đồ 5.1 – Tìm kiếm và đọc hướng dẫn

**Mục đích:** Nhân viên, kể cả Guest, tìm được cách sử dụng thiết bị hoặc xử lý sự cố thường gặp.

1. Người dùng mở Knowledge Base. Hệ thống tải danh sách bài Published. Nếu tải lỗi, người dùng có thể thử lại hoặc rời trang.
2. Hệ thống hiển thị danh sách hoặc trạng thái chưa có bài. Người dùng có thể tìm theo tiêu đề/nội dung, lọc theo nhóm vấn đề hoặc thiết bị.
3. Nếu không tìm thấy bài phù hợp, người dùng đổi hoặc xóa bộ lọc. Nếu tìm được, chọn bài để mở.
4. Hệ thống kiểm tra bài vẫn Published trước khi trả nội dung. Bài đã ẩn, chưa công bố hoặc không còn khả dụng sẽ không được hiển thị.
5. Người dùng đọc hướng dẫn và thử thao tác thực tế. Nếu vấn đề được giải quyết, luồng kết thúc.
6. Nếu vẫn cần hỗ trợ, người dùng có thể tạo ticket: Employee chuyển F-02, Guest chuyển F-10; IT quay về khu vực làm việc của mình.

**Ví dụ:** Nhân viên tìm Printer hoặc Scanner để đọc hướng dẫn sử dụng EQ-009 tại Shared Workspace hoặc EQ-010 tại Shared Equipment. Nếu chưa xử lý được sau khi đọc, mở Quick Support Request và chọn thiết bị tương ứng.

## 2. Sơ đồ 5.2 – Tạo, chỉnh sửa và công bố bài viết

1. IT mở chức năng quản lý bài viết. Hệ thống kiểm tra phiên và quyền IT Support.
2. IT chọn tạo bài mới hoặc mở bài đã có. Với bài hiện có, hệ thống tải nội dung và phiên bản hiện tại.
3. IT nhập tiêu đề, nhóm vấn đề, nội dung và loại thiết bị nếu có.
4. Nếu Cancel, quay lại mà không lưu thay đổi. Với bài mới/bài Draft, Save draft giúp lưu nội dung chưa sẵn sàng công bố. Bài hiện có có thể lưu cập nhật theo trạng thái hiện tại hoặc Publish/Update.
5. Hệ thống kiểm tra quyền, trường bắt buộc, mã tham chiếu và phiên bản. Nếu lỗi, hiển thị thông báo để IT chỉnh sửa hoặc tải nội dung mới.
6. Nếu hợp lệ, hệ thống lưu bài và hiển thị trạng thái công bố thực tế.

| Trạng thái | Người đọc được |
| --- | --- |
| Draft | Chỉ IT; nội dung đang soạn. |
| Published | Guest, Employee và IT. |
| Hidden | Chỉ IT; bài đã được đưa khỏi danh sách công khai. |

## 3. Sơ đồ 5.3 – Ẩn hoặc công bố lại bài

1. IT mở một bài viết và hệ thống kiểm tra quyền.
2. Nếu bài Published không còn phù hợp, IT chọn Hide. Nếu bài Draft/Hidden đã được rà soát, IT chọn Publish.
3. Hệ thống kiểm tra trạng thái, phiên bản hiện tại và hành động. Nếu có thay đổi đồng thời hoặc dữ liệu không hợp lệ, báo lỗi và yêu cầu tải lại.
4. Khi lưu thành công, hệ thống cập nhật trạng thái công bố và thời điểm thay đổi. Bài Hidden không còn xuất hiện trong tìm kiếm hoặc trang chi tiết công khai; bài Published xuất hiện khi người đọc tải lại.

**Ví dụ:** IT nhận thấy hướng dẫn Screen Share tại Meeting Room (EQ-007, BO-MR-01) không phù hợp với model đã xác minh. IT ẩn bài, cập nhật theo thiết bị đã xác minh và công bố lại.

## 4. Mối liên hệ giữa ba sơ đồ

| Sơ đồ | Vai trò |
| --- | --- |
| 5.1 | Nhân viên tự tra cứu nội dung đã công bố. |
| 5.2 | IT xây dựng và chỉnh sửa nội dung. |
| 5.3 | IT kiểm soát khả năng hiển thị của nội dung theo thời điểm. |
