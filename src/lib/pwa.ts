export function prepareHomeScreen() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator) || !window.isSecureContext) return
  const manifest = document.querySelector<HTMLLinkElement>('link[rel="manifest"]')
  if (!manifest) return
  const worker = new URL('sw.js', manifest.href)
  navigator.serviceWorker.register(worker.href, { scope: new URL('./', worker).href }).catch(() => {
    // The app is fully usable online when the browser does not allow an offline shell.
  })
}
