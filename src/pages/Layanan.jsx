import { useState, useEffect } from 'react'
import { Bagian, Pilihan, DaftarCek } from '../components/Umum.jsx'
import KartuProduk from '../components/KartuProduk.jsx'
import Deposito from '../components/Deposito.jsx'
import Simulasi from '../components/Simulasi.jsx'
import useJson from '../hooks/useJson.js'
import { langkahRekening } from '../data/produk.js'

export default function Layanan() {
  const { data, status } = useJson('/produk/produk.json')
  const [tab, setTab] = useState(null)
  const layanan = data.layanan ?? []
  const aktif = layanan.find(x => x.judul === tab) ?? layanan[0]

  // Setelah kartu termuat, gulir ulang agar posisi bagian yang dituju tetap tepat
  useEffect(() => {
    if (status === 'siap') document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [status])
  return (
    <>
      <Bagian id="produk" judul="Produk Bank Dinar">
        {status === 'gagal' && <p>Data produk tidak terbaca. Periksa public/produk/produk.json.</p>}
        <KartuProduk data={data.produk ?? []} />
      </Bagian>

      <Deposito />

      <Bagian id="layanan" judul="Pilih layanan sesuai kebutuhan" className="putih">
        <Pilihan opsi={layanan.map(x => x.judul)} aktif={aktif?.judul} onPilih={setTab} />
        {aktif && <div key={aktif.judul} className="ganti"><DaftarCek data={aktif.poin ?? []} /></div>}
      </Bagian>

      <Simulasi />

      <Bagian id="rekening" judul="Buka rekening dalam tiga langkah">
        <ol className="langkah">
          {langkahRekening.map(([judul, teks]) => <li key={judul}><h3>{judul}</h3><p>{teks}</p></li>)}
        </ol>
      </Bagian>
    </>
  )
}
