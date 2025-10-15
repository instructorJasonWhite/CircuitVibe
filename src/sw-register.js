// Service Worker registration
if (typeof window !== "undefined" && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js")
      .then((registration) => {
        // Listen for updates
        if (registration.waiting) {
          // Ready to update on next reload
        }
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener("statechange", () => {
              // Optionally prompt user when new content is available
            });
          }
        });
      })
      .catch(() => {
        // SW registration failed silently; app still works online
      });
  });
}
