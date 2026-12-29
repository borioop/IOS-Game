// Runs before the game in both of its pages and gives them the same phone they know from
// the iPhone (ios/SzatniaApp.swift): window.webkit.messageHandlers and szatniaStorage.
// The other side is Bridge.kt.
(() => {
  // The match plays in a frame of the career and shares everything with it.
  if (window !== window.top) {
    const top = window.top
    window.otPhone71 = top.otPhone71
    window.webkit = top.webkit
    window.szatniaStorage = top.szatniaStorage
    top.otEdges71.add(document)
    return
  }
  const phone = window.OneTouchPhone, start = JSON.parse(phone.start())
  window.otPhone71 = Object.freeze({large: start.large})

  // One question, one answer. The answers come back in otReply71.
  const waiting = new Map()
  let last = 0
  const ask = (port, body) => new Promise((yes, no) => {
    waiting.set(++last, [yes, no])
    phone.ask(last, port, JSON.stringify(body))
  })
  window.otReply71 = (id, ok, value) => {
    const [yes, no] = waiting.get(id) || []
    waiting.delete(id)
    if (ok) yes?.(value)
    else no?.(new Error('Telefon: ' + value))
  }
  const port = name => ({postMessage: body => ask(name, body)})
  const handlers = {
    match: {postMessage: on => phone.match(!!on)},
    phone: port('phone'),
    save: port('save'),
    reward: port('reward')
  }
  // A phone without a motor shows no switch for it.
  if (start.haptics) handlers.impact = {postMessage: kind => phone.impact(String(kind))}
  window.webkit = {messageHandlers: Object.freeze(handlers)}

  // The cutout at the top and the bar of the system at the bottom, in the units of the
  // page: large letters make the page narrower than the screen.
  let edges = start.edges
  const pages = new Set([document])
  const show = page => {
    if (!page.defaultView) return pages.delete(page)
    const k = edges[2] ? page.defaultView.innerWidth / edges[2] : 1, style = page.documentElement.style
    style.setProperty('--sat', Math.round(edges[0] * k) + 'px')
    style.setProperty('--sab', Math.round(edges[1] * k) + 'px')
    // Little room between the bars: the locker room gets tighter (hub.template).
    page.documentElement.classList.toggle('low71', page.defaultView.innerHeight - (edges[0] + edges[1]) * k < 640)
  }
  window.otEdges71 = {
    add(page) {
      pages.add(page)
      show(page)
    },
    set(...now) {
      const top = edges[0]
      edges = now
      pages.forEach(show)
      // The match reads the height of the cutout when its size changes.
      if (top !== now[0]) for (const page of pages) page.defaultView?.dispatchEvent(new Event('resize'))
    }
  }
  show(document)
  document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(() => requestAnimationFrame(() => phone.drawn())))
  addEventListener('resize', () => pages.forEach(show))

  // The first read of a key waits for the disk. Later the value stays here and a write
  // goes out while the match plays on. After a write that failed the next one waits for
  // its answer, so the game learns that nothing is saved.
  const known = new Map()
  let broken = false
  const now = parts => {
    const r = JSON.parse(phone.save(JSON.stringify(parts)))
    if (r.error) throw new Error('Zapis gry jest niedostępny')
    return r.value
  }
  const send = (key, value, ...parts) => {
    if (broken) {
      now(parts)
      broken = false
    } else handlers.save.postMessage(parts).catch(() => {
      broken = true
      known.delete(key)
    })
    known.set(key, value)
  }
  window.szatniaStorage = Object.freeze({
    getItem(key) {
      key = String(key)
      if (!known.has(key)) known.set(key, now(['read', key]) ?? null)
      return known.get(key)
    },
    setItem(key, value) {
      key = String(key)
      value = String(value)
      send(key, value, 'write', key, value)
    },
    // Waits for the disk and throws when the value is not there.
    sureItem(key, value) {
      key = String(key)
      value = String(value)
      now(['write', key, value])
      known.set(key, value)
    },
    removeItem(key) {
      key = String(key)
      send(key, null, 'remove', key)
    }
  })
})()
