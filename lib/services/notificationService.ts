import toast from 'react-hot-toast';

const DEFAULT_NOTIFICATION_ICON = '/icon-light-32x32.png';

const canUseBrowserNotifications = () =>
  typeof window !== 'undefined' && 'Notification' in window;

const canUseServiceWorkers = () =>
  typeof window !== 'undefined' && 'serviceWorker' in navigator;

export const notificationService = {
  success: (message: string) => {
    toast.success(message, {
      duration: 4000,
      position: 'top-right',
      style: {
        background: '#10b981',
        color: '#fff',
        fontSize: '14px',
        borderRadius: '0.5rem',
      },
    });
  },

  error: (message: string) => {
    toast.error(message, {
      duration: 4000,
      position: 'top-right',
      style: {
        background: '#ef4444',
        color: '#fff',
        fontSize: '14px',
        borderRadius: '0.5rem',
      },
    });
  },

  info: (message: string) => {
    toast(message, {
      duration: 4000,
      position: 'top-right',
      icon: 'ℹ️',
      style: {
        background: '#3b82f6',
        color: '#fff',
        fontSize: '14px',
        borderRadius: '0.5rem',
      },
    });
  },

  loading: (message: string) => {
    return toast.loading(message, {
      position: 'top-right',
      style: {
        background: '#6b7280',
        color: '#fff',
        fontSize: '14px',
        borderRadius: '0.5rem',
      },
    });
  },

  dismiss: (toastId: string) => {
    toast.dismiss(toastId);
  },

  registerServiceWorker: async () => {
    if (!canUseServiceWorkers()) return null;

    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      return registration;
    } catch {
      return null;
    }
  },

  requestBrowserPermission: async () => {
    if (!canUseBrowserNotifications()) return 'denied' as NotificationPermission;
    return Notification.requestPermission();
  },

  showLocalNotification: async (title: string, body: string) => {
    if (!canUseBrowserNotifications()) return;

    const permission = await notificationService.requestBrowserPermission();
    if (permission !== 'granted') return;

    const options: NotificationOptions = {
      body,
      icon: DEFAULT_NOTIFICATION_ICON,
      badge: DEFAULT_NOTIFICATION_ICON,
    };

    if (canUseServiceWorkers()) {
      const registration = await navigator.serviceWorker.ready;
      await registration.showNotification(title, options);
      return;
    }

    new Notification(title, options);
  },
};
