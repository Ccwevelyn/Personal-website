export function recoverPreloadError(event, browser = window) {
  if (browser.navigator.onLine === false) return;
  const key = `asset-recovery:${browser.location.pathname}`;
  try {
    if (browser.sessionStorage.getItem(key)) return;
    browser.sessionStorage.setItem(key, "attempted");
  } catch {
    return;
  }
  event.preventDefault();
  browser.location.reload();
}

if (typeof window !== "undefined") {
  window.addEventListener("vite:preloadError", recoverPreloadError);
}
