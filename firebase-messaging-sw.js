importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDQEtO8_dYyV-s2L8GA7Cy95xhtfc1nLfI",
  authDomain: "dardatha-79342.firebaseapp.com",
  projectId: "dardatha-79342",
  storageBucket: "dardatha-79342.firebasestorage.app",
  messagingSenderId: "985196990877",
  appId: "1:985196990877:web:c860ce1b72a7e723199f74"
});

const messaging = firebase.messaging();

// الرسائل من السيرفر تأتي كـ data فقط، وهنا نعرض الإشعار
messaging.onBackgroundMessage((payload) => {
  const d = payload.data || {};
  self.registration.showNotification(d.title || "إشعار جديد", {
    body: d.body || "",
    tag: d.room || "chat",
    data: { room: d.room || "" }
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) if ("focus" in c) return c.focus();
      return clients.openWindow(self.registration.scope);
    })
  );
});
