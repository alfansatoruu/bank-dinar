import { Bagian, GridKartu, Tombol } from '../components/Umum.jsx'
import Galeri from '../components/Galeri.jsx'
import { programSosial, zakat } from '../data/profil.js'

export default function Peduli() {
  return (
    <>
      <Bagian id="csr" judul="Tanggung jawab sosial">
        <div className="sorot">
          <strong>{zakat[0]}</strong>
          <p>{zakat[1]}</p>
        </div>
        <GridKartu data={programSosial} />
        <Tombol href="#beasiswa">Lihat beasiswa</Tombol>
      </Bagian>
      <Galeri id="bukti" judul="Bukti penyaluran" sumber="/csr/bukti.json" />
    </>
  )
}
