import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import toast from 'react-hot-toast';


const firebaseConfig = {
  apiKey: "AIzaSyDYGC8Cf5mJYlxWhYA02rWfIjXXsFU1fZM",
  authDomain: "nest-push-notification.firebaseapp.com",
  projectId: "nest-push-notification",
  storageBucket: "nest-push-notification.firebasestorage.app",
  messagingSenderId: "644876825362",
  appId: "1:644876825362:web:9f05966cc008608b5539cb",
  measurementId: "G-S5059VBFCW"
};


const VAPID_KEY = "BCkICkD_dswAH6u-mkLq2bxdHvzEAPNjYGD5p0r_S7V8O6yALPUlsvC-enDoLq71YY3xoocSWseX8p5IiRPrw94";


const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);


export const requestPermissionAndToken = async () => {
    try {
        if (!('serviceWorker' in navigator)) {
            console.log('Service workers are not supported in this browser.');
            return null;
        }

        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
            console.log('Notification permission was not granted.');
            return null;
        }

        const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
        console.log('Service Worker registered successfully.');

        const currentToken = await getToken(messaging, { serviceWorkerRegistration: registration, vapidKey: VAPID_KEY });

        if (currentToken) {
            console.log('FCM registration token:', currentToken);
            return currentToken;
        } else {
            console.log('No registration token available. Request permission to generate one.');
            return null;
        }
    } catch (err) {
        console.error('An error occurred while retrieving token or registering service worker.', err);
        return null;
    }
};


// export const onMessageListener = () =>
//   new Promise((resolve) => {
//     onMessage(messaging, (payload) => {
//       console.log("Foreground message received:", payload);
//       resolve(payload);
//     });
//   });

export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      console.log("Foreground message received:", payload);
      
      const notificationBody = payload.notification?.body || "You have a new update.";
      
      
      toast.info(notificationBody, {
        position: "top-right",
        autoClose: 5000,
        
      });

      resolve(payload);
    });
  });