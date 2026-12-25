import { Bagian, GridTautan } from '../components/Umum.jsx'
import Kantor from '../components/Kantor.jsx'
import { kontak } from '../data/kontak.js'

const daftar = [
  { judul: 'WhatsApp', teks: kontak.whatsapp.nomor, href: kontak.whatsapp.url },
  { judul: 'Call center', teks: kontak.telepon.nomor, href: kontak.telepon.url },
]

export default function Kontak() {
  return (
    <>
      <Bagian id="kontak" judul="Hubungi kami">
        <GridTautan data={daftar} />
      </Bagian>
      <Kantor />
    </>
  )
}
