import { Bagian, GridKartu } from '../components/Umum.jsx'
import { tahapKarir } from '../data/profil.js'
import { kontak } from '../data/kontak.js'

export default function Karir() {
  return (
    <Bagian id="karir" judul="Berkarir di Bank Dinar">
      <GridKartu data={tahapKarir} />
      <div className="sorot">
        <h3>Belum ada lowongan yang dicantumkan</h3>
        <p>Tanyakan lowongan ke call center {kontak.telepon.nomor}. Waspadai pihak yang meminta biaya rekrutmen.</p>
      </div>
    </Bagian>
  )
}
