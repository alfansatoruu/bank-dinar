import { useState } from 'react'
import { Bagian, Pilihan } from '../components/Umum.jsx'
import { berita, edukasi, kisah } from '../data/kabar.js'

function Berita() {
  const [[jenis, judul, isi, href], ...lain] = berita
  return (
    <Bagian id="berita" judul="Berita & kegiatan">
      <div className="majalah">
        <a className="utama" href={href}>
          <span className="label">{jenis}</span><h3>{judul}</h3><p>{isi}</p><b>Lihat persyaratan</b>
        </a>
        <div>
          {lain.map(([jenis, judul, isi]) => (
            <article key={judul}><span>{jenis}</span><h3>{judul}</h3><p>{isi}</p></article>
          ))}
        </div>
      </div>
    </Bagian>
  )
}

function Edukasi() {
  const [topik, setTopik] = useState(edukasi[0][0])
  const [, penjelasan] = edukasi.find(([judul]) => judul === topik)
  return (
    <Bagian id="edukasi" judul="Edukasi keuangan" className="gelap">
      <div className="belajar">
        <Pilihan className="topik" opsi={edukasi.map(([judul]) => judul)} aktif={topik} onPilih={setTopik} />
        <div className="baca ganti" key={topik} aria-live="polite">
          <h3>{topik}</h3><p>{penjelasan}</p>
        </div>
      </div>
    </Bagian>
  )
}

function Kisah() {
  const [no, setNo] = useState(0)
  const [nama, usaha, cerita] = kisah[no]
  const geser = arah => setNo((no + arah + kisah.length) % kisah.length)
  return (
    <Bagian id="kisah" judul="Kisah sukses nasabah">
      <div className="cerita">
        <figure className="ganti" key={no} aria-live="polite">
          <blockquote>{cerita}</blockquote>
          <figcaption><i aria-hidden="true">{nama[0]}</i><div><b>{nama}</b><span>{usaha}</span></div></figcaption>
        </figure>
        <div className="geser">
          <button onClick={() => geser(-1)}>Sebelumnya</button>
          <span>{no + 1} dari {kisah.length}</span>
          <button onClick={() => geser(1)}>Berikutnya</button>
        </div>
      </div>
    </Bagian>
  )
}

export default function Informasi() {
  return <><Berita /><Edukasi /><Kisah /></>
}
