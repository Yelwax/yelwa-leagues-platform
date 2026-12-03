// Anonymous funnel events. Sends only the event name, the page, the referring site's name and the stage choice.
export function track(name: string, stage?: string) {
  try {
    let source = ''
    if (document.referrer) {
      const host = new URL(document.referrer).hostname
      if (host !== location.hostname) source = host
    }
    fetch('/api/events', {
      method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, stage, path: location.pathname, source }),
    }).catch(() => {})
  } catch {}
}
