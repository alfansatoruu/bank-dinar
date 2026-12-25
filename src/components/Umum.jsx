// Komponen kecil yang dipakai di banyak halaman
import { useState } from 'react'

// Menampilkan `cadangan` jika gambar kosong atau gagal dimuat
export function Gambar({ src, cadangan = null, ...sisa }) {
  const [gagal, setGagal] = useState(null)
  if (!src || gagal === src) return cadangan
  return <img src={src} onError={() => setGagal(src)} {...sisa} />
}

export function Bagian({ id, judul, draf, className = '', children }) {
  return (
    <section id={id} className={`bagian ${className}`}>
      {judul && <h2 className="judul">{judul} {draf && <em>Draf</em>}</h2>}
      {children}
    </section>
  )
}

// Tautan biasa; alamat http otomatis dibuka di tab baru
export function Tautan({ href, children, ...sisa }) {
  const luar = href.startsWith('http')
  return <a href={href} {...(luar && { target: '_blank', rel: 'noreferrer' })} {...sisa}>{children}</a>
}

export const Tombol = ({ garis, ...sisa }) => <Tautan className={garis ? 'tombol garis' : 'tombol'} {...sisa} />

export const GridKartu = ({ data }) => (
  <div className="grid-kartu">
    {data.map(([judul, teks]) => <div className="kartu-isi" key={judul}><h3>{judul}</h3><p>{teks}</p></div>)}
  </div>
)

// data: [{ judul, teks, href, aksi }]
export const GridTautan = ({ data }) => (
  <div className="grid-kartu">
    {data.map(({ judul, teks, href, aksi }) => (
      <Tautan className="kartu-isi" key={judul} href={href}>
        <h3>{judul}</h3><p>{teks}</p>{aksi && <b>{aksi}</b>}
      </Tautan>
    ))}
  </div>
)

export const Pilihan = ({ opsi, aktif, onPilih, className = 'pilihan' }) => (
  <div className={className}>
    {opsi.map(o => <button key={o} aria-pressed={o === aktif} onClick={() => onPilih(o)}>{o}</button>)}
  </div>
)

export const DaftarCek = ({ data }) => <ul className="daftar-cek">{data.map(x => <li key={x}>{x}</li>)}</ul>

export const Ajakan = ({ judul, teks, children }) => (
  <Bagian>
    <div className="ajakan">
      <div><h2>{judul}</h2><p>{teks}</p></div>
      {children}
    </div>
  </Bagian>
)
