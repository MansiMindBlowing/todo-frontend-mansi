import React, { useEffect, useState } from "react";
import { onMessageListener, requestPermissionAndToken } from "../firebase";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import toast from 'react-hot-toast';
interface INotificationPayload {
  notification: { title: string; body: string };
}

const BACKEND_URL = "http://localhost:3000/api/notification/register";

const NotificationSetup: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [status, setStatus] = useState<string>("Awaiting token generation...");
  const [notifications, setNotifications] = useState<INotificationPayload[]>([]);

  // Foreground notifications
  useEffect(() => {
    onMessageListener()
      .then((payload: any) => {
        console.log("FCM message received in foreground:", payload);

        // Store in React state
        setNotifications((prev) => [...prev, payload as INotificationPayload]);
        const notificationTitle  = payload.notification?.title || "Todo Reminder";
        const notificationBody = payload.notification?.body || "You have a task update";

        toast(notificationBody, {
          position: "top-right",
          // Add other toast options here as needed
        });

        setStatus(`New notification: ${notificationTitle}`);
         if (Notification.permission === "granted") {
          new Notification(notificationTitle, {
            body: notificationBody,
            icon: "/logo192.png", // Or the icon from payload.webpush.notification.icon
          });
        }
      })
      .catch((err) => console.log("Message listener error", err));
  }, []);

  const requestTokenAndRegister = async () => {
    if (!user?.id) {
      console.error("No logged-in user ID found. Cannot register token.");
      return;
    }

    setStatus("Requesting permission...");
    const currentToken = await requestPermissionAndToken();

    if (currentToken) {
      setStatus("Token generated, sending to backend...");

      await fetch(BACKEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: currentToken, userId: user.id }),
      });

      setStatus("Token registered with backend");
    } else {
      setStatus("No token received. Permission blocked?");
    }
  };

  useEffect(() => {
    requestTokenAndRegister();
  }, [user?.id]);

  return null; 
};

export default NotificationSetup;
