import { useState } from 'react'
import { Bagian, Pilihan, Tombol } from './Umum.jsx'
import { daftarKantor, jenisKantor } from '../data/kantor.js'

const petaTertanam = ({ titik, nama, alamat }) =>
  `https://www.google.com/maps?q=${encodeURIComponent(titik ?? `Bank Dinar ${nama}, ${alamat}`)}&z=16&hl=id&output=embed`

const tautanTelepon = nomor => 'tel:' + nomor.replace(/\D/g, '').replace(/^0/, '+62')

// Daftar kantor di kiri, peta kantor yang dipilih di kanan
export default function Kantor() {
  const [jenis, setJenis] = useState('Semua')
  const [dipilih, setDipilih] = useState(daftarKantor[0])
  const tampil = daftarKantor.filter(k => jenis === 'Semua' || k.jenis === jenis)

  const saring = j => {
    setJenis(j)
    setDipilih(daftarKantor.find(k => j === 'Semua' || k.jenis === j))
  }

  return (
    <Bagian id="kantor" judul="Kantor kami" className="putih">
      <Pilihan opsi={jenisKantor} aktif={jenis} onPilih={saring} />
      <div className="kantor">
        <ul className="kantor-daftar">
          {tampil.map(k => (
            <li key={k.nama}>
              <button aria-pressed={k === dipilih} onClick={() => setDipilih(k)}>
                <b>{k.nama}</b><span>{k.alamat}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="kantor-peta ganti" key={dipilih.nama}>
          <iframe title={'Peta ' + dipilih.nama} src={petaTertanam(dipilih)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="kantor-rinci">
            <h3>{dipilih.nama}</h3>
            <p>{dipilih.alamat}</p>
            {dipilih.telp && <p>Telp. <a className="tautan" href={tautanTelepon(dipilih.telp)}>{dipilih.telp}</a></p>}
            {dipilih.fax && <p>Fax. {dipilih.fax}</p>}
            <Tombol href={dipilih.peta}>Buka di Google Maps</Tombol>
          </div>
        </div>
      </div>
    </Bagian>
  )
}
