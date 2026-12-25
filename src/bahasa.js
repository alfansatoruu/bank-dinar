// Teks Inggris ada di public/bahasa/en.json: "teks Indonesia": "teks Inggris"
export const bahasa = (() => {
  try { return localStorage.getItem('bahasa') === 'en' ? 'en' : 'id' } catch { return 'id' }
})()

export function gantiBahasa() {
  try { localStorage.setItem('bahasa', bahasa === 'id' ? 'en' : 'id') } catch { return }
  window.location.reload()
}

const ATRIBUT = ['alt', 'title', 'aria-label']

export async function pasangBahasa(root) {
  document.documentElement.lang = bahasa
  if (bahasa === 'id') return
  const { teks, pola } = await fetch('/bahasa/en.json', { cache: 'no-store' })
    .then(r => r.json()).catch(() => ({ teks: {}, pola: [] }))

  const terjemah = s => {
    const inti = s.trim()
    if (Object.hasOwn(teks, inti)) return s.replace(inti, () => teks[inti])
    const cocok = pola.find(([p]) => new RegExp(p).test(inti))
    return cocok ? s.replace(inti, inti.replace(new RegExp(cocok[0]), cocok[1])) : s
  }
  const ubah = node => {
    if (node.nodeType === 3) {
      const baru = terjemah(node.nodeValue)
      if (baru !== node.nodeValue) node.nodeValue = baru
    } else if (node.nodeType === 1) {
      ATRIBUT.forEach(a => {
        const lama = node.getAttribute(a)
        if (lama && terjemah(lama) !== lama) node.setAttribute(a, terjemah(lama))
      })
      node.childNodes.forEach(ubah)
    }
  }
  new MutationObserver(daftar => daftar.forEach(m => {
    if (m.type === 'childList') m.addedNodes.forEach(ubah)
    else ubah(m.target)
  })).observe(root, { subtree: true, childList: true, characterData: true, attributeFilter: ATRIBUT })
}
