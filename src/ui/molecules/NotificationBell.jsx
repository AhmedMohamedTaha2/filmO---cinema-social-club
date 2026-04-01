import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Bell } from "lucide-react";
import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "../../features/social/socialSlice";

const NotificationBell = () => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const user = useSelector((state) => state.auth.user);
  const notifications = useSelector((state) => state.social.notifications);
  const unreadCount = useSelector(
    (state) => state.social.unreadNotificationsCount,
  );

  useEffect(() => {
    if (!user?.id) return;
    dispatch(fetchNotifications(user.id));
  }, [dispatch, user?.id]);

  useEffect(() => {
    if (!isOpen || !user?.id) return;
    dispatch(fetchNotifications(user.id));
  }, [dispatch, isOpen, user?.id]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOpen = () => {
    setIsOpen((prev) => !prev);
  };

  const handleMarkRead = (notificationId) => {
    dispatch(markNotificationAsRead(notificationId));
  };

  const handleMarkAllRead = () => {
    if (user?.id) dispatch(markAllNotificationsAsRead(user.id));
  };

  const getNotificationText = (notification) => {
    switch (notification.type) {
      case "friend_request":
        return `${notification.payload?.username || "شخص ما"} أرسل لك طلب صداقة`;
      case "friend_accepted":
        return `${notification.payload?.username || "شخص ما"} قبل طلب صداقتك`;
      case "activity_reaction":
        return `${notification.payload?.username || "شخص ما"} تفاعل مع نشاطك`;
      default:
        return "إشعار جديد";
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "friend_request":
        return "👥";
      case "friend_accepted":
        return "✅";
      case "activity_reaction":
        return "🎬";
      default:
        return "🔔";
    }
  };

  if (!user) return null;

  return (
    <div className="relative" ref={dropdownRef} dir="rtl">
      <Motion.button
        whileTap={{ scale: 0.9 }}
        onClick={handleOpen}
        className="relative p-2 rounded-xl hover:bg-white/5 transition-colors"
      >
        <Motion.div
          animate={
            unreadCount > 0
              ? {
                  rotate: [0, -15, 15, -10, 10, 0],
                  transition: { duration: 0.5, repeat: 0 },
                }
              : {}
          }
          key={unreadCount}
        >
          <Bell className="size-6 text-white/70 hover:text-white transition-colors" />
        </Motion.div>

        <AnimatePresence>
          {unreadCount > 0 && (
            <Motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 size-5 bg-red-500 rounded-full text-[10px] font-black text-white flex items-center justify-center shadow-lg"
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </Motion.span>
          )}
        </AnimatePresence>
      </Motion.button>

      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-0 top-full mt-2 w-80 bg-surface border border-border rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden z-200"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-black text-white text-sm">الإشعارات</h3>
              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllRead}
                  className="text-xs text-primary hover:text-secondary transition-colors font-bold"
                >
                  تعليم الكل كمقروء
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-muted">
                  <Bell className="size-10 mx-auto mb-3 opacity-20" />
                  <p className="text-sm">مافيش إشعارات لسه</p>
                </div>
              ) : (
                notifications.map((notification, i) => (
                  <Motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleMarkRead(notification.id)}
                    className={`flex items-start gap-3 p-4 cursor-pointer border-b border-border/50 last:border-0 transition-colors hover:bg-white/5 ${
                      !notification.is_read ? "bg-primary/5" : ""
                    }`}
                  >
                    <div className="text-xl shrink-0 mt-0.5">
                      {getNotificationIcon(notification.type)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm leading-relaxed ${
                          !notification.is_read
                            ? "text-white font-medium"
                            : "text-muted"
                        }`}
                      >
                        {getNotificationText(notification)}
                      </p>
                      <p className="text-[10px] text-muted/60 mt-1">
                        {new Date(notification.created_at).toLocaleString(
                          "ar-EG",
                        )}
                      </p>
                    </div>

                    {!notification.is_read && (
                      <div className="size-2 bg-primary rounded-full shrink-0 mt-1.5" />
                    )}
                  </Motion.div>
                ))
              )}
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationBell;
