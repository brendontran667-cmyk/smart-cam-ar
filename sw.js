// Service worker của Smart Cam AR: chỉ dùng để hiện thông báo tin nhắn mới và mở đúng cuộc trò chuyện khi bấm vào.
// Không lưu bộ nhớ đệm trang (để mỗi lần cập nhật trên GitHub Pages là thấy ngay).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const room = e.notification.data?.room || "";
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const scope = new URL(self.registration.scope).pathname;
    for (const c of all) if (new URL(c.url).pathname.startsWith(scope)) { c.postMessage({ t: "openRoom", room }); return c.focus(); }
    return self.clients.openWindow(self.registration.scope + (room ? "?room=" + encodeURIComponent(room) : ""));
  })());
});
// Sẵn sàng cho thông báo đẩy từ máy chủ (Firebase Cloud Messaging / Web Push) khi trang đã đóng
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data?.text() }; }
  const n = d.notification || d;
  e.waitUntil(self.registration.showNotification(n.title || "Smart Cam AR", { body: n.body || "Bạn có tin nhắn mới", icon: "assets/icon-192.png", badge: "assets/icon-192.png", tag: "chat-" + (d.data?.room || d.room || ""), renotify: true, data: { room: d.data?.room || d.room || "" } }));
});
