import { useState, useEffect, useRef } from 'react'
import { Tombol, Gambar } from './Umum.jsx'
import useJson from '../hooks/useJson.js'

const JEDA_MS = 5000

// Ikon cadangan jika gambar belum ada, dipilih dari kata pada judul atau tautan
const ikon = {
  tabungan: 'M3 7h15a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2zM3 7l12-3v3M15 13h5',
  deposito: 'M4 4h16v15H4zM12 15a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM12 8v7M7 19v2M17 19v2',
  beasiswa: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6',
}

function GambarIklan({ src, kata }) {
  const tema = /beasiswa/i.test(kata) ? 'beasiswa' : /deposito/i.test(kata) ? 'deposito' : /tabung|rekening/i.test(kata) ? 'tabungan' : null
  const cadangan = tema && (
    <span className="iklan-gambar" aria-hidden="true">
      <svg className="ikon" viewBox="0 0 24 24"><path d={ikon[tema]} /></svg>
    </span>
  )
  return <Gambar className="iklan-gambar" src={src} alt="" cadangan={cadangan} />
}

// Banner yang bergeser sendiri ke samping; bisa juga digeser dengan jari
export default function Iklan() {
  const { data } = useJson('/iklan/iklan.json')
  const [aktif, setAktif] = useState(0)
  const [jalan, setJalan] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [ditahan, setDitahan] = useState(false) // kursor atau fokus sedang di banner
  const jalur = useRef(null)

  const keSlide = i => jalur.current.scrollTo({ left: i * jalur.current.clientWidth, behavior: 'smooth' })
  const catatPosisi = () => setAktif(Math.round(jalur.current.scrollLeft / jalur.current.clientWidth))

  useEffect(() => {
    if (!jalan || ditahan || data.length < 2) return
    const waktu = setTimeout(() => keSlide((aktif + 1) % data.length), JEDA_MS)
    return () => clearTimeout(waktu)
  }, [aktif, jalan, ditahan, data.length])

  if (!data.length) return null

  return (
    <div className="iklan" aria-roledescription="carousel" aria-label="Iklan Bank Dinar">
      <div
        className="iklan-jalur" ref={jalur} onScroll={catatPosisi}
        onPointerEnter={e => e.pointerType === 'mouse' && setDitahan(true)}
        onPointerLeave={() => setDitahan(false)}
        onFocus={() => setDitahan(true)} onBlur={() => setDitahan(false)}
      >
        {data.map(({ judul, teks, tombol, tautan, foto, gambar }) => (
          <article key={judul} style={foto && { '--foto': `url("${foto}")` }}>
            <h2>{judul}</h2>
            <p>{teks}</p>
            <Tombol href={tautan}>{tombol}</Tombol>
            <GambarIklan src={gambar} kata={`${judul} ${tautan}`} />
          </article>
        ))}
      </div>
      {data.length > 1 && (
        <div className="iklan-kendali">
          {data.map(({ judul }, i) => (
            <button key={judul} className="titik" aria-label={`Iklan ${i + 1}: ${judul}`} aria-current={i === aktif} onClick={() => keSlide(i)} />
          ))}
          <button className="jeda" onClick={() => setJalan(!jalan)}>{jalan ? 'Jeda' : 'Putar'}</button>
        </div>
      )}
    </div>
  )
}
