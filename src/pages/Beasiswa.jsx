import { useState } from 'react'
import { Bagian, Pilihan, DaftarCek, Tombol } from '../components/Umum.jsx'
import { formulir, umum, jalur, manfaat } from '../data/beasiswa.js'

export default function Beasiswa() {
  const [pilih, setPilih] = useState(Object.keys(jalur)[0])
  const { syarat, berkas } = jalur[pilih]

  return (
    <Bagian id="beasiswa" className="beasiswa">
      <div className="bsw-kepala">
        <span>Generasi NTB Bersinar</span>
        <h2>Beasiswa Bank Dinar</h2>
        <p>Untuk calon mahasiswa dan mahasiswa S1/S2 di PTN dan PTS yang bekerja sama dengan Bank Dinar.</p>
        <Tombol href={formulir.daftar}>Daftar sekarang</Tombol>
      </div>
      <div className="bsw-manfaat">
        {manfaat.map(([judul, teks]) => <div key={judul}><b>{judul}</b><p>{teks}</p></div>)}
      </div>
      <Pilihan className="pilihan tengah" opsi={Object.keys(jalur)} aktif={pilih} onPilih={setPilih} />
      <div className="bsw-isi ganti" key={pilih}>
        <div className="panel"><h3>Persyaratan</h3><DaftarCek data={[...syarat, ...umum]} /></div>
        <div className="panel">
          <h3>Berkas yang disiapkan</h3>
          <ol className="daftar-nomor">{berkas.map(x => <li key={x}>{x}</li>)}</ol>
        </div>
      </div>
      <div className="bsw-kaki">
        <p>IPK wajib dipertahankan. Keputusan penerima merupakan wewenang penuh Bank Dinar.</p>
        <Tombol href={formulir.pencairan}>Ajukan pencairan</Tombol>
      </div>
    </Bagian>
  )
}
