import { useState } from 'react'
import { Bagian, Pilihan, DaftarCek, Tombol } from './Umum.jsx'
import { unggulDeposito, rincianDeposito } from '../data/produk.js'
import { kontak } from '../data/kontak.js'

export default function Deposito() {
  const [tab, setTab] = useState('Keunggulan')
  return (
    <Bagian id="deposito" judul="Deposito Dinar Ashri">
      <div className="depo-unggul">
        {unggulDeposito.map(([judul, teks]) => <div key={judul}><h3>{judul}</h3><p>{teks}</p></div>)}
      </div>
      <div className="panel">
        <Pilihan opsi={Object.keys(rincianDeposito)} aktif={tab} onPilih={setTab} />
        <div key={tab} className="ganti"><DaftarCek data={rincianDeposito[tab]} /></div>
        <Tombol href={kontak.whatsapp.url}>Buka deposito lewat WhatsApp</Tombol>
      </div>
    </Bagian>
  )
}
