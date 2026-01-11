import { createContext, ReactNode, useContext, useState } from "react";
import { toast } from "sonner";

export type NotificationType = {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  type: "info" | "warning" | "alert" | "success";
};

interface NotificationContextType {
  notifications: NotificationType[];
  addNotification: (title: string, message: string, type: NotificationType["type"]) => void;
  clearNotifications: () => void;
  unreadCount: number;
  markAllAsRead: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationType[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const addNotification = (title: string, message: string, type: NotificationType["type"]) => {
    const newNote: NotificationType = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      timestamp: new Date(),
      type,
    };

    setNotifications((prev) => [newNote, ...prev].slice(0, 20));
    setUnreadCount((prev) => prev + 1);

    if (type === "alert") toast.error(`${title}: ${message}`);
    else if (type === "warning") toast.warning(`${title}: ${message}`);
    else if (type === "success") toast.success(`${title}: ${message}`);
    else toast.info(`${title}: ${message}`);
  };

  const clearNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
  };

  const markAllAsRead = () => {
    setUnreadCount(0);
  };

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, clearNotifications, unreadCount, markAllAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotification must be used within a NotificationProvider");
  return context;
};