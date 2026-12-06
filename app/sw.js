// App Giáo viên Toán – service worker tối giản để trình duyệt cho phép cài như ứng dụng.
// Không lưu đệm dữ liệu: mọi yêu cầu đi thẳng lên máy chủ (luôn có bản mới nhất, vẫn qua lớp đăng nhập).
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
