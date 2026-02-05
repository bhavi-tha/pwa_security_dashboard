// notification.js

// Request permission for notifications
export async function requestPermission() {
  if (!("Notification" in window)) return false;
  let permission = Notification.permission;
  if (permission === "default") {
    permission = await Notification.requestPermission();
  }
  return permission === "granted";
}

// Send a browser notification
export async function sendNotification(title, options = {}) {
  const granted = await requestPermission();
  if (!granted) return;

  new Notification(title, options);
}

// Example usage:
// sendNotification("Virus Attack!", {
//    body: "A new virus threat has been detected.",
//    icon: "/icon-192.png"
// });
