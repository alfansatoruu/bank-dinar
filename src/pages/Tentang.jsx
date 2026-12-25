import { Bagian, GridKartu } from '../components/Umum.jsx'
import Galeri from '../components/Galeri.jsx'
import { sejarah, visi, misi, budaya } from '../data/profil.js'

export default function Tentang() {
  return (
    <>
      <Bagian id="tentang" className="dua-kolom putih">
        <div>
          <h2 className="judul">Tentang kami</h2>
          {sejarah.map(p => <p key={p}>{p}</p>)}
        </div>
        <div className='gedung'>
          <img src="/Bank Dinar Architectural Line Drawing.webp" alt="Gedung Bank Dinar" className='foto-gedung' />
        </div>


      </Bagian>

      <Bagian id="visi" judul="Visi dan misi" draf>
        <div className="visi">
          <blockquote>{visi}</blockquote>
          <ul>{misi.map(m => <li key={m}>{m}</li>)}</ul>
        </div>
      </Bagian>

      <Bagian id="budaya" judul="Budaya kerja" draf>
        <GridKartu data={budaya} />
      </Bagian>

      <Galeri id="penghargaan" judul="Penghargaan dan capaian" sumber="/penghargaan/penghargaan.json" />
    </>
  )
}
