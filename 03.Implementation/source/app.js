const $ = id => document.getElementById(id);
const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const badge = value => `<span class="badge ${safe(value.toLowerCase().replaceAll(' ', '-'))}">${safe(value)}</span>`;
const catalog = [{"id":"D-01","group":"Computer","section":"Computer","name":"Laptop","vi":"Máy tính xách tay","source":"Layout","support":"Hướng dẫn sử dụng, khởi động, hiệu năng, pin, sạc, kết nối mạng."},{"id":"D-02","group":"Computer","section":"Computer","name":"Mac mini","vi":"Máy tính Mac mini","source":"Layout","support":"Thiết lập máy, kết nối màn hình, bàn phím, chuột, ứng dụng và sự cố hệ điều hành."},{"id":"D-03","group":"Peripheral","section":"Peripheral","name":"Monitor","vi":"Màn hình máy tính rời","source":"Reference","support":"Chọn nguồn tín hiệu, cài đặt độ phân giải, lỗi hiển thị."},{"id":"D-04","group":"Peripheral","section":"Input \u0026 Audio","name":"Keyboard","vi":"Bàn phím","source":"Reference","support":"Ghép nối, cấu hình ngôn ngữ, lỗi phím."},{"id":"D-05","group":"Peripheral","section":"Input \u0026 Audio","name":"Mouse","vi":"Chuột","source":"Reference","support":"Ghép nối, lỗi con trỏ hoặc con lăn."},{"id":"D-06","group":"Peripheral","section":"Peripheral","name":"Docking Station / USB Hub","vi":"Đế kết nối / bộ chia USB","source":"Reference","support":"Kết nối màn hình và thiết bị ngoại vi."},{"id":"D-07","group":"Peripheral","section":"Input \u0026 Audio","name":"Webcam","vi":"Camera máy tính","source":"Reference","support":"Chọn camera, cấp quyền và lỗi hình ảnh."},{"id":"D-08","group":"Peripheral","section":"Input \u0026 Audio","name":"Headset / Microphone","vi":"Tai nghe / micro","source":"Reference","support":"Ghép nối, chọn thiết bị âm thanh, lỗi thu phát âm thanh."},{"id":"D-09","group":"Peripheral","section":"Power \u0026 Cabling","name":"Charger / Power Adapter","vi":"Bộ sạc / bộ nguồn","source":"Reference","support":"Sạc pin, cấp nguồn, lỗi kết nối."},{"id":"D-10","group":"Peripheral","section":"Peripheral","name":"External Storage","vi":"USB / ổ lưu trữ di động","source":"Reference","support":"Nhận diện thiết bị và truy cập tệp."},{"id":"D-11","group":"Printing \u0026 Scanning","section":"Printing \u0026 Scanning","name":"Printer","vi":"Máy in","source":"Layout","support":"Cài đặt máy in, lệnh in, kẹt giấy, kết nối."},{"id":"D-12","group":"Printing \u0026 Scanning","section":"Printing \u0026 Scanning","name":"Multifunction Printer (MFP)","vi":"Máy in đa chức năng","source":"Reference","support":"In, quét, sao chép và kết nối mạng."},{"id":"D-13","group":"Printing \u0026 Scanning","section":"Printing \u0026 Scanning","name":"Scanner","vi":"Máy quét","source":"Layout","support":"Thiết lập quét và lưu tệp."},{"id":"D-14","group":"Printing \u0026 Scanning","section":"Printing \u0026 Scanning","name":"Photocopier","vi":"Máy photocopy","source":"Reference","support":"Hướng dẫn sao chép và in qua mạng."},{"id":"D-15","group":"Printing \u0026 Scanning","section":"Printing \u0026 Scanning","name":"Label Printer","vi":"Máy in nhãn","source":"Reference","support":"Thiết lập mẫu nhãn và kết nối."},{"id":"D-16","group":"Meeting Equipment","section":"Meeting Equipment","name":"Projector","vi":"Máy chiếu","source":"Reference","support":"Kết nối và trình chiếu."},{"id":"D-17","group":"Meeting Equipment","section":"Meeting Equipment","name":"TV / Meeting Room Display","vi":"TV / màn hình phòng họp","source":"Layout","support":"Bật màn hình, chọn đầu vào, lỗi hiển thị và âm thanh."},{"id":"D-18","group":"Meeting Equipment","section":"Meeting Equipment","name":"Video Conferencing Camera","vi":"Camera hội nghị","source":"Reference","support":"Thiết lập cuộc họp, chọn camera và lỗi hình ảnh."},{"id":"D-19","group":"Meeting Equipment","section":"Meeting Equipment","name":"Conference Speakerphone","vi":"Loa và micro hội nghị","source":"Reference","support":"Chọn thiết bị âm thanh và lỗi thu phát."},{"id":"D-20","group":"Meeting Equipment","section":"Meeting Equipment","name":"IP Phone","vi":"Điện thoại IP","source":"Reference","support":"Cấu hình, lỗi cuộc gọi và kết nối."},{"id":"D-21","group":"Mobile Device","section":"Mobile Device","name":"Tablet / iPad","vi":"Máy tính bảng (iPad)","source":"Layout","support":"Preview nội dung, kết nối Wi-Fi, ứng dụng, hiển thị và đồng bộ."},{"id":"D-22","group":"Network Equipment","section":"Network Equipment","name":"Wi-Fi Access Point","vi":"Điểm truy cập Wi-Fi","source":"Reference","support":"Tín hiệu yếu, mất hoặc gián đoạn kết nối."},{"id":"D-23","group":"Network Equipment","section":"Network Equipment","name":"Router","vi":"Bộ định tuyến","source":"Reference","support":"Sự cố kết nối Internet và mạng nội bộ."},{"id":"D-24","group":"Network Equipment","section":"Network Equipment","name":"Network Switch","vi":"Bộ chuyển mạch","source":"Reference","support":"Mất kết nối mạng có dây."},{"id":"D-25","group":"Network Equipment","section":"Network Equipment","name":"Network Adapter","vi":"Bộ chuyển đổi mạng","source":"Reference","support":"Lỗi nhận diện Ethernet hoặc Wi-Fi."},{"id":"D-26","group":"Peripheral","section":"Power \u0026 Cabling","name":"Connection Cable","vi":"Cáp HDMI, USB-C, Ethernet","source":"Reference","support":"Kiểm tra kết nối, lỗi tín hiệu và tương thích."},{"id":"D-27","group":"Peripheral","section":"Power \u0026 Cabling","name":"UPS","vi":"Bộ lưu điện","source":"Reference","support":"Cảnh báo nguồn và gián đoạn cấp điện cho thiết bị."},{"id":"D-28","group":"Meeting Equipment","section":"Meeting Equipment","name":"Screen Sharing Device","vi":"Thiết bị chia sẻ màn hình","source":"Layout","support":"Hướng dẫn kết nối, chia sẻ hoặc dừng chia sẻ màn hình, lỗi trình chiếu."},{"id":"D-29","group":"Mobile Device","section":"Mobile Device","name":"Company Smartphone","vi":"Điện thoại công ty","source":"Reference","support":"Kết nối Wi-Fi và cấu hình ứng dụng công việc."},{"id":"D-30","group":"Computer","section":"Computer","name":"Desktop","vi":"Máy tính để bàn / trạm làm việc","source":"Illustrated","support":"Hỗ trợ khởi động, kết nối màn hình, thiết bị ngoại vi, mạng và ứng dụng."}];
const previousLayoutNames = {"EQ-001":"Mac mini - Table 2","EQ-002":"Desktop - Table 2 (Upper left)","EQ-003":"iPad - Table 1","EQ-004":"Laptop - Table 2 (Middle right)","EQ-005":"Laptop - Table 1 (Upper left)","EQ-006":"TV Display - Meeting Room","EQ-007":"Screen Sharing Device - Meeting Room","EQ-008":"Laptop - Table 1 (Lower right)","EQ-009":"Printer - Shared Workspace","EQ-010":"Scanner - Table 2","EQ-011":"Desktop - Table 1 (Upper right)","EQ-012":"Desktop - Table 1 (Middle left)","EQ-013":"Desktop - Table 1 (Lower left)","EQ-014":"Desktop - Table 2 (Upper right)","EQ-015":"Desktop - Table 2 (Middle left)","EQ-016":"Desktop - Table 2 (Lower left)","EQ-017":"Desktop - Table 2 (Lower right)"};
const initialEquipment = [["EQ-001","Mac mini 01","BO-WS-02","Unknown","Unknown","D-02","","","","Upper section of Table 2, beside Desktop 01."],["EQ-002","Desktop 01","BO-WS-02","Unknown","Unknown","D-30","","","","Upper-left position of Table 2, beside Mac mini 01."],["EQ-003","iPad 01","BO-WS-01","Unknown","Unknown","D-21","","","","Upper section of Table 1."],["EQ-004","Laptop 01","BO-WS-02","Unknown","Unknown","D-01","","","","Middle-right position of Table 2."],["EQ-005","Laptop 02","BO-WS-01","Unknown","Unknown","D-01","","","","Upper-left position of Table 1."],["EQ-006","TV Display 01","BO-MR-01","Unknown","Unknown","D-17","","","","Wall-mounted display in the meeting room."],["EQ-007","Screen Sharing Device 01","BO-MR-01","Unknown","Unknown","D-28","","","","On the meeting table."],["EQ-008","Laptop 03","BO-WS-01","Unknown","Unknown","D-01","","","","Lower-right position of Table 1."],["EQ-009","Printer 01","BO-WS-00","Unknown","Unknown","D-11","","","","Between Table 1 and Table 2 near the lower wall."],["EQ-010","Scanner 01","BO-WS-00","Unknown","Unknown","D-13","","","","Shared equipment area."],["EQ-011","Desktop 02","BO-WS-01","Unknown","Unknown","D-30","","","","Upper-right position of Table 1."],["EQ-012","Desktop 03","BO-WS-01","Unknown","Unknown","D-30","","","","Middle-left position of Table 1."],["EQ-013","Desktop 04","BO-WS-01","Unknown","Unknown","D-30","","","","Lower-left position of Table 1."],["EQ-014","Desktop 05","BO-WS-02","Unknown","Unknown","D-30","","","","Upper-right position of Table 2."],["EQ-015","Desktop 06","BO-WS-02","Unknown","Unknown","D-30","","","","Middle-left position of Table 2."],["EQ-016","Desktop 07","BO-WS-02","Unknown","Unknown","D-30","","","","Lower-left position of Table 2."],["EQ-017","Desktop 08","BO-WS-02","Unknown","Unknown","D-30","","","","Lower-right position of Table 2."]];
const officePositions=[
  {id:'MR-TV',location:'BO-MR-01',label:'TV wall',seeds:['EQ-006']},
  {id:'MR-TABLE',location:'BO-MR-01',label:'Meeting table',seeds:['EQ-007']},
  {id:'MR-AUX',location:'BO-MR-01',label:'Auxiliary position'},
  {id:'T2-L1',location:'BO-WS-02',label:'Seat L1',kind:'seat',seeds:['EQ-002','EQ-001']},
  {id:'T2-R1',location:'BO-WS-02',label:'Seat R1',kind:'seat',seeds:['EQ-014']},
  {id:'T2-L2',location:'BO-WS-02',label:'Seat L2',kind:'seat',seeds:['EQ-015']},
  {id:'T2-R2',location:'BO-WS-02',label:'Seat R2',kind:'seat',seeds:['EQ-004']},
  {id:'T2-L3',location:'BO-WS-02',label:'Seat L3',kind:'seat',seeds:['EQ-016']},
  {id:'T2-R3',location:'BO-WS-02',label:'Seat R3',kind:'seat',seeds:['EQ-017']},
  {id:'T1-L1',location:'BO-WS-01',label:'Seat L1',kind:'seat',seeds:['EQ-005','EQ-003']},
  {id:'T1-R1',location:'BO-WS-01',label:'Seat R1',kind:'seat',seeds:['EQ-011']},
  {id:'T1-L2',location:'BO-WS-01',label:'Seat L2',kind:'seat',seeds:['EQ-012']},
  {id:'T1-R2',location:'BO-WS-01',label:'Seat R2',kind:'seat'},
  {id:'T1-L3',location:'BO-WS-01',label:'Seat L3',kind:'seat',seeds:['EQ-013']},
  {id:'T1-R3',location:'BO-WS-01',label:'Seat R3',kind:'seat',seeds:['EQ-008']},
  {id:'SH-01',location:'BO-WS-00',label:'Shared devices',seeds:['EQ-009','EQ-010']},
  {id:'ST-01',location:'BO-ST-01',label:'Storage equipment'},
  {id:'CR-01',location:'BO-CR-01',label:'Corridor equipment position'}
];
initialEquipment.forEach(d=>{d[10]=officePositions.find(position=>position.seeds?.includes(d[0]))?.id||'';});
const devices=initialEquipment.map(d=>[...d]);
let seatSettings={};
const requestExamples = [
  {
    exampleKey:'layout-desktop-display',id:'IT-1039',title:'Desktop display settings',category:'Hardware & Peripheral',
    device:'EQ-002',status:'Closed',priority:'Low',name:'Demo Employee',type:'Employee',owner:'demo.employee',
    description:'Desktop 01 (EQ-002) needs its display resolution checked. Illustrated location: Table 2 (BO-WS-02), beside Mac mini 01.',
    resolution:'Checked the display connection and adjusted the resolution to the supported setting.',
    feedback:'The display is clear and working normally.',guideTitle:'Use a desktop at the workspace'
  },
  {
    exampleKey:'layout-ipad-preview',id:'IT-1040',title:'iPad preview setup',category:'Device Usage',
    device:'EQ-003',status:'Resolved',priority:'Low',name:'Demo Employee',type:'Employee',owner:'demo.employee',
    description:'iPad 01 (EQ-003) needs help opening preview content and checking playback. Location: Table 1 (BO-WS-01).',
    resolution:'Connected the iPad to the office Wi-Fi and checked the preview application. Please confirm playback.',
    guideTitle:'Use iPad for preview'
  },
  {
    exampleKey:'layout-laptop-wifi',id:'IT-1041',title:'Laptop cannot connect to Wi-Fi',category:'Network & Connectivity',
    device:'EQ-004',status:'Open',priority:'Unclassified',name:'Demo Employee',type:'Employee',owner:'demo.employee',
    description:'Laptop 01 (EQ-004) repeatedly disconnects from the office Wi-Fi during work. Location: Table 2 (BO-WS-02).'
  },
  {
    exampleKey:'layout-screen-share',id:'IT-1042',title:'Screen sharing not working',category:'Meeting & Presentation',
    device:'EQ-007',status:'In Progress',priority:'High',name:'Minh Tran',type:'Guest',code:'DEMO-7K4P',
    description:'Screen Sharing Device 01 (EQ-007) connects to the laptop, but TV Display 01 shows no shared content. Location: Meeting Room (BO-MR-01).',
    guideTitle:'Share your screen in the meeting room',comment:'IT requested a check of the selected TV input before the next meeting.'
  },
  {
    exampleKey:'layout-printer-queue',id:'IT-1043',title:'Shared printer queue is stuck',category:'Printing & Scanning',
    device:'EQ-009',status:'Open',priority:'Unclassified',name:'Demo Employee',type:'Employee',owner:'demo.employee',
    description:'Print jobs sent to Printer 01 (EQ-009) remain in the queue and no pages print. Location: Shared Workspace (BO-WS-00).'
  },
  {
    exampleKey:'layout-scanner-pdf',id:'IT-1044',title:'Scanner cannot save PDF',category:'Printing & Scanning',
    device:'EQ-010',status:'Resolved',priority:'Medium',name:'An Nguyen',type:'Guest',code:'DEMO-SC4N',
    description:'Scanner 01 (EQ-010) previews the scanned document but fails when saving the PDF. Location: Shared Equipment (BO-WS-00).',
    resolution:'Checked the scanning application and selected an approved writable folder. A test scan saved successfully. Please confirm.',
    guideTitle:'Scan documents with the shared scanner'
  },
  {
    exampleKey:'layout-desktop-blank',id:'IT-1045',title:'Desktop screen is blank',category:'Hardware & Peripheral',
    device:'EQ-011',status:'In Progress',priority:'High',name:'Demo Employee',type:'Employee',owner:'demo.employee',
    description:'Desktop 02 (EQ-011) shows a blank screen although the power indicator is on. Location: Table 1 (BO-WS-01).',
    guideTitle:'Use a desktop at the workspace',comment:'IT is checking the display connection and power state.'
  },
  {
    exampleKey:'layout-mac-app',id:'IT-1046',title:'Mac mini cannot launch the work app',category:'Software & Application',
    device:'EQ-001',status:'Resolved',priority:'Medium',name:'Second Employee',type:'Employee',owner:'demo.employee2',
    description:'The approved work application on Mac mini 01 (EQ-001) closes immediately when opened. Location: Table 2 (BO-WS-02).',
    resolution:'Checked the application version and restarted the approved application. It opened successfully during the test.',
    guideTitle:'Getting started with your Mac mini'
  },
  {
    exampleKey:'layout-tv-input',id:'IT-1047',title:'Meeting room TV shows no input',category:'Meeting & Presentation',
    device:'EQ-006',status:'Open',priority:'Unclassified',name:'Linh Pham',type:'Guest',code:'DEMO-TV01',
    description:'TV Display 01 (EQ-006) displays No Signal before a scheduled meeting. Location: Meeting Room (BO-MR-01).'
  },
  {
    exampleKey:'layout-laptop-charging',id:'IT-1048',title:'Laptop charging is intermittent',category:'Hardware & Peripheral',
    device:'EQ-008',status:'In Progress',priority:'Medium',name:'Demo Employee',type:'Employee',owner:'demo.employee',
    description:'Laptop 03 (EQ-008) stops charging intermittently while its adapter is connected. Location: Table 1 (BO-WS-01).',
    comment:'IT is checking the approved power adapter and connection before deciding whether maintenance is required.'
  },
  {
    exampleKey:'layout-account-access',id:'IT-1049',title:'Cannot sign in to the internal work service',category:'Account & Access',
    device:'',status:'Open',priority:'Unclassified',name:'Second Employee',type:'Employee',owner:'demo.employee2',
    description:'An employee working at Table 2 cannot access an internal service. No specific equipment fault has been identified.'
  },
  {
    exampleKey:'layout-desktop-update',id:'IT-1050',title:'Desktop application update assistance',category:'Software & Application',
    device:'EQ-017',status:'Closed',priority:'Low',name:'Demo Employee',type:'Employee',owner:'demo.employee',
    description:'Help updating the approved work application on Desktop 08 (EQ-017). Location: Table 2 (BO-WS-02).',
    resolution:'Updated the approved application and checked that it launches successfully.',
    feedback:'The application works after the update.'
  }
];
const tickets=[];
const guides = [
 ['Device Usage','Getting started with your Mac mini','Connect your monitor, keyboard and mouse.','1. Connect the Mac mini to its power supply and monitor.\n2. Connect the keyboard and mouse using the approved cable or Bluetooth connection.\n3. Power on the Mac mini and wait for the login screen.\n4. Open display settings and select the display and resolution appropriate for your setup.\n5. If the monitor or input devices are not detected, check their power and connections, then contact IT.'],
 ['Meeting & Presentation','Share your screen in the meeting room','Connect a laptop to the meeting room display.','1. Turn on the meeting room display and screen sharing device.\n2. Select the input designated for screen sharing.\n3. On your laptop, follow the pairing instructions shown on the meeting room device.\n4. Check that the shared screen is visible before starting the meeting.\n5. When finished, stop sharing from your laptop and return the display to its previous input.'],
 ['Device Usage','Use iPad for preview','Set up and open preview content.','1. Connect the iPad to the office Wi-Fi.\n2. Open the approved preview application.\n3. Load the content to preview and verify that the display orientation and playback are correct.\n4. If content does not load, check the Wi-Fi connection and reopen the application. Contact IT if access is unavailable.'],
 ['Network & Connectivity','Troubleshoot Wi-Fi connection','Quick checks for common connectivity problems.','1. Verify that Wi-Fi is enabled and airplane mode is off.\n2. Select the approved office network and check the connection indicator.\n3. Disconnect and reconnect to that network.\n4. Check whether other approved devices can connect.\n5. If the issue continues, submit a support request with the device code, location and symptoms.']
];
const categories=['Device Usage','Hardware & Peripheral','Software & Application','Network & Connectivity','Printing & Scanning','Meeting & Presentation','Account & Access','Other'];
const iconPaths = {
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5-5 5-2-2-6 6"/>',
  collapse: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m8-11-3 3 3 3"/>',
  expand: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m4-11 3 3-3 3"/>',
  printer: '<path d="M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6zM18 12h1"/>',
  video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-4v12l-5-4"/>',
  mobile: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  location: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  edit: '<path d="m14 5 5 5M4 20l4-1 12-12a2.8 2.8 0 0 0-4-4L4 15z"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  submit: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 11v7M8.5 14.5h7"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  tickets: '<path d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01"/><rect x="2.5" y="3" width="19" height="18" rx="2"/>',
  support: '<path d="M3 14v-2a9 9 0 0 1 18 0v2M3 14v3a2 2 0 0 0 2 2h2v-7H5a2 2 0 0 0-2 2Zm18 0v3a2 2 0 0 1-2 2h-2v-7h2a2 2 0 0 1 2 2ZM17 19a4 4 0 0 1-4 3h-2"/>',
  equipment: '<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M12 16v5M8 21h8"/>',
  book: '<path d="M12 7c-3-3-6-4-9-3v15c3-1 6 0 9 2 3-2 6-3 9-2V4c-3-1-6 0-9 3Zm0 0v14"/>',
  login: '<path d="M13 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6M3 12h12m-4-4 4 4-4 4"/>',
  logout: '<path d="M11 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6m10-9H9m8-4 4 4-4 4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  wifi: '<path d="M3 9a14 14 0 0 1 18 0M6 12.5a9.5 9.5 0 0 1 12 0M9 16a4.5 4.5 0 0 1 6 0"/><circle cx="12" cy="20" r=".8" fill="currentColor" stroke="none"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  laptop: '<rect x="4" y="3" width="16" height="13" rx="2"/><path d="M4 16 2 20a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1l-2-4M10 18h4"/>',
  wrench: '<path d="M14 6a5 5 0 0 0-6.5 6.5L3 17a2.8 2.8 0 0 0 4 4l4.5-4.5A5 5 0 0 0 18 10l-3 2-3-3 2-3Z"/>'
};
function icon(name, className='') {
  return `<svg class="ui-icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]||''}</svg>`;
}
const menus={
  guest:[['home','home','Overview'],['submit','submit','Quick Support'],['track','search','Track Request'],['knowledge','book','IT Guides'],['login','login','Login']],
  employee:[['home','home','Overview'],['submit','submit','Submit Request'],['tickets','tickets','My Requests'],['knowledge','book','IT Guides']],
  it:[['home','dashboard','Dashboard'],['tickets','support','Support Requests'],['equipment','equipment','Equipment Management'],['map','map','Office Map'],['catalog','book','Device Catalog'],['maintenance','wrench','Maintenance'],['knowledge','book','IT Guides']]
};
function equipmentTabs(){
  return `<nav class="equipment-tabs" aria-label="Equipment management">${[['equipment','equipment','Equipment List'],['map','map','Office Map'],['catalog','book','Device Catalog'],['maintenance','wrench','Maintenance']].map(([id,mark,title])=>`<button type="button" data-go="${id}" ${page===id?'aria-current="page" class="active"':''}>${icon(mark)}${title}</button>`).join('')}</nav>`;
}
function navigationMarkup(items){
  const activePage=['map','catalog','maintenance'].includes(page)?'equipment':page;
  const item=m=>`<button class="${activePage===m[0]?'active':''}" data-go="${m[0]}" aria-label="${safe(m[2])}" title="${safe(m[2])}" ${activePage===m[0]?'aria-current="page"':''}><span class="nav-icon">${icon(m[1])}</span><span class="nav-label">${safe(m[2])}</span></button>`;
  const overviewItem=items.find(m=>m[0]==='home');
  const guideItem=items.find(m=>m[0]==='knowledge');
  const otherItems=items.filter(m=>!['home','map','catalog','maintenance','knowledge','login'].includes(m[0]));
  return item(overviewItem)+otherItems.map(item).join('')+`<div class="guide-nav">${item(guideItem)}</div>`;
}
let role='guest', page='home', account=null, expires=0, guestAccess=null, failures=0, blockedUntil=0, trackFailures=0, trackBlockedUntil=0;
let sidebarCollapsed=false;
let dashboardLoadedAt=null;
try{sidebarCollapsed=localStorage.getItem('ikigai-sidebar-collapsed')==='true';}catch{}
function updateSidebar(persist=false){
  const shell=$('app-shell');
  const button=$('sidebar-toggle');
  shell.classList.toggle('sidebar-collapsed',sidebarCollapsed);
  const label=sidebarCollapsed?'Expand navigation':'Collapse navigation';
  button.innerHTML=icon(sidebarCollapsed?'expand':'collapse');
  button.setAttribute('aria-expanded',String(!sidebarCollapsed));
  button.setAttribute('aria-label',label);
  button.title=label;
  if(persist){try{localStorage.setItem('ikigai-sidebar-collapsed',String(sidebarCollapsed));}catch{}}
}
function toast(message){
  const target=$('modal').open&&$('modal-feedback')?$('modal-feedback'):$('toast');
  target.textContent=message;target.classList.add('show');setTimeout(()=>target.classList.remove('show'),2200);
}
function modal(html){$('modal-content').innerHTML=html;if($('modal-feedback')){$('modal-feedback').textContent='';$('modal-feedback').classList.remove('show');}if(!$('modal').open)$('modal').showModal();}
function navigate(next){
  guestAccess=null;clearMapDrag();resetDraftAttachments();listPage=1;
  page=next==='track'&&role!=='guest'?'tickets':next;
  const loaded=loadSavedData();
  if(loaded&&role==='it'&&page==='home')dashboardLoadedAt=new Date();
  render();window.scrollTo(0,0);
  if(!loaded)toast('Unable to load saved data. Showing the last available records.');
}
function heading(title,subtitle,action=''){return `<div class="page-head"><div><h1>${title}</h1><p class="sub">${subtitle}</p></div>${action}</div>`;}
function action(iconName,title,body,target,label){return `<article class="card action-card"><span class="tile-icon">${icon(iconName)}</span><h3>${title}</h3><p>${body}</p><button class="secondary" data-go="${target}">${label} ${icon("arrow")}</button></article>`;}
const accounts = [
 {username:'demo.employee',password:'Demo123!',name:'Demo Employee',role:'employee'},
 {username:'demo.employee2',password:'Demo123!',name:'Second Employee',role:'employee'},
 {username:'demo.it',password:'Demo123!',name:'IT Support',role:'it'}
];
const statuses=['Open','In Progress','Resolved','Closed'];
const priorities=['Unclassified','Low','Medium','High','Urgent'];
const conditions=['Unknown','Operational','Issue Reported','Under Repair','Unavailable'];
const maintenance=['Unknown','Not Required','Needs Maintenance'];
const locations=['BO-WS-01','BO-WS-02','BO-WS-00','BO-MR-01','BO-ST-01','BO-CR-01','BO-POOL'];
const deviceSections=[...new Set(catalog.map(c=>c.section))];
const locationNames={
  'BO-WS-01':'Workspace · Table 1 (Right)',
  'BO-WS-02':'Workspace · Table 2 (Left)',
  'BO-WS-00':'Workspace · Shared Equipment',
  'BO-MR-01':'Meeting Room',
  'BO-ST-01':'Storage',
  'BO-CR-01':'Corridor',
  'BO-CR-02':'Stairs Down',
  'BO-POOL':'Unused equipment',
  'BO-REVIEW':'Location needs review'
};
function deviceSymbol(type){
  return ({Computer:'laptop',Peripheral:'equipment','Input & Audio':'support','Power & Cabling':'wrench','Printing & Scanning':'printer','Meeting Equipment':'video','Mobile Device':'mobile','Network Equipment':'wifi'})[type?.section]||'equipment';
}
function typeOptions(current='',empty=false){
  return (empty?'<option value="">Choose device type</option>':'')+deviceSections.map(section=>`<optgroup label="${safe(section)}">${catalog.filter(c=>c.section===section).map(c=>`<option value="${c.id}" ${c.id===current?'selected':''}>${safe(c.name)}</option>`).join('')}</optgroup>`).join('');
}
function locationOptions(current=''){
  return '<option value="">Choose location</option>'+locations.map(code=>`<option value="${code}" ${code===current?'selected':''}>${safe(locationNames[code]+' · '+code)}</option>`).join('');
}
function mapDevicesAt(position){
  return devices.filter(d=>d[10]===position.id&&d[2]===position.location);
}
function seatEmployee(position){
  if(position?.kind!=='seat')return null;
  const username=seatSettings[position.id]?.employee;
  return accounts.find(a=>a.role==='employee'&&a.username===username)||null;
}
function seatDisplayName(position){
  if(position?.kind!=='seat')return position?.label||'';
  return seatSettings[position.id]?.name||seatEmployee(position)?.name||position.label;
}
function mapPositionLabel(position){
  const name=seatDisplayName(position);
  return name&&name!==position?.label?name+' · '+position.label:name;
}
function mapPositionOptions(location,selected=''){
  return '<option value="">No map position</option>'+officePositions.filter(p=>p.location===location).map(p=>{
    const count=mapDevicesAt(p).length;
    return `<option value="${safe(p.id)}" ${selected===p.id?'selected':''}>${safe(mapPositionLabel(p))}${count?' ('+count+' equipment)':''}</option>`;
  }).join('');
}
let selectedMapLocation='BO-WS-01';
function mapDeviceMarker(device,position,compact=false,editable=true){
  const type=catalog.find(c=>c.id===device[5]);
  const owner=accounts.find(a=>a.username===device[6]);
  const tipId='map-tip-'+device[0];
  return `<div class="map-slot-wrap"><button type="button" ${editable?`draggable="true" data-drag-device="${safe(device[0])}"`:""} class="map-slot map-slot-occupied ${compact?'map-slot-compact':''} ${device[4]==='Needs Maintenance'?'map-slot-attention':''}" data-device="${safe(device[0])}" aria-label="View ${safe(device[1]+' · '+device[0])}" aria-describedby="${safe(tipId)}">
    <span class="map-slot-top">${icon(deviceSymbol(type))}<span class="map-device-dot"></span></span>
    ${compact?'':`<strong>${safe(device[1])}</strong><small>${safe(device[0])}</small>`}
  </button><div class="map-tooltip" id="${safe(tipId)}" role="tooltip">
    <strong>${safe(device[1])}</strong><span class="map-tip-code">${safe(device[0])} · ${safe(type?.name||'Equipment')}</span>
    <dl><div><dt>Location</dt><dd>${safe(locationNames[device[2]]||device[2])}</dd></div><div><dt>Position</dt><dd>${safe(mapPositionLabel(position))}</dd></div>
      <div><dt>Assigned to</dt><dd>${safe(owner?.name||'Unassigned')}</dd></div><div><dt>Condition</dt><dd>${badge(device[3])}</dd></div><div><dt>Maintenance</dt><dd>${badge(device[4])}</dd></div></dl>
    ${device[9]?'<p class="map-tip-note">'+safe(device[9])+'</p>':''}
  </div></div>`;
}
function mapVisibleCount(position,count){
  if(position.location==="BO-MR-01")return Math.min(count,1);
  if(position.location==="BO-ST-01"&&count>3)return 2;
  if(position.kind==="seat"||position.location==="BO-WS-00")return Math.min(count,3);
  return count;
}
function mapSlot(position){
  const records=mapDevicesAt(position);
  const isSeat=position.kind==='seat';
  const employee=seatEmployee(position);
  const name=seatDisplayName(position);
  const owners=[...new Set(records.filter(d=>d[6]).map(d=>accounts.find(a=>a.username===d[6])?.name).filter(Boolean))];
  const ownerSummary=employee?(name===employee.name?position.label:position.label+' · '+employee.name):
    (name!==position.label?position.label:(owners.length===1?owners[0]:owners.length>1?owners.length+' assignees':''));
  const isStorage=position.location==="BO-ST-01";
  const isMeeting=position.location==="BO-MR-01";
  const compact=isStorage||(isSeat&&records.length>2)||(isMeeting&&records.length>1);
  const visible=records.slice(0,mapVisibleCount(position,records.length));
  const remaining=records.length-visible.length;
  const layout=isStorage?"map-storage-compact":isSeat&&compact?"map-seat-compact":isMeeting&&compact?"map-meeting-compact":"";
  return `<section class="map-position ${isSeat?'map-seat':''} ${records.length?'has-equipment':'is-empty'}" data-drop-position="${safe(position.id)}" data-drop-location="${safe(position.location)}">
    <div class="map-position-heading"><div><strong title="${safe(name)}">${safe(name)}</strong>${ownerSummary?'<small title="'+safe(ownerSummary)+'">'+safe(ownerSummary)+'</small>':''}</div><div class="map-position-actions">
      ${isSeat?`<button type="button" class="map-position-add map-seat-edit" data-edit-seat="${safe(position.id)}" aria-label="Edit ${safe(position.label)}" title="Edit seat">${icon('edit')}</button>`:''}
      <button type="button" class="map-position-add" data-map-position="${safe(position.id)}" aria-label="Add equipment at ${safe(locationNames[position.location]+' · '+mapPositionLabel(position))}" title="Add equipment">${icon('plus')}</button></div></div>
    <div class="map-position-devices ${layout}">${visible.map(d=>mapDeviceMarker(d,position,compact)).join('')||'<span class="map-drop-placeholder">Drop equipment here</span>'}
      ${remaining>0?`<button type="button" class="map-seat-overflow" data-map-overflow="${safe(position.id)}" aria-label="View ${remaining} additional ${remaining===1?'device':'devices'}" title="View additional devices">+${remaining}</button>`:''}</div>
  </section>`;
}
function seatForm(position){
  if(!position||position.kind!=='seat')return;
  const employee=seatEmployee(position);
  const current=seatSettings[position.id]||{};
  modal(`<h2>Edit seat</h2><p class="sub">${safe(locationNames[position.location])} · ${safe(position.label)}</p><form id="seat-form" data-id="${safe(position.id)}" data-version="${safe(JSON.stringify(current))}">
    <label class="field">Seat name (optional)<input name="seatName" id="seat-name" maxlength="60" value="${safe(current.name||employee?.name||'')}" data-suggested-name="${safe(employee?.name||'')}" placeholder="${safe(position.label)}"></label>
    <label class="field">Assigned employee<select name="employee" id="seat-employee"><option value="">No employee assigned</option>${accounts.filter(a=>a.role==='employee').map(a=>`<option value="${safe(a.username)}" ${a.username===employee?.username?'selected':''}>${safe(a.name+' · '+a.username)}</option>`).join('')}</select></label>
    <p class="notice">Assign an employee to automatically assign all equipment at this seat and equipment subsequently moved or added here. Clearing the seat assignment keeps existing device assignees.</p>
    ${submit('Save seat')}</form>`);
}
function showMapOverflow(positionId,anchor){
  const position=officePositions.find(p=>p.id===positionId);
  if(!position||role!=='it'||page!=='map')return;
  const allRecords=mapDevicesAt(position);
  const visibleCount=mapVisibleCount(position,allRecords.length);
  const records=allRecords.slice(visibleCount);
  if(!records.length)return;
  const inspector=$('map-inspector');
  if(anchor){
    const shell=anchor.closest('.office-map-shell');
    const rect=anchor.getBoundingClientRect();
    const offset=Math.max(0,rect.top-shell.getBoundingClientRect().top);
    inspector.classList.add('map-overflow-aligned');
    inspector.style.setProperty('--overflow-offset',offset+'px');
    inspector.style.setProperty('--overflow-top',Math.max(8,Math.min(rect.top,window.innerHeight-260))+'px');
  }
  inspector.innerHTML=`<aside class="card map-inspector" aria-label="Additional equipment"><div class="section-head"><h2>${safe(seatDisplayName(position))}</h2><button class="secondary" data-map-location="${safe(position.location)}">Back</button></div><p class="sub">${records.length} additional ${records.length===1?'device':'devices'}. Drag any device to another position or Unused equipment.</p><div class="map-inspector-records seat-overflow-records">${records.map(d=>mapInspectorRecord(d,officePositions)).join('')}</div></aside>`;
}
function mapZoneHeader(code,title){
  const count=devices.filter(d=>d[2]===code).length;
  return `<button type="button" class="map-zone-header ${selectedMapLocation===code?'selected':''}" data-map-location="${safe(code)}" aria-pressed="${selectedMapLocation===code}"><span>${safe(title)}</span><small>${count} ${count===1?'device':'devices'}</small></button>`;
}
function mapZoneSlots(code,kind=''){
  return officePositions.filter(p=>p.location===code&&(!kind||p.kind===kind)).map(mapSlot).join('');
}
function mapWorktable(code,title){
  return `<section class="map-table" data-drop-location="${safe(code)}">${mapZoneHeader(code,title)}
    <div class="map-table-seats"><div class="map-seat-side"><span>Left side</span></div><div class="map-seat-side"><span>Right side</span></div>${mapZoneSlots(code,'seat')}</div>
    </section>`;
}
function mapInspectorRecord(d,positions){
  const pos=positions.find(p=>p.id===d[10]&&p.location===d[2]);
  const owner=accounts.find(a=>a.username===d[6]);
  return `<div class="map-record" draggable="true" data-drag-device="${safe(d[0])}"><button class="ticket-link" data-device="${safe(d[0])}">${safe(d[1])}</button><span class="record-code">${safe(d[0])} · ${safe(owner?.name||'Unassigned')}</span><span class="map-record-position">${safe(pos?mapPositionLabel(pos):'Not placed on map')}</span><button class="secondary" data-edit-device="${safe(d[0])}" aria-label="Edit ${safe(d[1])}">${icon('edit')} ${pos?'Edit':'Place'}</button></div>`;
}
function mapInspector(){
  const code=selectedMapLocation;
  const records=devices.filter(d=>d[2]===code);
  const positions=officePositions.filter(p=>p.location===code);
  const placed=records.filter(d=>positions.some(p=>p.id===d[10])).length;
  const empty=positions.filter(p=>mapDevicesAt(p).length===0).length;
  const unplacedElsewhere=devices.filter(d=>d[2]!==code&&d[2]!=="BO-POOL"&&!officePositions.some(p=>p.id===d[10]&&p.location===d[2]));
  return `<aside class="card map-inspector" aria-label="Selected location">
    <div class="section-head"><h2>Location details</h2></div>
    <label class="filter-field"><span>Location</span><select id="map-location-select">${[...locations,...(devices.some(d=>d[2]==='BO-REVIEW')?['BO-REVIEW']:[])].map(l=>`<option value="${l}" ${l===code?'selected':''}>${safe(locationNames[l])}</option>`).join('')}</select></label>
    <div class="map-location-summary"><p class="record-code">${safe(code)}</p><h3>${safe(locationNames[code]||code)}</h3><p class="sub">${records.length} equipment · ${placed} on map · ${empty} empty positions</p></div>
    ${locations.includes(code)?`<button class="primary map-add-zone" data-add-location="${safe(code)}">${icon('plus')} Add equipment</button>`:''}
    <div class="map-inspector-records">${records.map(d=>mapInspectorRecord(d,positions)).join('')||'<p class="sub">No equipment registered here.</p>'}</div>
    ${unplacedElsewhere.length?`<div class="map-unplaced"><h3>Unplaced in other locations (${unplacedElsewhere.length})</h3><p class="sub">Drag equipment onto a seat or area.</p><div class="map-inspector-records">${unplacedElsewhere.map(d=>mapInspectorRecord(d,officePositions)).join('')}</div></div>`:''}
  </aside>`;
}
let officeMapView='edit';
function renderedMapPosition(position){
  const records=mapDevicesAt(position);
  return `<div class="rendered-position ${position.kind==='seat'?'rendered-seat':''}"><span class="rendered-position-label">${safe(seatDisplayName(position))}</span><div class="rendered-device-list">${records.map(d=>mapDeviceMarker(d,position,true,false)).join('')||'<span class="rendered-empty">Empty</span>'}</div></div>`;
}
function renderedMapZone(code){
  return officePositions.filter(p=>p.location===code).map(renderedMapPosition).join('');
}
function renderedOfficeMap(){
  return `<section class="card rendered-map-card"><div class="map-panel-header"><div><h2>Back Office Layout</h2><p class="sub">Live equipment placement · Select equipment to view details.</p></div><a class="secondary map-reference" href="../../00.Planning/input/LayoutBO.png" target="_blank" rel="noopener">Reference layout</a></div>
    <div class="rendered-map-scroll"><div class="rendered-floorplan" aria-label="Back Office rendered layout">
      <section class="rendered-room rendered-meeting"><h3>Meeting Room</h3><div class="rendered-meeting-furniture"><div class="rendered-meeting-chairs" aria-hidden="true"><i></i><i></i><i></i></div><div class="rendered-meeting-table">${renderedMapZone('BO-MR-01')}</div><div class="rendered-meeting-chairs" aria-hidden="true"><i></i><i></i><i></i></div></div></section>
      <section class="rendered-room rendered-storage"><h3>Storage</h3><div class="rendered-shelf">${renderedMapZone('BO-ST-01')}</div></section>
      <section class="rendered-corridor"><h3>Corridor</h3>${renderedMapZone('BO-CR-01')}</section>
      <section class="rendered-room rendered-workspace"><h3>Workspace</h3><div class="rendered-desks">${['BO-WS-02','BO-WS-01'].map((code,i)=>`<div class="rendered-desk"><h4>Table ${2-i}</h4><div class="rendered-desk-seats">${renderedMapZone(code)}</div></div>`).join('')}</div><div class="rendered-shared">${renderedMapZone('BO-WS-00')}</div></section>
      <section class="rendered-stairs"><h3>Stairs Down</h3><span aria-hidden="true">↓</span></section>
    </div></div></section>`;
}
function officeMapPage(){
  const title=equipmentTabs()+heading('Office Map','Explore equipment by physical location and choose a designated position.',`<div class="map-view-actions" role="group" aria-label="Map view"><button class="${officeMapView==='edit'?'primary':'secondary'}" data-office-map-view="edit" aria-pressed="${officeMapView==='edit'}">Edit map</button><button class="${officeMapView==='layout'?'primary':'secondary'}" data-office-map-view="layout" aria-pressed="${officeMapView==='layout'}">Layout view</button></div>`);
  if(officeMapView==='layout')return title+renderedOfficeMap();
  const placed=devices.filter(d=>officePositions.some(p=>p.id===d[10]&&p.location===d[2])).length;
  return title+`
  <section class="office-map-shell">
    <div class="card map-panel">
      <div class="map-panel-header"><div><h2>Back Office</h2><p class="sub">${placed} of ${devices.length} equipment placed on map</p></div><div class="map-legend"><span><i class="map-legend-dot occupied"></i> Placed equipment</span><span><i class="map-legend-dot available"></i> Empty position</span><span><i class="map-legend-dot attention"></i> Needs maintenance</span></div></div>
      <div class="office-map-scroll"><div class="office-floorplan" aria-label="Back Office floor plan">
        <section class="map-area map-meeting" data-drop-location="BO-MR-01">${mapZoneHeader('BO-MR-01','Meeting Room')}<div class="map-meeting-table">${mapZoneSlots('BO-MR-01')}</div></section>
        <section class="map-area map-storage" data-drop-location="BO-ST-01">${mapZoneHeader('BO-ST-01','Storage')}<div class="map-storage-shelf">${mapZoneSlots('BO-ST-01')}</div></section>
        <section class="map-area map-corridor" data-drop-location="BO-CR-01">${mapZoneHeader('BO-CR-01','Corridor')}<div class="map-small-zone">${mapZoneSlots('BO-CR-01')}</div></section>
        <section class="map-area map-workspace"><div class="map-workspace-heading"><h3>Workspace</h3><span>Window side →</span></div>
          <div class="map-worktables">${mapWorktable('BO-WS-02','Table 2 · Left')}${mapWorktable('BO-WS-01','Table 1 · Right')}</div>
          <section class="map-shared" data-drop-location="BO-WS-00">${mapZoneHeader('BO-WS-00','Shared Equipment')}<div class="map-shared-slots">${mapZoneSlots('BO-WS-00')}</div></section>
        </section>
        <section class="map-area map-stairs" aria-label="Stairs Down"><h3>Stairs Down</h3></section>
      </div></div><p class="map-footnote">Drag equipment onto a seat or location to move it. Each seat can hold multiple devices. Use + to add equipment, hover or focus for details, or open the record to edit placement.</p>
      <section class="map-unused" data-drop-location="BO-POOL" aria-label="Unused equipment">
        <div class="map-unused-heading"><h3>Unused equipment</h3><span class="record-code">${devices.filter(d=>d[2]==='BO-POOL').length} devices</span><button class="secondary" data-add-location="BO-POOL">${icon('plus')} Add equipment</button></div>
        <p class="sub">Drop equipment here to remove its map position and employee assignment.</p>
        <div class="map-unused-records">${devices.filter(d=>d[2]==='BO-POOL').map(d=>mapInspectorRecord(d,[])).join('')||'<span class="map-drop-placeholder">Drop unused equipment here</span>'}</div>
      </section>
    </div>
    <div id="map-inspector">${mapInspector()}</div>
  </section>`;
}
function selectMapLocation(code){
  if(!locations.includes(code)&&code!=='BO-REVIEW')return;
  selectedMapLocation=code;
  $('map-inspector').classList.remove('map-overflow-aligned');
  $('map-inspector').innerHTML=mapInspector();
  document.querySelectorAll('[data-map-location]').forEach(button=>{
    const selected=button.dataset.mapLocation===code;
    button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));
  });
}
let draggedMapDevice='';
let mapDragSource=null;
let mapDropTarget=null;
let mapPointerDrag=null;
let suppressMapClick=false;
let mapDragPreview=null;
function clearMapDrag(){
  mapDragSource?.classList.remove('map-dragging');
  mapDropTarget?.classList.remove('map-drop-active');
  $('content')?.classList.remove('map-drag-active');
  mapDragPreview?.remove();mapDragPreview=null;
  draggedMapDevice='';mapDragSource=null;mapDropTarget=null;
}
function mapDropDestination(element){
  return element?.closest('[data-drop-position], [data-drop-location]');
}
function highlightMapDestination(target){
  if(mapDropTarget===target)return;
  mapDropTarget?.classList.remove('map-drop-active');
  mapDropTarget=target;
  mapDropTarget?.classList.add('map-drop-active');
}
function finishMapPointerDrag(event,cancelled=false){
  const gesture=mapPointerDrag;
  if(!gesture||gesture.pointerId!==event.pointerId)return;
  mapPointerDrag=null;
  gesture.source.draggable=gesture.originalDraggable;
  if(!gesture.started&&(cancelled||Math.hypot(event.clientX-gesture.x,event.clientY-gesture.y)<6))return;
  const target=cancelled?null:mapDropDestination(document.elementFromPoint(event.clientX,event.clientY));
  const code=gesture.source.dataset.dragDevice;
  clearMapDrag();
  suppressMapClick=true;
  setTimeout(()=>{suppressMapClick=false;},0);
  if(target)moveEquipmentOnMap(code,target.dataset.dropLocation,target.dataset.dropPosition||'');
}
function updateMapDragPreview(x,y){
  if(!mapDragPreview)return;
  mapDragPreview.style.transform=`translate(${x+12}px,${y+12}px)`;
}
function moveEquipmentOnMap(code,location,positionId=''){
  if(role!=='it'||page!=='map'||!active()||!locations.includes(location))return false;
  if(!loadSavedData()){toast('Unable to load equipment records. Please try again.');return false;}
  const position=officePositions.find(p=>p.id===positionId);
  const index=devices.findIndex(d=>d[0]===code);
  if(index<0||positionId&&(!position||position.location!==location)){
    toast('Choose a valid map destination.');return false;
  }
  const original=devices[index];
  const updated=[...original];
  updated[2]=location;
  updated[10]=positionId;
  if(original[2]!==location||(original[10]||'')!==positionId)updated[9]=position?.label||'';
  const employee=seatEmployee(position);if(location==="BO-POOL")updated[6]="";else if(employee)updated[6]=employee.username;
  updated[11]=stamp();
  devices[index]=updated;
  try{save();}catch{devices[index]=original;toast('Unable to move equipment. Please try again.');return false;}
  selectedMapLocation=location;
  const scroll=document.querySelector('.office-map-scroll');
  const offset=scroll?.scrollLeft||0;
  render();
  const refreshed=document.querySelector('.office-map-scroll');
  if(refreshed)refreshed.scrollLeft=offset;
  toast(updated[1]+' moved to '+(mapPositionLabel(position)||locationNames[location]));
  return true;
}
function nextEquipmentCode(){
  const numbers=devices.map(d=>/^EQ-(\d+)$/.exec(d[0])).filter(Boolean).map(m=>Number(m[1]));
  return 'EQ-'+String(Math.max(0,...numbers)+1).padStart(3,'0');
}
function catalogCards(list){
  if(!list.length)return '<div class="card empty">No matching device types. Try a different search.</div>';
  return `<p class="result-count">${list.length} of ${catalog.length} device types</p>${deviceSections.map(section=>{
    const types=list.filter(c=>c.section===section);
    if(!types.length)return '';
    return `<section class="catalog-section"><div class="section-head"><h2>${icon(deviceSymbol(types[0]))} ${safe(section)}</h2><span class="sub">${types.length} types</span></div><div class="record-grid">${types.map(c=>{
      const count=devices.filter(d=>d[5]===c.id).length;
      return `<article class="card record-card catalog-card"><div class="record-top"><span class="record-icon">${icon(deviceSymbol(c))}</span><span class="record-code">${c.id}</span></div><h3>${safe(c.name)}</h3><p class="record-category">${safe(c.vi)}</p><p class="catalog-source">${safe(c.source)}</p><p class="catalog-support">${safe(c.support)}</p><p class="catalog-count">${count} ${count===1?'equipment record':'equipment records'}</p><div class="record-actions"><button class="primary" data-add-type="${safe(c.id)}">${icon('plus')} Add equipment</button>${count?`<button class="secondary" data-view-type="${safe(c.id)}">View records ${icon('arrow')}</button>`:''}</div></article>`;
    }).join('')}</div></section>`;
  }).join('')}`;
}
function catalogPage(){
  return equipmentTabs()+heading('Device Catalog','Browse supported device types from the Back Office device catalog.')+`<div class="catalog-summary"><div class="stat"><span>Device types</span><strong>${catalog.length}</strong></div><div class="stat"><span>Equipment groups</span><strong>${deviceSections.length}</strong></div><div class="stat"><span>Registered equipment</span><strong id="catalog-record-count">${devices.length}</strong></div></div><section class="card record-filters"><div class="filter-top"><label class="filter-search"><span>Search device types</span><div class="search-control">${icon('search')}<input type="search" id="search" placeholder="Device name, type code, or support need"></div></label>${equipmentTypeFilter()}${labeledFilter('Source','source-filter',['All','Office layout','Reference'],'All','All sources')}<button class="secondary filter-reset" id="clear-filters">Clear filters</button></div></section><div id="results" aria-live="polite"></div>`;
}
const now=()=>new Date().toISOString();
const date=v=>v?new Date(v).toLocaleString():'—';
const options=(list,current='',empty=null)=>(empty===null?'':`<option value="">${safe(empty)}</option>`)+list.map(v=>`<option ${v===current?'selected':''}>${safe(v)}</option>`).join('');
const select=(name,list,value='',empty=null)=>`<select name="${name}">${options(list,value,empty)}</select>`;
const field=(label,name,value='',type='text',required=false)=>`<label class="field">${label}<input name="${name}" type="${type}" value="${safe(value)}" ${required?'required':''}></label>`;
const area=(label,name,value='',required=false)=>`<label class="field">${label}<textarea name="${name}" ${required?'required':''}>${safe(value)}</textarea></label>`;
const choose=(label,name,list,value='',empty=null)=>`<label class="field">${label}${select(name,list,value,empty)}</label>`;
const submit=(label='Save changes',id='')=>`<p class="error" role="alert"></p><div class="form-actions"><button type="submit" class="primary" ${id?'id="'+safe(id)+'"':''}>${label}</button></div>`;
const stamp=()=>({actor:account?.name||'Requester',at:now()});
const key='ikigai-prototype-v2';
const seedDate='2026-12-18T09:00:00+07:00';
guides.push(['Meeting & Presentation','Connect a laptop to the meeting room TV','Choose the correct display input.','1. Turn on the meeting room display.\n2. Connect the laptop using an approved cable or the supported wireless display method.\n3. Select the matching input on the TV.\n4. Open display settings on your laptop and choose duplicate or extend.\n5. Verify the image and audio before the meeting.'],['Meeting & Presentation','Troubleshoot a blank meeting room display','Check the input and connection.','1. Check that the meeting room display is powered on.\n2. Confirm the selected input matches the connected device.\n3. Check the cable or reconnect the screen sharing device.\n4. Open your laptop display settings and check whether the external display is detected.\n5. If the screen remains blank, submit a support request with the equipment code and the steps you already tried.']);
guides.forEach((g,i)=>g.push('Published',['D-02','D-28','D-21','D-01','D-17','D-17'][i],seedDate,'IT Support'));
const layoutVersion='LayoutBO-2026-12-21';
const equipmentNamingVersion='equipment-type-number-v1';
const officeMapVersion='office-map-v3-shared-equipment';
function migrateMapPositions(saved){
  const aliases={'T2-MAC':'T2-L1','T1-IPAD':'T1-L1'};
  const sharedAliases=['T2-AUX','T2-SCAN','T1-AUX','SH-02'];
  const hadMap=Boolean(saved.officeMapVersion);
  const scanner=saved.devices.find(d=>d[5]==='D-13'&&(d[1]==='Scanner 01'||d[1]===previousLayoutNames['EQ-010']))||saved.devices.find(d=>d[0]==='EQ-010'&&d[5]==='D-13'&&d[10]==='T2-SCAN');
  for(const d of saved.devices){
    if(d===scanner||sharedAliases.includes(d[10])){
      if(d[2]!=='BO-WS-00')d[9]='Shared equipment area.';
      else if(d[10]==='SH-02'&&/^Shared position 02\.?$/.test(d[9]||''))d[9]='Shared equipment area.';
      d[2]='BO-WS-00';d[10]='SH-01';continue;
    }
    const id=aliases[d[10]]||d[10];
    const position=officePositions.find(item=>item.id===id&&item.location===d[2]);
    d[10]=position?.id||'';
  }
  if(!hadMap){
    for(const seed of initialEquipment){
      const position=officePositions.find(p=>p.id===seed[10]);
      const d=saved.devices.find(record=>!record[10]&&record[5]===seed[5]&&record[2]===seed[2]&&
        (record[1]===seed[1]||(record[0]===seed[0]&&record[9]===seed[9])));
      if(position&&d)d[10]=position.id;
    }
  }
  const scannerGuide=saved.guides.find(g=>g[1]==='Scan documents at Table 2');
  if(scannerGuide){
    scannerGuide[1]='Scan documents with the shared scanner';
    scannerGuide[3]=scannerGuide[3].replace('Check that the scanner at Table 2 is powered on and connected.','Check that the scanner in Shared Equipment is powered on and connected.');
  }
  const scannerTicket=saved.tickets.find(t=>t.exampleKey==='layout-scanner-pdf');
  if(scannerTicket&&scanner){
    const example=requestExamples.find(t=>t.exampleKey==='layout-scanner-pdf');
    scannerTicket.description=exampleDescription(example,scanner[0]);
  }
  saved.officeMapVersion=officeMapVersion;
}
const newLayoutGuides=[
 ['Hardware & Peripheral','Use a desktop at the workspace','Check display, power and peripherals.','1. Check that the desktop and display are powered on.\n2. Verify the display input and approved connections.\n3. Confirm that the keyboard and mouse respond.\n4. If the workstation remains unavailable, note its table, equipment code and symptoms before submitting a support request.','Published','D-30',seedDate,'IT Support'],
 ['Printing & Scanning','Use the shared workspace printer','Connect to the printer between Table 1 and Table 2.','1. Confirm that the shared printer is powered on and has paper.\n2. Check the approved printer connection and select the correct printer in your application.\n3. Print a test page and verify the output.\n4. If the job fails, record the displayed error and contact IT; avoid opening internal printer components.','Published','D-11',seedDate,'IT Support'],
 ['Printing & Scanning','Scan documents with the shared scanner','Prepare, scan and save a document.','1. Check that the scanner in Shared Equipment is powered on and connected.\n2. Open the approved scanning application and select the scanner.\n3. Position the document as indicated on the device, preview the scan and verify its orientation.\n4. Save the file to the approved location. If the scanner is unavailable, provide its equipment code and the error message to IT.','Published','D-13',seedDate,'IT Support']
];
guides.push(...newLayoutGuides);
const requestExamplesVersion='LayoutBO-request-examples-2026-12-21';
function exampleDescription(example,deviceCode){
  return example.device&&deviceCode&&example.device!==deviceCode
    ?example.description.replaceAll('('+example.device+')','('+deviceCode+')')
    :example.description;
}
function createExampleRequest(example,availableGuides,id=example.id,device=example.device,code=example.code){
  const {guideTitle,comment,...fields}=example;
  const time=Date.parse('2026-12-21T09:00:00+07:00')+(Number(example.id.slice(3))-1039)*30*60000;
  const at=minutes=>new Date(time+minutes*60000).toISOString();
  const history=[{at:at(0),actor:example.name,text:'Request created'}];
  if(example.status!=='Open')history.push({at:at(5),actor:'IT Support',text:'Started work · Priority: '+example.priority});
  if(['Resolved','Closed'].includes(example.status))history.push({at:at(20),actor:'IT Support',text:example.resolution});
  if(example.status==='Closed')history.push({at:at(30),actor:example.name,text:'Confirmed resolution. '+example.feedback});
  const guideIndex=availableGuides.findIndex(g=>g[1]===guideTitle&&g[4]==='Published');
  return {...fields,id,device,description:exampleDescription(example,device),code:example.type==='Guest'?code:id,owner:example.owner||null,
    created:at(0),updated:history[history.length-1].at,history,
    comments:comment?[{at:at(10),actor:'IT Support',text:comment}]:[],
    guideIds:guideIndex<0?[]:[guideIndex],attachments:[]};
}
tickets.push(...requestExamples.map(example=>createExampleRequest(example,guides)).sort((a,b)=>b.created.localeCompare(a.created)));
function mergeRequestExamples(saved){
  const oldDescriptions={
    'IT-1039':'Adjust display resolution.',
    'IT-1040':'Help configuring preview mode.',
    'IT-1041':'Wi-Fi disconnects during work.',
    'IT-1042':'The meeting room display does not show the shared screen.'
  };
  const usedIds=new Set(saved.tickets.map(t=>t.id));
  const usedCodes=new Set(saved.tickets.filter(t=>t.type==='Guest').map(t=>t.code));
  let nextId=Math.max(1050,...saved.tickets.map(t=>Number(/^IT-(\d+)$/.exec(t.id)?.[1])||0));
  for(const example of requestExamples){
    if(oldDescriptions[example.id]){
      const original=saved.tickets.find(t=>t.id===example.id&&t.type===example.type&&t.device===example.device&&t.description===oldDescriptions[example.id]);
      if(original){original.description=example.description;original.exampleKey=example.exampleKey;}
      continue;
    }
    if(saved.tickets.some(t=>t.exampleKey===example.exampleKey))continue;
    let id=example.id;
    if(usedIds.has(id)){do{id='IT-'+(++nextId);}while(usedIds.has(id));}
    usedIds.add(id);
    let code=example.code;
    if(example.type==='Guest'){
      let suffix=2;
      while(usedCodes.has(code))code=example.code+suffix++;
      usedCodes.add(code);
    }
    const seed=initialEquipment.find(d=>d[0]===example.device);
    const matching=seed&&(saved.devices.find(d=>d[1]===seed[1]&&d[5]===seed[5])||
      saved.devices.find(d=>d[0]===seed[0]&&d[5]===seed[5]));
    saved.tickets.push(createExampleRequest(example,saved.guides,id,matching?.[0]||'',code));
  }
  saved.tickets.sort((a,b)=>(b.created||'').localeCompare(a.created||''));
  saved.requestExamplesVersion=requestExamplesVersion;
}
function migrateLayout(saved){
  // Map the original demo identifiers to the new layout while retaining user-entered data.
  const oldTypes=['D-02','D-03','D-21','D-01','D-01','D-17','D-28'];
  const oldNames=[
    ['Mac mini','Mac mini - Workspace 01'],
    ['Monitor','Monitor - Workspace 01'],
    ['iPad Preview','iPad Preview - Workspace 01'],
    ['Laptop','Laptop - Workspace 02'],
    ['Laptop','Laptop - Workspace 03'],
    ['TV / Display','TV / Display - Meeting Room'],
    ['Screen Sharing Device','Screen Sharing Device - Meeting Room']
  ];
  const existing=saved.devices.map(d=>[...d]);
  const matched=new Set();
  const used=new Set(existing.map(d=>d[0]));
  let next=Math.max(17,...existing.map(d=>Number(/^EQ-(\d+)$/.exec(d[0])?.[1])||0));
  for(const [index,seed] of initialEquipment.entries()){
    const record=existing.find(d=>d[0]===seed[0]);
    if(index<7&&record&&record[5]===oldTypes[index]){
      if(oldNames[index].includes(record[1]))record[1]=seed[1];
      record[2]=seed[2];record[5]=seed[5];if(!record[9])record[9]=seed[9];
      matched.add(record);continue;
    }
    if(record&&record[5]===seed[5]&&(record[1]===seed[1]||record[1]===previousLayoutNames[seed[0]])){
      record[1]=seed[1];
      if(record[2]===seed[2]&&!record[9])record[9]=seed[9];
      matched.add(record);continue;
    }
    const added=[...seed];
    if(used.has(added[0])){
      do{added[0]='EQ-'+String(++next).padStart(3,'0');}while(used.has(added[0]));
    }
    used.add(added[0]);existing.push(added);matched.add(added);
  }
  for(const record of existing){
    // The original workstation and common-area positions do not map reliably to the new floor plan.
    if(!matched.has(record)&&(!locations.includes(record[2])||record[2]==='BO-WS-01'||record[2]==='BO-WS-02'))record[2]='BO-REVIEW';
  }
  saved.devices=existing;
  const sample=saved.tickets.find(t=>t.id==='IT-1039'&&t.title==='Monitor display settings');
  if(sample)sample.title='Desktop display settings';
  for(const article of newLayoutGuides)if(!saved.guides.some(g=>g[1]===article[1]||
    article[1]==='Scan documents with the shared scanner'&&g[1]==='Scan documents at Table 2'))saved.guides.push([...article]);
  saved.layoutVersion=layoutVersion;
  return saved;
}
function normalizeEquipmentNaming(saved){
  for(const record of saved.devices){
    const seed=initialEquipment.find(d=>record[5]===d[5]&&record[1]===previousLayoutNames[d[0]]);
    if(seed){
      record[1]=seed[1];
      if(record[2]===seed[2]&&!record[9])record[9]=seed[9];
    }
  }
  for(const ticket of saved.tickets){
    const example=requestExamples.find(item=>item.exampleKey===ticket.exampleKey);
    if(example){
      const seed=initialEquipment.find(d=>d[0]===example.device);
      const linked=saved.devices.find(d=>d[0]===ticket.device);
      const matching=seed&&linked&&linked[1]===seed[1]&&linked[5]===seed[5];
      ticket.description=exampleDescription(example,matching?linked[0]:example.device);
    }
  }
  saved.equipmentNamingVersion=equipmentNamingVersion;
}
function readSeatSettings(value){
  const result={};
  for(const position of officePositions.filter(p=>p.kind==='seat')){
    const setting=value?.[position.id];
    if(!setting||typeof setting!=='object')continue;
    const name=typeof setting.name==='string'?setting.name.trim().slice(0,60):'';
    const employee=accounts.some(a=>a.role==='employee'&&a.username===setting.employee)?setting.employee:'';
    if(name||employee)result[position.id]={name,employee};
  }
  return result;
}
function loadSavedData() {
  try {
    const raw=localStorage.getItem(key);
    if(!raw) return true;
    const saved=JSON.parse(raw);
    if(!Array.isArray(saved.tickets)||!Array.isArray(saved.devices)||!Array.isArray(saved.guides))return false;
    let updated=false;
    if(saved.layoutVersion!==layoutVersion){migrateLayout(saved);updated=true;}
    if(saved.equipmentNamingVersion!==equipmentNamingVersion){normalizeEquipmentNaming(saved);updated=true;}
    for(const d of saved.devices){if(d[2]==="BO-ST-01"&&d[10]==="ST-02"){d[10]="ST-01";updated=true;}}
    for(const d of saved.devices){if(d[2]==="BO-CR-02"){d[2]="BO-POOL";d[10]="";d[9]="";d[6]="";updated=true;}}
    if(saved.officeMapVersion!==officeMapVersion){migrateMapPositions(saved);updated=true;}
    if(saved.requestExamplesVersion!==requestExamplesVersion){mergeRequestExamples(saved);updated=true;}
    seatSettings=readSeatSettings(saved.seatSettings);
    saved.seatSettings=seatSettings;
    for(const d of saved.devices){
      const position=officePositions.find(p=>p.id===d[10]&&p.location===d[2]);
      const employee=seatEmployee(position);
      if(d[2]==='BO-POOL'&&(d[6]||d[10])){d[6]='';d[10]='';updated=true;}
      else if(employee&&d[6]!==employee.username){d[6]=employee.username;updated=true;}
    }
    if(updated){try{localStorage.setItem(key,JSON.stringify(saved));}catch{}}
    tickets.splice(0,tickets.length,...saved.tickets);
    devices.splice(0,devices.length,...saved.devices);
    guides.splice(0,guides.length,...saved.guides);
    return true;
  } catch { return false; }
}
const initialDataLoaded=loadSavedData();
function save(){localStorage.setItem(key,JSON.stringify({layoutVersion,equipmentNamingVersion,officeMapVersion,requestExamplesVersion,seatSettings,tickets,devices,guides}));}
const trackLimitKey='ikigai-track-attempts-v2';
const loginLimitKey='ikigai-login-attempts-v1';
function readLoginLimit(){
  try{const state=JSON.parse(localStorage.getItem(loginLimitKey));if(state){failures=Number(state.failures)||0;blockedUntil=Number(state.blockedUntil)||0;}}catch{}
}
function writeLoginLimit(){
  try{localStorage.setItem(loginLimitKey,JSON.stringify({failures,blockedUntil}));}catch{}
}
function readTrackLimit(){
  try {
    const state=JSON.parse(localStorage.getItem(trackLimitKey));
    if(state){trackFailures=Number(state.failures)||0;trackBlockedUntil=Number(state.blockedUntil)||0;}
  } catch {}
}
function writeTrackLimit(){
  try {localStorage.setItem(trackLimitKey,JSON.stringify({failures:trackFailures,blockedUntil:trackBlockedUntil}));}catch{}
}
function clearGuestAccess(){
  guestAccess=null;
  if(role==='guest'&&$('modal').open)$('modal').close();
}
function active(){
  if(role!=='guest'&&Date.now()>=expires){
    role='guest';account=null;guestAccess=null;resetDraftAttachments();$('modal').close();page='login';render();toast('Session expired. Please sign in again.');return false;
  }
  if(role==='guest'&&guestAccess&&Date.now()>=guestAccess.until){
    clearGuestAccess();toast('Tracking access expired. Enter your ticket code again.');return false;
  }
  return true;
}
function allowed(t){
  return active()&&(role==='it'||role==='employee'&&t.type==='Employee'&&t.owner===account?.username||role==='guest'&&guestAccess?.id===t.id&&guestAccess.until>Date.now()&&t.type==='Guest'&&t.code===guestAccess.code);
}
function refreshGuestTicket(){
  if(role!=='guest'||!guestAccess||!active())return;
  if(!loadSavedData()){toast('Unable to load the request. Please try again.');return;}
  const t=tickets.find(t=>t.id===guestAccess.id);
  if(!t||!allowed(t)){clearGuestAccess();toast('Request unavailable. Enter your ticket code again.');return;}
  showTicket(t);
}
function visibleTickets(){return role==='it'?tickets:role==='employee'?tickets.filter(t=>t.type==='Employee'&&t.owner===account?.username):[];}
function equipmentLabel(d){return [d[0],d[1],locationNames[d[2]]||d[2],d[2]].join(' · ');}
function nextEquipmentName(typeId){
  const type=catalog.find(c=>c.id===typeId);
  if(!type)return '';
  const base=({'D-21':'iPad','D-17':'TV Display'})[typeId]||type.name;
  const prefix=base+' ';
  const numbers=devices.filter(d=>d[5]===typeId&&d[1].startsWith(prefix)).map(d=>d[1].slice(prefix.length)).filter(n=>/^\d+$/.test(n)).map(Number);
  return prefix+String(Math.max(0,...numbers)+1).padStart(2,'0');
}
function equipmentOptions(current=''){return '<option value="">Not specified</option>'+devices.map(d=>`<option value="${safe(d[0])}" ${d[0]===current?'selected':''}>${safe(equipmentLabel(d))}</option>`).join('');}
function ticketCards(list) {
  if (!list.length) return '<div class="card empty">No matching requests. Try clearing filters.</div>';
  return `<p class="result-count">${list.length} ${list.length===1?'request':'requests'}</p>
  <div class="record-grid">
    ${list.map(t => {
      const device = devices.find(d => d[0] === t.device);
      const canManage = role === 'it' && ['Open','In Progress'].includes(t.status);
      return `<article class="card record-card">
        <div class="record-top"><span class="record-icon">${icon('tickets')}</span><div class="record-badges">${badge(t.status)}${badge(t.priority)}</div></div>
        <span class="record-code">${safe(t.id)}</span>
        <h3><button class="record-title" data-ticket="${safe(t.id)}">${safe(t.title)}</button></h3>
        <p class="record-category">${safe(t.category)}</p>
        <p class="record-description">${safe(t.description)}</p>
        <dl class="record-meta">
          ${role==='it'?`<div>${icon('user')}<dt>Requester</dt><dd>${safe(t.name)} · ${safe(t.type)}</dd></div>`:''}
          <div>${icon('equipment')}<dt>Equipment</dt><dd>${safe(device?device[1]:'Not specified')}</dd></div>
          <div>${icon('calendar')}<dt>Created</dt><dd>${date(t.created)}</dd></div>
        </dl>
        <div class="record-actions"><button class="${canManage?'primary':'secondary'}" data-ticket="${safe(t.id)}">${canManage?icon('edit')+' Manage request':role==='employee'&&t.status==='Resolved'?icon('check')+' Review resolution':'View request '+icon('arrow')}</button></div>
      </article>`;
    }).join('')}
  </div>`;
}
function equipmentCards(list) {
  if (!list.length) return '<div class="card empty">No matching equipment. Try clearing filters.</div>';
  return `<p class="result-count">${list.length} ${list.length===1?'device':'devices'}</p>
  <div class="record-grid equipment-grid">
    ${list.map(d => {
      const type = catalog.find(c => c.id === d[5]);
      const assigned = accounts.find(a => a.username === d[6]);
      const mark = deviceSymbol(type);
      return `<article class="card record-card equipment-card">
        <div class="record-top"><span class="record-icon">${icon(mark)}</span><span class="record-code">${safe(d[0])}</span></div>
        <h3><button class="record-title" data-device="${safe(d[0])}">${safe(d[1])}</button></h3>
        <p class="record-category">${safe(type?.section||'Equipment')} · ${safe(type?.name||'Unknown')}</p>
        <dl class="record-meta">
          <div>${icon('location')}<dt>Location</dt><dd>${safe(locationNames[d[2]]||d[2])}<small class="record-code location-code">${safe(d[2])}</small></dd></div>
          <div>${icon('user')}<dt>Assigned to</dt><dd>${safe(assigned?.name||'Unassigned')}</dd></div>
          <div>${icon('check')}<dt>Condition</dt><dd>${badge(d[3])}</dd></div>
          <div>${icon('wrench')}<dt>Maintenance</dt><dd>${badge(d[4])}</dd></div>
        </dl>
        <div class="record-actions">
          <button class="secondary" data-device="${safe(d[0])}">Details ${icon('arrow')}</button>
          ${role==='it'?`<button class="primary" data-edit-device="${safe(d[0])}">${icon('edit')} Edit equipment</button>`:''}
        </div>
      </article>`;
    }).join('')}
  </div>`;
}
function ticketList(list) {
  if(!list.length)return '<div class="card empty">No matching requests. Try clearing filters.</div>';
  return `<div class="card table-wrap record-table"><table class="table"><thead><tr><th>Request</th><th>Status</th><th>Priority</th><th>Category</th>${role==='it'?'<th>Requester</th>':''}<th>Equipment</th><th>Created</th><th>Action</th></tr></thead><tbody>${list.map(t=>{
    const device=devices.find(d=>d[0]===t.device);
    const canManage=role==='it'&&['Open','In Progress'].includes(t.status);
    const label=canManage?'Manage':role==='employee'&&t.status==='Resolved'?'Review resolution':'View';
    return `<tr><td><button class="ticket-link" data-ticket="${safe(t.id)}">${safe(t.title)}</button><div class="record-code">${safe(t.id)}</div></td><td>${badge(t.status)}</td><td>${badge(t.priority)}</td><td>${safe(t.category)}</td>${role==='it'?'<td>'+safe(t.name)+'<div class="record-code">'+safe(t.type)+'</div></td>':''}<td>${safe(device?.[1]||'Not specified')}</td><td>${date(t.created)}</td><td><button class="${canManage?'primary':'secondary'}" data-ticket="${safe(t.id)}">${label}</button></td></tr>`;
  }).join('')}</tbody></table></div>`;
}
function equipmentList(list) {
  if(!list.length)return '<div class="card empty">No matching equipment. Try clearing filters.</div>';
  return `<div class="card table-wrap record-table"><table class="table"><thead><tr><th>Equipment</th><th>Type</th><th>Location</th><th>Assigned to</th><th>Condition</th><th>Maintenance</th><th>Actions</th></tr></thead><tbody>${list.map(d=>{
    const type=catalog.find(c=>c.id===d[5]);
    const assigned=accounts.find(a=>a.username===d[6]);
    return `<tr><td><button class="ticket-link" data-device="${safe(d[0])}">${safe(d[1])}</button><div class="record-code">${safe(d[0])}</div></td><td>${safe(type?.name||'Unknown')}</td><td>${safe(locationNames[d[2]]||d[2])}<div class="record-code">${safe(d[2])}</div></td><td>${safe(assigned?.name||'Unassigned')}</td><td>${badge(d[3])}</td><td>${badge(d[4])}</td><td><div class="list-actions"><button class="secondary" data-device="${safe(d[0])}">Details</button>${role==='it'?'<button class="primary" data-edit-device="'+safe(d[0])+'">'+icon('edit')+' Edit</button>':''}</div></td></tr>`;
  }).join('')}</tbody></table></div>`;
}
function showDevice(d) {
  if (role !== 'it' || !d) return;
  const type = catalog.find(c => c.id===d[5]);
  const assigned = accounts.find(a => a.username===d[6]);
  modal(`<div class="device-detail-heading"><span class="record-icon">${icon('equipment')}</span><div><p class="record-code">${safe(d[0])}</p><h2>${safe(d[1])}</h2><p class="sub">${safe(type?.name||'Equipment')}</p></div></div>
    <dl class="detail-grid">
      <div><dt>Location</dt><dd>${safe(locationNames[d[2]]||d[2])}<small class="record-code location-code">${safe(d[2])}</small></dd></div>
      <div><dt>Assigned employee</dt><dd>${safe(assigned?.name||'Unassigned')}</dd></div>
      <div><dt>Condition</dt><dd>${badge(d[3])}</dd></div>
      <div><dt>Maintenance need</dt><dd>${badge(d[4])}</dd></div>
      <div><dt>Last maintenance date</dt><dd>${safe(d[8]||'Not recorded')}</dd></div>
      <div><dt>Last updated</dt><dd>${d[11]?safe(date(d[11].at)+' · '+d[11].actor):'Not recorded'}</dd></div>
    </dl>
    <p class="sub">Map position: ${safe(mapPositionLabel(officePositions.find(p=>p.id===d[10]&&p.location===d[2]))||'Not placed on map')}</p><h3>Location note</h3><p class="notice pre">${safe(d[9]||'Not specified')}</p><h3>Maintenance notes</h3><p class="notice pre">${safe(d[7]||'No maintenance notes recorded.')}</p>
    <div class="form-actions"><button class="primary" data-edit-device="${safe(d[0])}">${icon('edit')} Edit equipment</button></div>
    <section class="detail-section"><h3>Related support tickets</h3>${ticketCards(tickets.filter(t=>t.device===d[0]))}</section>`);
}
function guideList(list=guides){
  const visible=list.filter(g=>role==='it'||g[4]==='Published');
  if(!visible.length)return '<div class="card empty">No matching guides. Try another search or clear filters.</div>';
  return `<p class="result-count">${visible.length} ${visible.length===1?'guide':'guides'}</p><div class="guide-grid">${visible.map(g=>{
    const type=catalog.find(c=>c.id===g[5]);
    const id=guides.indexOf(g);
    return `<article class="card guide-card"><div class="record-top"><span class="record-icon">${icon(type?deviceSymbol(type):'book')}</span>${role==='it'?badge(g[4]):''}</div><p class="guide-category">${safe(g[0])}${type?' · '+safe(type.name):''}</p><h3><button class="record-title" data-guide="${id}">${safe(g[1])}</button></h3><p class="guide-summary">${safe(g[2])}</p><div class="record-actions"><button class="secondary" data-guide="${id}">Read guide ${icon('arrow')}</button>${role==='it'?'<button class="primary" data-edit-guide="'+id+'">'+icon('edit')+' Edit</button>':''}</div></article>`;
  }).join('')}</div>`;
}
function guideSearchForm(){
  return `<form id="guide-search-form" class="guide-search-form"><label class="filter-search"><span>Search IT Guides</span><div class="search-control">${icon('search')}<input type="search" name="query" placeholder="Wi-Fi, iPad, screen sharing…"></div></label><button class="primary">${icon('search')} Search guides</button></form>`;
}
function guidePage(){
  return heading('IT Guides','Find step-by-step solutions for office devices and common IT issues.',role==='it'?'<button class="primary" id="add-guide">New guide</button>':'')+
    `<section class="guide-hero"><div><span class="guide-hero-icon">${icon('book')}</span><h2>Find a solution</h2><p>Browse device setup, connectivity and troubleshooting guides.</p></div><label class="filter-search"><span>Search guides</span><div class="search-control">${icon('search')}<input type="search" id="search" placeholder="Search by topic, device or issue"></div></label></section>
    <section class="card record-filters guide-filters" aria-label="Filter guides"><div class="filter-controls">
      ${labeledFilter('Support category','category-filter',['All',...categories],'All','All categories')}
      ${equipmentTypeFilter()}
      ${role==='it'?labeledFilter('Publication status','publication-filter',['All','Draft','Published','Hidden'],'All','All statuses'):''}
      <button class="secondary filter-reset" id="clear-filters">Clear filters</button></div></section>
    <div id="results" aria-live="polite"></div>
    ${role!=='it'?'<div class="card guide-help"><div><h3>Still need a hand?</h3><p class="sub">Send a support request if the guide does not resolve your issue.</p></div><button class="primary" data-go="submit">Get IT support</button></div>':''}`;
}
function showGuide(id,ticketId=''){
  if(!active())return;
  if(!loadSavedData())return toast('Unable to load the guide. Please try again.');
  if(ticketId){
    const t=tickets.find(t=>t.id===ticketId);
    if(!t||!allowed(t)||!(t.guideIds||[]).includes(id))return toast('Guide unavailable for this request.');
  }
  const g=guides[id];
  if(!g||role!=='it'&&g[4]!=='Published')return toast('Guide unavailable.');
  const type=catalog.find(c=>c.id===g[5]);
  modal(`<div class="guide-reader"><span class="record-icon">${icon(type?deviceSymbol(type):'book')}</span><p class="guide-category">${safe(g[0])}${type?' · '+safe(type.name):''}</p><h2>${safe(g[1])}</h2><p class="sub">${safe(g[2])}</p><p class="guide-reader-content pre">${safe(g[3])}</p><p class="sub">Updated ${date(g[6])}</p><div class="form-actions">${ticketId?`<button class="secondary" data-back-ticket="${safe(ticketId)}">Back to request</button>`:''}${role==='it'?'<button class="primary" data-edit-guide="'+id+'">'+icon('edit')+' Edit guide</button>':ticketId?'':'<button class="primary" data-go="submit">Still need support?</button>'}</div></div>`);
}
function linkedGuideSection(t){
  const ids=(t.guideIds||[]).filter(id=>guides[id]&&(role==='it'||guides[id][4]==='Published'));
  if(!ids.length)return '';
  return `<section class="detail-section"><h3>Recommended IT Guides</h3>${ids.map(id=>`<button class="linked-guide" data-guide="${id}" data-from-ticket="${safe(t.id)}">${icon('book')}<span>${safe(guides[id][1])}${role==='it'&&guides[id][4]!=='Published'?' · '+safe(guides[id][4]):''}</span>${icon('arrow')}</button>`).join('')}</section>`;
}
function guideAttachments(t){
  const selected=t.guideIds||[];
  const choices=guides.map((g,id)=>({g,id})).filter(({g,id})=>g[4]==='Published'||selected.includes(id));
  choices.sort((a,b)=>Number(b.g[0]===t.category)-Number(a.g[0]===t.category));
  return `<fieldset class="guide-attachments"><legend>Recommend IT Guides</legend><p class="sub">Choose published guides to share with the requester.</p><div class="guide-options">${choices.map(({g,id})=>`<label><input type="checkbox" name="guideIds" value="${id}" ${selected.includes(id)?'checked':''}><span>${safe(g[1])}<small>${safe(g[0])}${g[4]!=='Published'?' · '+safe(g[4]):''}</small></span></label>`).join('')||'<p class="sub">No published guides available.</p>'}</div></fieldset>`;
}
function overview(){if(role==='it')return `${heading('IT Support Workspace','Manage requests and office equipment.', '<button class="secondary" id="refresh-dashboard">Refresh</button>')}<p class="sub dashboard-timestamp">Last loaded: ${dashboardLoadedAt?safe(date(dashboardLoadedAt.toISOString())):'Not refreshed'}</p><div class="stats">${[['All',tickets.length],['Pending',tickets.filter(t=>t.status!=='Closed').length],...statuses.map(s=>[s,tickets.filter(t=>t.status===s).length]),['Needs Maintenance',devices.filter(d=>d[4]==='Needs Maintenance').length]].map(([s,n])=>`<button class="stat metric" data-metric="${s}"><span>${s}</span><strong>${n}</strong></button>`).join('')}</div><div class="card"><h2>Requests by category</h2>${categories.map(c=>`<button class="chart-row" data-category="${safe(c)}"><span>${safe(c)}</span><span class="bar"><i style="width:${tickets.length?tickets.filter(t=>t.category===c).length/tickets.length*100:0}%"></i></span><strong>${tickets.filter(t=>t.category===c).length}</strong></button>`).join('')}</div><div class="section-head"><h2>Recent requests</h2><button class="secondary" data-go="tickets">View queue</button></div>${ticketCards(tickets.slice(0,5))}`;
return `<section class="hero"><div><h1>${role==='guest'?'How can we help you?':'Employee Portal'}</h1><p>Get help with office devices, find practical guides, and follow your support requests.</p><button class="primary" data-go="submit">Submit a request ${icon("arrow")}</button></div><div class="hero-art" aria-hidden="true">
  <div class="hero-orbit hero-orbit-outer"></div>
  <div class="hero-orbit hero-orbit-inner"></div>
  <div class="hero-device">
    ${icon('laptop','hero-device-icon')}
    <img src="../../02.Design/logo/favicon.webp" alt="">
  </div>
  <span class="hero-symbol hero-symbol-wifi">${icon('wifi')}</span>
  <span class="hero-symbol hero-symbol-support">${icon('support')}</span>
  <span class="hero-symbol hero-symbol-ticket">${icon('submit')}</span>
  <span class="hero-symbol hero-symbol-tools">${icon('wrench')}</span>
  <span class="hero-symbol hero-symbol-check">${icon('check')}</span>
</div></section><div class="grid">${action('submit','Submit a request','Report an issue or ask for help.','submit','Create request')}${role==='guest'?action('search','Track a request','Access your request using your private ticket code.','track','Track request'):action('tickets','My requests','Review your requests and confirm results.','tickets','View requests')}${action('book','IT Guides','Find step-by-step device guides.','knowledge','Browse guides')}</div><section class="card overview-guides"><div class="section-head"><div><h2>Find a solution in IT Guides</h2><p class="sub">Explore common fixes before submitting a support request.</p></div><button class="secondary" data-go="knowledge">View all guides ${icon('arrow')}</button></div>${guideSearchForm()}</section><div class="section-head"><h2>Popular guides</h2></div>${guideList(guides.filter(g=>g[4]==='Published').slice(0,3))}`;}
const attachmentLimit=3;
const attachmentFileLimit=8*1024*1024;
const attachmentDataLimit=400000;
const allowedImageTypes=['image/png','image/jpeg','image/webp'];
let draftAttachments=[];
let attachmentRevision=0;
let processingAttachments=false;
function resetDraftAttachments(){
  draftAttachments=[];attachmentRevision++;processingAttachments=false;
}
function attachmentPicker(){
  return `<fieldset class="attachment-field"><legend>Screenshots or photos <span class="optional">(optional)</span></legend>
    <label class="attachment-upload" for="attachment-input">${icon('image')}<span><strong>Add screenshots or photos</strong><small>Choose files or paste an image from your clipboard.</small></span></label>
    <input class="attachment-input" type="file" id="attachment-input" accept="image/png,image/jpeg,image/webp" multiple aria-describedby="attachment-hint">
    <p class="sub attachment-hint" id="attachment-hint">PNG, JPG or WebP · Up to 3 images · 8 MB per original file. Large images are optimized for the prototype.</p>
    <p id="attachment-status" class="attachment-status" role="status"></p><p id="attachment-error" class="error" role="alert"></p>
    <div class="attachment-grid" id="attachment-previews"></div>
  </fieldset>`;
}
function validImageData(value){
  return typeof value==='string'&&value.length<=attachmentDataLimit&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value);
}
function renderAttachmentDraft(){
  const previews=$('attachment-previews');
  if(!previews)return;
  previews.innerHTML=draftAttachments.map((a,i)=>`<article class="attachment-preview"><img src="${safe(a.dataUrl)}" alt="${safe(a.name)}"><div class="attachment-caption"><span title="${safe(a.name)}">${safe(a.name)}</span><button type="button" class="secondary attachment-remove" data-remove-attachment="${i}" aria-label="Remove ${safe(a.name)}" ${processingAttachments?'disabled':''}>×</button></div></article>`).join('');
  $('attachment-status').textContent=processingAttachments?'Preparing images…':`${draftAttachments.length} of ${attachmentLimit} images attached`;
  $('attachment-input').disabled=processingAttachments||draftAttachments.length>=attachmentLimit;
  $('request-submit').disabled=processingAttachments;
}
function attachmentError(message){
  const error=$('attachment-error');
  if(error)error.textContent=message;
}
function readImageFile(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(String(reader.result));
    reader.onerror=()=>reject(new Error('Unable to read this image.'));
    reader.readAsDataURL(file);
  });
}
function decodeImage(dataUrl){
  return new Promise((resolve,reject)=>{
    const image=new Image();
    image.onload=()=>resolve(image);
    image.onerror=()=>reject(new Error('The selected file is not a valid image.'));
    image.src=dataUrl;
  });
}
async function prepareAttachment(file){
  if(!allowedImageTypes.includes(file.type))throw new Error('Only PNG, JPG and WebP images are supported.');
  if(!file.size||file.size>attachmentFileLimit)throw new Error('Each image must be smaller than 8 MB.');
  const original=await readImageFile(file);
  const image=await decodeImage(original);
  const name=file.name||'Screenshot';
  if(validImageData(original))return {name,dataUrl:original};
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('2d');
  if(!context)throw new Error('Unable to optimize this image.');
  let scale=Math.min(1,1600/Math.max(image.naturalWidth,image.naturalHeight));
  for(let attempt=0;attempt<5;attempt++){
    canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
    context.drawImage(image,0,0,canvas.width,canvas.height);
    const dataUrl=canvas.toDataURL('image/webp',0.86);
    if(validImageData(dataUrl))return {name,dataUrl};
    scale*=0.78;
  }
  throw new Error('This image is too large to store in the prototype. Choose a smaller image.');
}
async function addRequestAttachments(files){
  const selected=Array.from(files||[]);
  if(!selected.length||page!=='submit'||role==='it'||!active()||processingAttachments)return;
  attachmentError('');
  if(draftAttachments.length+selected.length>attachmentLimit){
    attachmentError('You can attach up to 3 images per request. Remove an image or select fewer files.');
    return;
  }
  const revision=attachmentRevision;
  processingAttachments=true;
  renderAttachmentDraft();
  try{
    const prepared=[];
    for(const file of selected)prepared.push(await prepareAttachment(file));
    if(revision===attachmentRevision)draftAttachments.push(...prepared);
  }catch(error){
    if(revision===attachmentRevision)attachmentError(error.message||'Unable to add the image.');
  }finally{
    if(revision===attachmentRevision){processingAttachments=false;renderAttachmentDraft();}
  }
}
function ticketAttachments(t){
  return Array.isArray(t.attachments)?t.attachments.filter(a=>a&&validImageData(a.dataUrl)):[];
}
function attachmentSection(t){
  const images=ticketAttachments(t);
  if(!images.length)return '';
  return `<section class="detail-section"><h3>Attached images (${images.length})</h3><div class="attachment-grid">${images.map((a,i)=>`<button type="button" class="attachment-preview attachment-open" data-attachment-ticket="${safe(t.id)}" data-attachment-index="${i}" aria-label="View ${safe(a.name)}"><img src="${safe(a.dataUrl)}" alt="${safe(a.name)}"><span class="attachment-caption"><span>${safe(a.name)}</span>${icon('search')}</span></button>`).join('')}</div></section>`;
}
function showAttachment(ticketId,index){
  const t=tickets.find(t=>t.id===ticketId);
  if(!t||!allowed(t))return toast('Attachment unavailable.');
  const image=ticketAttachments(t)[index];
  if(!image)return toast('Attachment unavailable.');
  modal(`<h2>${safe(image.name)}</h2><p class="sub">Attachment · ${safe(t.id)}</p><img class="attachment-full" src="${safe(image.dataUrl)}" alt="${safe(image.name)}"><div class="form-actions"><button class="secondary" data-back-ticket="${safe(t.id)}">Back to request</button></div>`);
}
function requestForm(){return heading(role==='guest'?'Quick support request':'Submit support request','Tell us what you need help with.')+`<form id="request-form" class="card form-card">${role==='guest'?field('Your name','name','', 'text',true):'<p class="notice">Submitting as '+safe(account.name)+'</p>'}${field('Title','title','','text',true)}${choose('Category','category',categories,'','Select a category')}<label class="field">Find related equipment<input id="equipment-query" placeholder="Search by name, code or location"></label><label class="field">Related equipment (optional)<select name="device" id="equipment-picker">${equipmentOptions()}</select></label>${area('Description','description','',true)}${attachmentPicker()}<p class="sub">Do not include passwords or sensitive information in your description or images.</p><div class="form-actions"><button type="button" class="secondary" data-go="home">Cancel</button></div>${submit('Submit request','request-submit')}</form>`;}
function showTicket(t){if(!allowed(t))return toast('Request unavailable.');const device=devices.find(d=>d[0]===t.device);const editable=role==='it'&&['Open','In Progress'].includes(t.status);modal(`${role==='guest'?'<div class="track-tools"><button class="secondary" id="track-refresh">Refresh status</button><button class="secondary" id="track-another">Track another request</button></div>':''}<h2>${safe(t.title)}</h2><p class="sub">${safe(t.id)} · ${badge(t.status)}${role==='it'?' · '+safe(t.type):''}</p><dl class="detail-grid"><div><dt>Category</dt><dd>${safe(t.category)}</dd></div><div><dt>Equipment</dt><dd>${safe(device?equipmentLabel(device):'Not specified')}</dd></div><div><dt>Requester</dt><dd>${safe(t.name)}</dd></div><div><dt>Priority</dt><dd>${badge(t.priority)}</dd></div><div><dt>Created</dt><dd>${date(t.created)}</dd></div><div><dt>Updated</dt><dd>${date(t.updated)}</dd></div></dl><h3>Description</h3><p class="pre">${safe(t.description)}</p>${attachmentSection(t)}${t.resolution?'<h3>Resolution</h3><p class="notice pre">'+safe(t.resolution)+'</p>':''}${t.feedback?'<h3>Requester feedback</h3><p class="notice pre">'+safe(t.feedback)+'</p>':''}${linkedGuideSection(t)}${editable?`<form id="update-ticket" data-id="${t.id}" data-version="${safe(t.updated)}">${choose('Category','category',categories,t.category)}${choose('Priority','priority',priorities,t.priority)}<label class="field">Equipment<select name="device">${equipmentOptions(t.device)}</select></label>${choose('Status','status',t.status==='Open'?['Open','In Progress']:['In Progress','Resolved'],t.status)}${area('Public resolution','resolution',t.resolution)}${guideAttachments(t)}${submit('Save update')}</form>`:''}${role!=='it'&&t.status==='Resolved'?`<form id="decision-form" data-id="${t.id}" data-version="${safe(t.updated)}">${choose('Resolution decision','decision',['Confirm resolved','Still need support'])}${area('Feedback (required if support is still needed)','feedback')}${submit('Submit decision')}</form>`:''}<section class="detail-section"><h3>Activity history</h3>${t.history.map(h=>`<div class="timeline"><small>${date(h.at)} · ${safe(h.actor)}</small><p class="pre">${safe(h.text)}</p></div>`).join('')}</section><section class="detail-section"><h3>Conversation</h3>${t.comments.map(c=>`<div class="timeline"><small>${safe(c.actor)} · ${date(c.at)}</small><p class="pre">${safe(c.text)}</p></div>`).join('')||'<p class="sub">No comments yet.</p>'}${t.status!=='Closed'?`<form id="comment-form" data-id="${t.id}">${area('Add a comment','comment','',true)}${submit('Post comment')}</form>`:''}</section>`);}
function deviceForm(d,selectedType='',selectedLocation='',selectedPosition=''){const suggested=d?'':nextEquipmentName(selectedType);const location=d?.[2]||selectedLocation;const position=d?.[10]||selectedPosition;const employee=seatEmployee(officePositions.find(p=>p.id===position&&p.location===location));modal(`<h2>${d?'Edit equipment':'Add equipment'}</h2><form id="device-form" data-id="${safe(d?.[0]||'')}" data-version="${d?safe(JSON.stringify(d)):''}">${d?'<p class="notice">'+safe(d[0])+'</p>':field('Equipment code','code',nextEquipmentCode(),'text',true)}<label class="field">Equipment name<input name="name" id="equipment-name" value="${safe(d?.[1]||suggested)}" data-suggested-name="${safe(suggested)}" required></label><label class="field">Device type<select name="type" required>${typeOptions(d?.[5]||selectedType,true)}</select></label><label class="field">Location<select name="location" required>${locationOptions(location)}</select></label><label class="field">Map position (optional)<select name="mapPosition" id="equipment-map-position">${mapPositionOptions(location,position)}</select></label>${area('Location note (optional)','locationNote',d?.[9]||(selectedPosition?officePositions.find(p=>p.id===selectedPosition)?.label:''))}<label class="field">Assigned employee<select name="user" id="equipment-assignee" ${employee||location==='BO-POOL'?'disabled':''}><option value="">Unassigned</option>${accounts.filter(a=>a.role==='employee').map(a=>`<option value="${safe(a.username)}" ${location!=='BO-POOL'&&a.username===(employee?.username||d?.[6])?'selected':''}>${safe(a.name+' · '+a.username)}</option>`).join('')}</select><span class="sub" id="equipment-assignee-hint">${location==='BO-POOL'?'Unused equipment is unassigned.':employee?'Automatically assigned from the seat.':''}</span></label>${choose('Condition','condition',conditions,d?.[3]||'Unknown')}${choose('Maintenance need','maintenance',maintenance,d?.[4]||'Unknown')}${area('Maintenance reason / note','note',d?.[7])}${field('Record completed maintenance date','date','','date')}${area('Maintenance result','result')}${d?.[8]?'<p class="sub">Last maintenance: '+safe(d[8])+'</p>':''}${submit()}</form>${d?`<div class="detail-section"><h3>Related support tickets</h3>${ticketCards(tickets.filter(t=>t.device===d[0]))}</div>`:''}`);}
function guideForm(g){modal(`<h2>${g?'Edit guide':'New guide'}</h2><form id="guide-form" data-id="${g?guides.indexOf(g):''}" data-version="${g?safe(JSON.stringify(g)):''}">${field('Title','title',g?.[1],'text',true)}${choose('Category','category',categories,g?.[0])}<label class="field">Device type<select name="type"><option value="">General</option>${catalog.map(c=>`<option value="${c.id}" ${c.id===g?.[5]?'selected':''}>${safe(c.name)}</option>`).join('')}</select></label>${field('Summary','summary',g?.[2])}${area('Content','content',g?.[3],true)}${choose('Publication status','status',['Draft','Published','Hidden'],g?.[4]||'Draft')}${submit(g?'Save guide':'Create guide')}</form>`);}
function filterSelect(id,list,current='All'){return `<select id="${id}" aria-label="${id}">${options(list,current)}</select>`;}
const viewModes={tickets:'cards',equipment:'cards'};
const pageSizes=[5,10,20];
let listPage=1;
let listPageSize=5;
try{
  const savedSize=Number(localStorage.getItem('ikigai-list-page-size'));
  if(pageSizes.includes(savedSize))listPageSize=savedSize;
}catch{}
function paginatedList(list,renderRows){
  const total=list.length;
  const pageCount=Math.max(1,Math.ceil(total/listPageSize));
  listPage=Math.max(1,Math.min(listPage,pageCount));
  if(!total)return renderRows(list);
  const start=(listPage-1)*listPageSize;
  const end=Math.min(start+listPageSize,total);
  const pageNumbers=pageCount<=7
    ?Array.from({length:pageCount},(_,i)=>i+1)
    :[...new Set([1,listPage-1,listPage,listPage+1,pageCount])].filter(n=>n>=1&&n<=pageCount).sort((a,b)=>a-b);
  const numbers=pageNumbers.map((n,i)=>`${i>0&&n-pageNumbers[i-1]>1?'<span class="pagination-gap" aria-hidden="true">…</span>':''}<button type="button" data-list-page="${n}" ${n===listPage?'class="current" aria-current="page"':''} aria-label="Page ${n}">${n}</button>`).join('');
  return `<p class="result-count">${total} ${page==='tickets'?(total===1?'request':'requests'):(total===1?'device':'devices')}</p>
    ${renderRows(list.slice(start,end))}
    <div class="list-pagination" aria-label="List pagination">
      <div class="pagination-summary"><label for="list-page-size">Rows per page</label><select id="list-page-size">${pageSizes.map(size=>`<option value="${size}" ${size===listPageSize?'selected':''}>${size}</option>`).join('')}</select><span class="pagination-range">${start+1}–${end} of ${total}</span></div>
      <nav class="pagination-controls" aria-label="Pagination"><button type="button" data-list-page="${listPage-1}" aria-label="Previous page" ${listPage===1?'disabled':''}>‹</button>${numbers}<button type="button" data-list-page="${listPage+1}" aria-label="Next page" ${listPage===pageCount?'disabled':''}>›</button></nav>
    </div>`;
}
try {
  const saved=JSON.parse(localStorage.getItem('ikigai-record-view'));
  for(const section of Object.keys(viewModes))if(['cards','list'].includes(saved?.[section]))viewModes[section]=saved[section];
} catch {}
function equipmentTypeFilter(){
  return `<label class="filter-field"><span>Device type / group</span><select id="device-type-filter"><option value="All">All types and groups</option>${deviceSections.map(section=>`<optgroup label="${safe(section)}"><option class="filter-type-group" value="group:${safe(section)}">All ${safe(section)}</option>${catalog.filter(c=>c.section===section).map(c=>`<option value="${safe(c.id)}">${safe(c.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>`;
}
function matchesEquipmentType(type){
  const value=$('device-type-filter')?.value||'All';
  return value==='All'||(value.startsWith('group:')?type?.section===value.slice(6):type?.id===value);
}
function labeledFilter(label,id,list,current='All',allLabel='All') {
  return `<label class="filter-field"><span>${safe(label)}</span><select id="${id}">${list.map(v=>`<option value="${safe(v)}" ${v===current?'selected':''}>${safe(v==='All'?allLabel:v)}</option>`).join('')}</select></label>`;
}
function viewSwitcher(section) {
  return `<div class="view-switch" role="group" aria-label="Display mode">
    <button type="button" data-view="cards" aria-pressed="${viewModes[section]==='cards'}">${icon('dashboard')} Cards</button>
    <button type="button" data-view="list" aria-pressed="${viewModes[section]==='list'}">${icon('tickets')} List</button>
  </div>`;
}
function recordFilters(section,maintenanceOnly=false) {
  const isTicket=section==='tickets';
  const filters=isTicket
    ? labeledFilter('Status','status-filter',['All','Pending',...statuses],role==='it'?'Pending':'All','All statuses')+
      (role==='it'?labeledFilter('Category','category-filter',['All',...categories],'All','All categories')+
      labeledFilter('Priority','priority-filter',['All',...priorities],'All','All priorities')+
      labeledFilter('Requester','type-filter',['All','Employee','Guest'],'All','All requesters'):'')
    : equipmentTypeFilter()+
      `<label class="filter-field"><span>Location</span><select id="location-filter"><option value="All">All locations</option>${[...locations,...(devices.some(d=>d[2]==='BO-REVIEW')?['BO-REVIEW']:[])].map(code=>`<option value="${code}">${safe(locationNames[code]+' · '+code)}</option>`).join('')}</select></label>`+
      labeledFilter('Condition','condition-filter',['All',...conditions],'All','All conditions')+
      labeledFilter('Maintenance','maintenance-filter',['All',...maintenance],maintenanceOnly?'Needs Maintenance':'All','All maintenance');
  const sorting=isTicket?labeledFilter('Sort by','sort-filter',['Newest first','Oldest first'],role==='it'?'Oldest first':'Newest first')
    :labeledFilter('Sort by','sort-filter',['Equipment code','Name A–Z'],'Equipment code');
  return `<section class="card record-filters" aria-label="Search and filter">
    <div class="filter-top"><label class="filter-search"><span>${isTicket?'Search requests':'Search equipment'}</span><div class="search-control">${icon('search')}<input type="search" id="search" placeholder="${isTicket?'Title, ticket code or equipment':'Name, code, location or assignee'}"></div></label>
      <div class="filter-view"><span>View</span>${viewSwitcher(section)}</div></div>
    <div class="filter-controls ${isTicket?'':'equipment-filter-controls'}">${filters}${sorting}<button class="secondary filter-reset" id="clear-filters">Clear filters</button></div>
  </section><div id="results" aria-live="polite"></div>`;
}
function clearRecordFilters(){
  listPage=1;
  if(!['tickets','equipment','maintenance','catalog','knowledge'].includes(page)){render();return;}
  $('search').value='';
  document.querySelectorAll('.record-filters select:not(#sort-filter)').forEach(select=>select.value=page==='maintenance'&&select.id==='maintenance-filter'?'Needs Maintenance':'All');
  applyFilters();
}
function render(){const items=menus[role];if(!items.some(m=>m[0]===page))page='home';$('navigation').innerHTML=navigationMarkup(items);$('crumb').textContent=items.find(m=>m[0]===page)[2];$('account').innerHTML=role==='guest'?'<button class="secondary" data-go="login">Sign in</button>':`<span>${safe(account.name)}</span><button class="secondary" id="logout">${icon("logout")} Logout</button>`;let html='';
if(page==='home')html=overview();
if(page==='submit')html=requestForm();
if(page==='track')html=heading('Track request','Enter the private code you received when submitting your request.')+`<form id="track-form" class="card form-card" novalidate><label class="field">Ticket code<input name="code" autocomplete="off" spellcheck="false" placeholder="Enter your ticket code" required></label><p class="sub">Sample codes: DEMO-7K4P (Screen Share), DEMO-SC4N (Scanner), DEMO-TV01 (TV Display). Keep your own code private.</p>${submit('Track request')}<p class="sub">Lost your code? Contact IT directly or <button type="button" class="ticket-link" data-go="submit">submit a new request</button>.</p></form>`;
if(page==='login')html=heading('Sign in','Access your employee or IT support account.')+`<form id="login-form" class="card form-card"><label class="field">Username<input name="username" autocomplete="username" required></label><label class="field">Password<input name="password" id="password" type="password" autocomplete="current-password" required></label><button type="button" class="secondary" id="show-password">Show password</button><p class="notice">Demo accounts: demo.employee / demo.employee2 / demo.it<br>Password: Demo123!</p>${submit('Sign in')}<div class="form-actions"><button type="button" class="secondary" data-go="submit">Quick support</button><button type="button" class="secondary" data-go="track">Track request</button></div></form>`;
if(page==='tickets')html=heading(role==='it'?'Support requests':'My requests','Find and manage support requests.',role==='employee'?'<button class="primary" data-go="submit">New request</button>':'')+recordFilters('tickets');
if(page==='equipment')html=equipmentTabs()+heading('Equipment Management','Manage registered devices, locations and maintenance.','<button class="primary" id="add-device">Add equipment</button>')+recordFilters('equipment');
if(page==='map')html=officeMapPage();
if(page==='maintenance')html=equipmentTabs()+heading('Maintenance','Review equipment requiring maintenance and record inspection results.')+recordFilters('equipment',true);
if(page==='catalog')html=catalogPage();
if(page==='knowledge')html=guidePage();
$('content').innerHTML=html;if(page==='submit')renderAttachmentDraft();if($('results'))applyFilters();}
function applyFilters(){
  const q=($('search')?.value||'').trim().toLowerCase();
  const match=(id,v)=>!$(id)||$(id).value==='All'||$(id).value===v;
  if(page==='tickets'){
    const list=visibleTickets().filter(t=>{
      const device=devices.find(d=>d[0]===t.device);
      const query=[t.title,t.id,t.category,t.device,device?.[1],role==='it'?t.name:''].join(' ').toLowerCase();
      return query.includes(q)&&($('status-filter').value==='Pending'?t.status!=='Closed':match('status-filter',t.status))&&match('category-filter',t.category)&&match('priority-filter',t.priority)&&match('type-filter',t.type);
    });
    list.sort((a,b)=>$('sort-filter').value==='Oldest first'?a.created.localeCompare(b.created):b.created.localeCompare(a.created));
    $('results').innerHTML=viewModes.tickets==='list'?paginatedList(list,ticketList):ticketCards(list);
  }
  if(page==='equipment'||page==='maintenance'){
    const list=devices.filter(d=>{
      const type=catalog.find(c=>c.id===d[5]);
      const assigned=accounts.find(a=>a.username===d[6]);
      const query=[...d.slice(0,3),type?.id,type?.name,type?.group,type?.section,locationNames[d[2]],d[9],assigned?.name].join(' ').toLowerCase();
      return query.includes(q)&&matchesEquipmentType(type)&&match('location-filter',d[2])&&match('condition-filter',d[3])&&match('maintenance-filter',d[4]);
    });
    list.sort((a,b)=>$('sort-filter').value==='Name A–Z'?a[1].localeCompare(b[1]):a[0].localeCompare(b[0],undefined,{numeric:true}));
    $('results').innerHTML=viewModes.equipment==='list'?paginatedList(list,equipmentList):equipmentCards(list);
  }
  if(page==='catalog'){
    $('catalog-record-count').textContent=devices.length;
    $('results').innerHTML=catalogCards(catalog.filter(c=>[c.id,c.name,c.vi,c.support,c.section].join(' ').toLowerCase().includes(q)&&matchesEquipmentType(c)&&match('source-filter',c.source==='Reference'?'Reference':'Office layout')));
  }
  if(page==='knowledge')$('results').innerHTML=guideList(guides.filter(g=>{
    const type=catalog.find(c=>c.id===g[5]);
    return [...g.slice(0,4),type?.name,type?.vi,type?.section].join(' ').toLowerCase().includes(q)&&match('category-filter',g[0])&&matchesEquipmentType(type)&&match('publication-filter',g[4]);
  }));
}
function changed(t,text,patch){
  const previous={...t};
  const updated=new Date(Math.max(Date.now(),(Date.parse(t.updated)||0)+1)).toISOString();
  Object.assign(t,patch,{updated,history:[...t.history,{...stamp(),text}]});
  try{save();return true;}catch{for(const field of Object.keys(patch))if(!Object.hasOwn(previous,field))delete t[field];Object.assign(t,previous);return false;}
}
function fail(f,message){const error=f.querySelector('.error');if(error)error.textContent=message;else toast(message);}
function done(message){clearGuestAccess();$('modal').close();if(['tickets','equipment','maintenance','catalog','knowledge'].includes(page)&&$('results'))applyFilters();else render();toast(message);}
$('close').onclick=()=>{clearGuestAccess();$('modal').close();};
$('modal').addEventListener('cancel',()=>{guestAccess=null;});
document.addEventListener('pointerdown',e=>{
  const source=e.target.closest('[data-drag-device]');
  if(!source||page!=='map'||role!=='it'||officeMapView!=='edit'||e.button!==0||!active())return;
  mapPointerDrag={source,pointerId:e.pointerId,x:e.clientX,y:e.clientY,originalDraggable:source.draggable,started:false};
  source.draggable=false;
});
document.addEventListener('pointermove',e=>{
  const gesture=mapPointerDrag;
  if(!gesture||gesture.pointerId!==e.pointerId)return;
  if(!gesture.started){
    if(Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)<6)return;
    clearMapDrag();gesture.started=true;
    draggedMapDevice=gesture.source.dataset.dragDevice;mapDragSource=gesture.source;
    gesture.source.classList.add('map-dragging');$('content')?.classList.add('map-drag-active');
    const device=devices.find(d=>d[0]===draggedMapDevice);
    if(device){
      mapDragPreview=document.createElement('div');mapDragPreview.className='map-drag-preview';
      mapDragPreview.textContent=device[1];document.body.append(mapDragPreview);
    }
  }
  e.preventDefault();
  updateMapDragPreview(e.clientX,e.clientY);
  if(e.clientY<56)window.scrollBy(0,-18);else if(e.clientY>window.innerHeight-56)window.scrollBy(0,18);
  highlightMapDestination(mapDropDestination(document.elementFromPoint(e.clientX,e.clientY)));
},{passive:false});
document.addEventListener('pointerup',e=>finishMapPointerDrag(e));
document.addEventListener('pointercancel',e=>finishMapPointerDrag(e,true));
document.addEventListener('dragstart',e=>{
  const source=e.target.closest('[data-drag-device]');
  if(!source||page!=='map'||role!=='it'||!active())return;
  if(mapPointerDrag){e.preventDefault();return;}
  const code=source.dataset.dragDevice;
  if(!devices.some(d=>d[0]===code)){e.preventDefault();return;}
  clearMapDrag();draggedMapDevice=code;mapDragSource=source;
  source.classList.add('map-dragging');$('content')?.classList.add('map-drag-active');
  if(e.dataTransfer){e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',code);}
});
document.addEventListener('dragover',e=>{
  if(!draggedMapDevice||page!=='map'||role!=='it')return;
  const target=mapDropDestination(e.target);
  if(!target)return;
  e.preventDefault();
  if(e.dataTransfer)e.dataTransfer.dropEffect='move';
  highlightMapDestination(target);
});
document.addEventListener('dragleave',e=>{
  if(mapDropTarget&&!mapDropTarget.contains(e.relatedTarget)){
    mapDropTarget.classList.remove('map-drop-active');mapDropTarget=null;
  }
});
document.addEventListener('drop',e=>{
  if(!draggedMapDevice||page!=='map'||role!=='it')return;
  const target=mapDropDestination(e.target);
  if(!target){clearMapDrag();return;}
  e.preventDefault();
  const code=draggedMapDevice,location=target.dataset.dropLocation,position=target.dataset.dropPosition||'';
  clearMapDrag();moveEquipmentOnMap(code,location,position);
});
document.addEventListener('dragend',clearMapDrag);
document.addEventListener('click',e=>{if(suppressMapClick){suppressMapClick=false;e.preventDefault();return;}const b=e.target.closest('button, a[data-go]');if(!b)return;
if(b.id==='sidebar-toggle'){sidebarCollapsed=!sidebarCollapsed;updateSidebar(true);return;}
if(!active())return;
if(b.dataset.go){e.preventDefault?.();clearGuestAccess();$('modal').close();navigate(b.dataset.go);return;}
if(b.id==='track-refresh'){refreshGuestTicket();return;}
if(b.id==='track-another'){clearGuestAccess();navigate('track');return;}
if(b.id==='copy-issued-code'&&role==='guest'){
  const code=$('issued-code')?.textContent;
  if(code&&navigator.clipboard)navigator.clipboard.writeText(code).then(()=>toast('Ticket code copied')).catch(()=>toast('Select and copy the code manually.'));
  else toast('Select and copy the code manually.');
  return;
}
if(b.id==='logout'){role='guest';account=null;guestAccess=null;$('modal').close();navigate('home');}
if(b.id==='show-password'){$('password').type=$('password').type==='password'?'text':'password';b.textContent=$('password').type==='password'?'Show password':'Hide password';}
if(b.id==='refresh-dashboard'&&role==='it'){if(!loadSavedData())return toast('Unable to refresh dashboard. Please try again.');dashboardLoadedAt=new Date();render();return;}
if(b.id==='clear-filters'){clearRecordFilters();return;}
if(b.dataset.listPage!==undefined&&['tickets','equipment','maintenance'].includes(page)){
  if(b.disabled)return;
  const target=Number(b.dataset.listPage);
  if(!Number.isInteger(target)||target<1)return;
  listPage=target;applyFilters();document.querySelector('.pagination-controls button.current')?.focus();return;
}
if(b.dataset.view&&['tickets','equipment','maintenance'].includes(page)&&['cards','list'].includes(b.dataset.view)){
  listPage=1;
  viewModes[page==='maintenance'?'equipment':page]=b.dataset.view;
  try{localStorage.setItem('ikigai-record-view',JSON.stringify(viewModes));}catch{}
  document.querySelectorAll('.view-switch button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===b.dataset.view)));
  applyFilters();return;
}
if(b.dataset.removeAttachment!==undefined&&page==='submit'&&!processingAttachments){
  const index=Number(b.dataset.removeAttachment);
  if(Number.isInteger(index)&&index>=0&&index<draftAttachments.length){draftAttachments.splice(index,1);attachmentError('');renderAttachmentDraft();}
  return;
}
if(b.dataset.ticket||b.dataset.device||b.dataset.editDevice||b.dataset.editGuide!==undefined||b.dataset.backTicket||b.dataset.attachmentTicket!==undefined){
  if(!loadSavedData())return toast('Unable to load the latest data. Please try again.');
}
if(b.dataset.attachmentTicket!==undefined){showAttachment(b.dataset.attachmentTicket,Number(b.dataset.attachmentIndex));return;}
if(b.dataset.ticket){const t=tickets.find(t=>t.id===b.dataset.ticket);if(t&&allowed(t))showTicket(t);}
if(b.dataset.device&&role==='it')showDevice(devices.find(d=>d[0]===b.dataset.device));
if(b.dataset.editDevice&&role==='it'){
  const device=devices.find(d=>d[0]===b.dataset.editDevice);
  if(device)deviceForm(device);else toast('Equipment unavailable.');
}
if(b.id==='add-device'&&role==='it')deviceForm();
if(b.dataset.editSeat&&role==='it'&&page==='map'){seatForm(officePositions.find(p=>p.id===b.dataset.editSeat));return;}
if(b.dataset.officeMapView&&role==='it'&&page==='map'){clearMapDrag();officeMapView=b.dataset.officeMapView;render();return;}
if(b.dataset.mapOverflow&&role==='it'&&page==='map'){showMapOverflow(b.dataset.mapOverflow,b);return;}
if(b.dataset.mapLocation&&role==='it'&&page==='map'){selectMapLocation(b.dataset.mapLocation);return;}
if(b.dataset.mapPosition&&role==='it'&&page==='map'){
  const position=officePositions.find(p=>p.id===b.dataset.mapPosition);
  if(position){selectMapLocation(position.location);deviceForm(undefined,'',position.location,position.id);}
  return;
}
if(b.dataset.addLocation&&role==='it'&&page==='map'&&locations.includes(b.dataset.addLocation)){deviceForm(undefined,'',b.dataset.addLocation);return;}
if(b.dataset.addType&&role==='it'&&catalog.some(c=>c.id===b.dataset.addType))deviceForm(undefined,b.dataset.addType);
if(b.dataset.viewType&&role==='it'){
  const type=catalog.find(c=>c.id===b.dataset.viewType);
  if(type){navigate('equipment');$('device-type-filter').value=type.id;applyFilters();}
}
if(b.id==='add-guide'&&role==='it')guideForm();
if(b.dataset.guide!==undefined)showGuide(Number(b.dataset.guide),b.dataset.fromTicket||'');
if(b.dataset.editGuide!==undefined&&role==='it'){const g=guides[Number(b.dataset.editGuide)];if(g)guideForm(g);}
if(b.dataset.backTicket){const t=tickets.find(t=>t.id===b.dataset.backTicket);if(t&&allowed(t))showTicket(t);}
if(b.dataset.metric&&role==='it'){const m=b.dataset.metric;navigate(m==='Needs Maintenance'?'maintenance':'tickets');$(m==='Needs Maintenance'?'maintenance-filter':'status-filter').value=m;applyFilters();}
if(b.dataset.category&&role==='it'){navigate('tickets');$('status-filter').value='All';$('category-filter').value=b.dataset.category;applyFilters();}
});
document.addEventListener('input',e=>{if(e.target.id==='equipment-query'){const q=e.target.value.toLowerCase();$('equipment-picker').innerHTML='<option value="">Not specified</option>'+devices.filter(d=>equipmentLabel(d).toLowerCase().includes(q)).map(d=>`<option value="${safe(d[0])}">${safe(equipmentLabel(d))}</option>`).join('');}else if(e.target.id==='search'&&$('results')){listPage=1;applyFilters();}});
document.addEventListener('paste',e=>{
  if(page!=='submit'||role==='it')return;
  const files=Array.from(e.clipboardData?.files||[]).filter(file=>file.type.startsWith('image/'));
  if(files.length){e.preventDefault();void addRequestAttachments(files);}
});
function syncDeviceAssignee(form){
  const position=officePositions.find(p=>p.id===form.elements.mapPosition?.value&&p.location===form.elements.location?.value);
  const employee=seatEmployee(position);
  const select=$('equipment-assignee');
  const unused=form.elements.location?.value==='BO-POOL';
  if(select){if(unused)select.value='';else if(employee)select.value=employee.username;select.disabled=unused||!!employee;}
  const hint=$('equipment-assignee-hint');if(hint)hint.textContent=unused?'Unused equipment is unassigned.':employee?'Automatically assigned from the seat.':'';
}
document.addEventListener('change',e=>{
  if(e.target.id==='seat-employee'&&e.target.form?.id==='seat-form'){
    const input=$('seat-name');
    const employee=accounts.find(a=>a.role==='employee'&&a.username===e.target.value);
    if(input&&(!input.value.trim()||input.value===input.dataset.suggestedName)){
      input.value=employee?.name||'';input.dataset.suggestedName=input.value;
    }
    return;
  }
  if(e.target.id==='map-location-select'&&role==='it'&&page==='map'){selectMapLocation(e.target.value);return;}
  if(e.target.id==='equipment-map-position'&&e.target.form?.id==='device-form'){
    const original=devices.find(d=>d[0]===e.target.form.dataset.id);
    const note=e.target.form.elements.locationNote;
    const position=officePositions.find(p=>p.id===e.target.value);
    if(note&&(!note.value.trim()||note.value===(original?.[9]||'')))note.value=position?.label||'';
    syncDeviceAssignee(e.target.form);
  }
  if(e.target.name==='location'&&e.target.form?.id==='device-form'){
    const select=$('equipment-map-position');
    if(select)select.innerHTML=mapPositionOptions(e.target.value);
    syncDeviceAssignee(e.target.form);
  }
  if(e.target.name==='location'&&e.target.form?.id==='device-form'&&e.target.form.dataset.id){
    const original=devices.find(d=>d[0]===e.target.form.dataset.id);
    const note=e.target.form.elements.locationNote;
    if(original&&note&&e.target.value!==original[2]&&note.value===(original[9]||''))note.value='';
  }
  if(e.target.name==='type'&&e.target.form?.id==='device-form'&&!e.target.form.dataset.id){
    const input=$('equipment-name');
    if(input&&(!input.value.trim()||input.value===input.dataset.suggestedName)){
      input.value=nextEquipmentName(e.target.value);
      input.dataset.suggestedName=input.value;
    }
  }
  if(e.target.id==='attachment-input'){
    const files=Array.from(e.target.files||[]);
    e.target.value='';
    void addRequestAttachments(files);return;
  }
  if(e.target.id==='list-page-size'&&['tickets','equipment','maintenance'].includes(page)){
    const size=Number(e.target.value);
    if(!pageSizes.includes(size))return;
    listPageSize=size;listPage=1;
    try{localStorage.setItem('ikigai-list-page-size',String(size));}catch{}
    applyFilters();$('list-page-size')?.focus();return;
  }
  if(e.target.matches('.record-filters select, .toolbar select')&&$('results')){listPage=1;applyFilters();}
});
document.addEventListener('submit',e=>{e.preventDefault();if(!active())return;const f=e.target,d=new FormData(f),v=n=>String(d.get(n)||'').trim(),ticketAction=['update-ticket','decision-form','comment-form'].includes(f.id);
if((ticketAction||f.id==='request-form')&&!loadSavedData())return fail(f,'Unable to load current data. Please try again.');
const t=tickets.find(t=>t.id===f.dataset.id);
if(ticketAction&&(!t||!allowed(t)))return fail(f,'Request unavailable. Enter your ticket code again.');
if(f.id==='update-ticket'&&(role!=='it'||!['Open','In Progress'].includes(t.status)))return fail(f,'This request cannot be updated. Reopen it to view its current status.');
if(f.id==='decision-form'&&role==='it')return fail(f,'Only the requester can confirm the resolution.');
if(f.id==='decision-form'&&(t.status!=='Resolved'||t.updated!==f.dataset.version))return fail(f,'This resolution has changed. Refresh the request before making a decision.');
if(f.id==='update-ticket'&&t.updated!==f.dataset.version)return fail(f,'This ticket has changed. Reopen it to see the latest data.');
if(f.id==='guide-search-form'){
  navigate('knowledge');$('search').value=v('query');applyFilters();return;
}
if(f.id==='login-form'){
  if(role!=='guest'){navigate('home');return;}
  readLoginLimit();
  if(Date.now()<blockedUntil)return fail(f,'Too many sign-in attempts. Try again in '+Math.ceil((blockedUntil-Date.now())/1000)+' seconds.');
  if(blockedUntil){blockedUntil=0;failures=0;}
  const a=accounts.find(a=>a.username===v('username').toLowerCase()&&a.password===v('password'));
  if(!a){
    if(++failures>=5){blockedUntil=Date.now()+60000;failures=0;}
    writeLoginLimit();
    return fail(f,blockedUntil?'Too many sign-in attempts. Try again in 60 seconds.':'Unable to sign in. Check your credentials and try again.');
  }
  account=a;role=a.role;expires=Date.now()+8*3600000;failures=0;blockedUntil=0;writeLoginLimit();guestAccess=null;navigate('home');return;
}
if(f.id==='request-form'&&role!=='it'){
  if(f.dataset.submitted==='true')return;
  if(role==='guest'&&tickets.filter(t=>t.type==='Guest'&&t.code?.startsWith('G-')&&Date.parse(t.created)>Date.now()-60000&&Date.parse(t.created)<=Date.now()).length>=5)return fail(f,'Too many requests. Please try again in one minute.');
  if(processingAttachments)return fail(f,'Please wait until the images are ready.');if(!v('title')||!v('description')||!categories.includes(v('category'))||role==='guest'&&!v('name')||v('device')&&!devices.some(d=>d[0]===v('device')))return fail(f,'Complete all required fields.');const id='IT-'+(Math.max(1042,...tickets.map(t=>Number(t.id.slice(3))))+1);const code=role==='guest'?'G-'+Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase():id;const name=account?.name||v('name');const newTicket={id,code,name,owner:account?.username||null,type:role==='guest'?'Guest':'Employee',title:v('title'),category:v('category'),description:v('description'),device:v('device'),status:'Open',priority:'Unclassified',resolution:'',feedback:'',guideIds:[],created:now(),updated:now(),history:[{actor:name,at:now(),text:'Request created'}],comments:[],attachments:[...draftAttachments]};tickets.unshift(newTicket);try{save();}catch{tickets.shift();return fail(f,draftAttachments.length?'Unable to save the request. Browser storage may be full; remove some images and try again.':'Unable to save your request. Please try again.');}f.dataset.submitted='true';resetDraftAttachments();render();modal(`<h2>Request submitted</h2><p class="sub">${badge('Open')} · Reference ${safe(id)}</p><p class="sub">${role==='guest'?'Private tracking code':'Request code'}</p><p class="notice code" id="issued-code">${safe(code)}</p>${role==='guest'?'<button type="button" class="secondary" id="copy-issued-code">Copy ticket code</button>':''}<p>${role==='guest'?'Save this private code to track and confirm your request.':'Your request is available in My Requests.'}</p><div class="form-actions"><button class="primary" data-go="${role==='guest'?'track':'tickets'}">Continue</button></div>`);return;}
if(f.id==='track-form'){
  if(role!=='guest'){navigate('tickets');return;}
  clearGuestAccess();
  readTrackLimit();
  if(Date.now()<trackBlockedUntil)return fail(f,'Too many attempts. Try again in '+Math.ceil((trackBlockedUntil-Date.now())/1000)+' seconds.');
  if(trackBlockedUntil){trackBlockedUntil=0;trackFailures=0;}
  if(!loadSavedData())return fail(f,'Unable to load the request. Please try again.');
  const code=v('code').toUpperCase();
  const validFormat=/^G-[A-F0-9]{32}$/.test(code)||/^DEMO-[A-Z0-9]{4,16}$/.test(code);
  const match=validFormat?tickets.find(x=>x.type==='Guest'&&x.code===code):null;
  if(!match){
    if(++trackFailures>=5){trackBlockedUntil=Date.now()+60000;trackFailures=0;}
    writeTrackLimit();
    return fail(f,trackBlockedUntil?'Too many attempts. Try again in 60 seconds.':'No matching request. Check your ticket code.');
  }
  trackFailures=0;trackBlockedUntil=0;writeTrackLimit();
  guestAccess={id:match.id,code,until:Date.now()+15*60000};
  f.reset();showTicket(match);return;
}
if(f.id==='update-ticket'&&role==='it'&&t&&['Open','In Progress'].includes(t.status)){const status=v('status');const allowedStatuses=t.status==='Open'?['Open','In Progress']:['In Progress','Resolved'];
  if(!allowedStatuses.includes(status)||!categories.includes(v('category'))||!priorities.includes(v('priority'))||v('device')&&!devices.some(d=>d[0]===v('device')))return fail(f,'Choose valid request details and status.');
  if(status!=='Open'&&v('priority')==='Unclassified'||status==='Resolved'&&!v('resolution'))return fail(f,'Choose a priority and provide a resolution before resolving.');const guideIds=[...new Set(d.getAll('guideIds').map(Number))].filter(id=>Number.isInteger(id)&&guides[id]&&(guides[id][4]==='Published'||(t.guideIds||[]).includes(id)));if(!changed(t,`Updated: ${t.status} → ${status}. ${v('resolution')}`,{category:v('category'),priority:v('priority'),device:v('device'),status,resolution:v('resolution'),guideIds}))return fail(f,'Unable to save the ticket. Please reopen and try again.');done('Ticket updated');return;}
if(f.id==='decision-form'&&t&&allowed(t)&&role!=='it'&&t.status==='Resolved'){if(!['Confirm resolved','Still need support'].includes(v('decision')))return fail(f,'Choose a resolution decision.');if(v('decision')==='Still need support'&&!v('feedback'))return fail(f,'Please describe what still needs support.');const status=v('decision')==='Confirm resolved'?'Closed':'In Progress',feedback=v('feedback');if(!changed(t,`Requester decision: ${status}. ${feedback}`,{status,feedback}))return fail(f,'Unable to save the decision. Please refresh and try again.');if(role==='guest'){showTicket(t);toast('Request updated');}else done('Request updated');return;}
if(f.id==='comment-form'&&t&&allowed(t)){
  if(f.dataset.submitted==='true')return;
  if(t.status==='Closed')return fail(f,'This request is closed and cannot receive new comments.');
  if(!v('comment'))return fail(f,'Enter a comment.');
  const previous=t.updated;
  t.comments.push({actor:account?.name||t.name,at:now(),text:v('comment')});t.updated=new Date(Math.max(Date.now(),(Date.parse(previous)||0)+1)).toISOString();
  try{save();}catch{t.comments.pop();t.updated=previous;return fail(f,'Unable to save the comment. Please try again.');}
  f.dataset.submitted='true';showTicket(t);return;
}
if(f.id==='seat-form'&&role==='it'&&page==='map'){
  if(!loadSavedData())return fail(f,'Unable to load seat settings. Please try again.');
  const position=officePositions.find(p=>p.id===f.dataset.id&&p.kind==='seat');
  const name=v('seatName'),employee=v('employee');
  if(position&&f.dataset.version!==undefined&&JSON.stringify(seatSettings[position.id]||{})!==f.dataset.version)return fail(f,'This seat has changed. Reopen it before saving.');
  if(!position||name.length>60||employee&&!accounts.some(a=>a.role==='employee'&&a.username===employee))return fail(f,'Choose a valid seat name and employee.');
  const previous=seatSettings[position.id];
  const affected=mapDevicesAt(position).map(d=>({device:d,owner:d[6],audit:d[11]}));
  if(name||employee)seatSettings[position.id]={name,employee};else delete seatSettings[position.id];
  if(employee)affected.forEach(({device})=>{device[6]=employee;device[11]=stamp();});
  try{save();}catch{
    if(previous)seatSettings[position.id]=previous;else delete seatSettings[position.id];
    affected.forEach(({device,owner,audit})=>{device[6]=owner;if(audit)device[11]=audit;else device.length=11;});
    return fail(f,'Unable to save seat settings. Please try again.');
  }
  selectedMapLocation=position.location;done('Seat updated');return;
}
if(f.id==='device-form'&&role==='it'){if(!loadSavedData())return fail(f,'Unable to load equipment records. Please try again.');const old=devices.find(d=>d[0]===f.dataset.id),code=old?.[0]||v('code').toUpperCase();if(f.dataset.id&&(!old||JSON.stringify(old)!==f.dataset.version))return fail(f,'This equipment has changed. Reopen it before saving.');if(!catalog.some(c=>c.id===v('type'))||!locations.includes(v('location'))||!conditions.includes(v('condition'))||!maintenance.includes(v('maintenance'))||v('user')&&!accounts.some(a=>a.username===v('user')&&a.role==='employee'))return fail(f,'Choose a valid device type and location.');if(!code||!v('name')||!old&&devices.some(d=>d[0]===code))return fail(f,'Enter a unique equipment code and name.');if(v('maintenance')==='Needs Maintenance'&&!v('note'))return fail(f,'Enter the maintenance reason.');if(v('date')&&(!v('result')||v('date')>new Date().toLocaleDateString('sv-SE'))||v('result')&&!v('date'))return fail(f,'Enter a valid completed maintenance date and result.');const positionId=v('mapPosition');const position=officePositions.find(p=>p.id===positionId);if(positionId&&(!position||position.location!==v('location')))return fail(f,'Choose a map position in the selected location.');const moved=old&&(old[2]!==v('location')||(old[10]||'')!==positionId);const locationNote=moved&&v('locationNote')===(old[9]||'')?(position?.label||''):v('locationNote');const assignee=v('location')==='BO-POOL'?'':seatEmployee(position)?.username||v('user');const item=[code,v('name'),v('location'),v('condition'),v('maintenance'),v('type'),assignee,[v('note'),v('result')].filter(Boolean).join('\n'),v('date')||old?.[8]||'',locationNote,positionId,stamp()];if(old)devices.splice(devices.indexOf(old),1,item);else devices.push(item);try{save();}catch{if(old)devices.splice(devices.indexOf(item),1,old);else devices.pop();return fail(f,'Unable to save equipment. Please try again.');}if(page==='map')selectedMapLocation=item[2];done('Equipment saved');return;}
if(f.id==='guide-form'&&role==='it'){
  if(f.dataset.submitted==='true')return;
  if(!loadSavedData())return fail(f,'Unable to load guides. Please try again.');
  if(!v('title')||!v('content')||!categories.includes(v('category'))||!['Draft','Published','Hidden'].includes(v('status'))||v('type')&&!catalog.some(c=>c.id===v('type')))return fail(f,'Enter valid title, content, category, device type and publication status.');
  const index=f.dataset.id===''?guides.length:Number(f.dataset.id),original=guides[index];
  if(f.dataset.id!==''&&(!Number.isInteger(index)||!original||JSON.stringify(original)!==f.dataset.version))return fail(f,'This guide has changed. Reopen it before saving.');
  const g=[v('category'),v('title'),v('summary'),v('content'),v('status'),v('type'),now(),account.name];
  if(original)guides[index]=g;else guides.push(g);
  try{save();}catch{if(original)guides[index]=original;else guides.pop();return fail(f,'Unable to save the guide. Please try again.');}
  f.dataset.submitted='true';done('Guide saved');return;
}
});
updateSidebar();
render();
if(!initialDataLoaded)toast('Unable to load saved data. Showing sample records; changes are disabled until storage is available.');
setInterval(active,15000);
