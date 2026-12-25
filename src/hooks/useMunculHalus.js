import { useEffect } from 'react'

const SASARAN = 'main .bagian:not(.hero) > *'

// Ganti GAYA untuk mencoba animasi lain: 'naik', 'pudar', 'perbesar', atau 'samping'
const GAYA = 'naik'
const AWAL = {
  naik: { translate: '0 24px' },
  pudar: {},
  perbesar: { scale: '0.96' },
  samping: { translate: '-28px 0' },
}

// Bagian di bawah layar disembunyikan lebih dulu, lalu muncul sekali saat digulir
export default function useMunculHalus(halaman) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const sasaran = [...document.querySelectorAll(SASARAN)]
      .filter(el => el.getBoundingClientRect().top >= window.innerHeight) // yang sudah terlihat tidak disentuh
    sasaran.forEach(el => { el.style.opacity = 0 })

    const pengamat = new IntersectionObserver(daftar => {
      daftar.filter(d => d.isIntersecting).forEach(({ target }, urutan) => {
        target.style.opacity = ''
        target.animate(
          [{ opacity: 0, ...AWAL[GAYA] }, { opacity: 1, translate: '0 0', scale: '1' }],
          { duration: 700, delay: urutan * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
        )
        pengamat.unobserve(target)
      })
    })
    sasaran.forEach(el => pengamat.observe(el))

    return () => {
      pengamat.disconnect()
      sasaran.forEach(el => { el.style.opacity = '' })
    }
  }, [halaman])
}
