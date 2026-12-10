/* App trợ giảng (bản 310): service worker tối giản để cài app ra màn hình chính – luôn lấy bản mới từ mạng, không lưu đệm. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => { });
