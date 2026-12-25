import { useState } from 'react'
import { bahasa, gantiBahasa } from '../bahasa.js'
import { menuUtama } from '../data/navigasi.js'

export default function Header({ halaman }) {
  const [buka, setBuka] = useState(false)

  const tutupSetelahKlik = e => {
    if (!e.target.closest('a')) return
    setBuka(false)
    document.activeElement.blur()
  }

  return (
    <header>
      <a href="#" className="logo">
        <img src="/logo.svg" alt="Bank Dinar" />
        <span className="teks-logo">BANK DINAR</span>
      </a>
      <button className="burger" onClick={() => setBuka(!buka)} aria-expanded={buka}>Menu</button>
      <nav className={buka ? 'buka' : ''} onClick={tutupSetelahKlik}>
        {menuUtama.map(({ judul, tujuan, aktif, sub }) => (
          <div className="dd" key={judul}>
            <a className={aktif.includes(halaman) ? 'di-sini' : ''} href={'#' + tujuan}>{judul}{sub.length > 0 && ' ▾'}</a>
            {sub.length > 0 && (
              <div className="dd-isi">{sub.map(([teks, h]) => <a key={h} href={'#' + h}>{teks}</a>)}</div>
            )}
          </div>
        ))}
        <a className="hubungi" href="#kontak">Hubungi Kami</a>
        <button className="bahasa" onClick={gantiBahasa} aria-label="Ganti bahasa / Switch language">{bahasa === 'id' ? 'EN' : 'ID'}</button>
      </nav>
    </header>
  )
}
