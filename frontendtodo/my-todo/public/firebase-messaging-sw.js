// // public/firebase-messaging-sw.js
// self.addEventListener("push", function (event) {
//   const data = event.data?.json();
//   console.log("Push received:", data);

//   const title = data.notification?.title || "Todo Notification";
//   const options = {
//     body: data.notification?.body || "You have a new update",
//     icon: "/todo-icon.png",
//   };

//   event.waitUntil(self.registration.showNotification(title, options));
// });



importScripts("https://www.gstatic.com/firebasejs/9.6.11/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.6.11/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDYGC8Cf5mJYlxWhYA02rWfIjXXsFU1fZM",
  authDomain: "nest-push-notification.firebaseapp.com",
  projectId: "nest-push-notification",
  storageBucket: "nest-push-notification.firebasestorage.app",
  messagingSenderId: "644876825362",
  appId: "1:644876825362:web:9f05966cc008608b5539cb",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("[firebase-messaging-sw.js] Received background message ", payload);

  const notificationTitle = payload.notification?.title || "Todo Buddy";
 const notificationOptions = {
  body: payload.notification?.body || "You have a new notification.",
  icon: payload.webpush.notification.icon || "/logo192.png", // Get icon from the payload
};

  self.registration.showNotification(notificationTitle, notificationOptions);
});
