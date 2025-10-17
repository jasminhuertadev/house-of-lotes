export function useAnalytics() {
  function pushEvent(name: string, payload = {}) {
    if (typeof window !== 'undefined' && (window as any).dataLayer) {
      (window as any).dataLayer.push({ event: name, ...payload })
    }
  }

  return { pushEvent }
}
