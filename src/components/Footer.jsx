import { menuKaki } from '../data/navigasi.js'
import { kontak } from '../data/kontak.js'

export default function Footer() {
  return (
    <footer>
      <div className="kolom">
        <div><h3>Bank Dinar</h3><p>PT BPRS Dinar Ashri<br />Mitra Terbaik Anda</p></div>
        {Object.entries(menuKaki).map(([judul, daftar]) => (
          <div key={judul}>
            <h3>{judul}</h3>
            {daftar.map(([teks, h]) => <a key={teks} href={'#' + h}>{teks}</a>)}
          </div>
        ))}
        <div>
          <h3>Kantor pusat</h3>
          <p>{kontak.alamat}, Nusa Tenggara Barat</p>
          <p>Call center: {kontak.telepon.nomor}<br />WhatsApp: {kontak.whatsapp.nomor}<br />{kontak.situs}</p>
        </div>
      </div>
      <small>PT BPR Syariah Dinar Ashri berizin dan diawasi oleh OJK serta merupakan peserta penjaminan LPS.<br />© {new Date().getFullYear()} PT BPRS Dinar Ashri. Jangan bagikan PIN atau OTP kepada siapa pun.</small>
    </footer>
  )
}
