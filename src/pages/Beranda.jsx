import AplikasiDinar from '../components/AplikasiDinar.jsx'
import Kurs from '../components/Kurs.jsx'
import Iklan from '../components/Iklan.jsx'
import KartuBank from '../components/KartuBank.jsx'
import { Bagian, Tombol, GridTautan, Ajakan } from '../components/Umum.jsx'
import KartuProduk from '../components/KartuProduk.jsx'
import useJson from '../hooks/useJson.js'
import { tanyaJawab } from '../data/profil.js'
import { kontak } from '../data/kontak.js'
import { berita } from '../data/kabar.js'

const kepercayaan = ['Berizin dan diawasi OJK', 'Peserta penjaminan LPS', 'Beroperasi sejak 2006']

export default function Beranda() {
  const { data, status } = useJson('/produk/produk.json')
  const kabar = berita.slice(0, 3).map(([jenis, judul, isi]) => ({ judul, teks: isi, aksi: jenis, href: '#berita' }))

  return (
    <>
      <section className="bagian hero">
        <div>
          <h1>Bank syariah untuk masyarakat NTB</h1>
          <p>Mitra terbaik Anda untuk menabung, berdeposito, dan merencanakan masa depan.</p>
          <Tombol href="#rekening">Buka rekening</Tombol>
          <Tombol garis href="#simulasi">Hitung tabungan</Tombol>
          <ul className="kepercayaan">
            {kepercayaan.map(x => <li key={x}>{x}</li>)}
          </ul>
        </div>
        <KartuBank />
      </section>

      <Iklan />

      {status === 'gagal' && (
        <Bagian><p>Produk dan layanan belum dapat dimuat. Silakan muat ulang halaman.</p></Bagian>
      )}

      {data.produk?.length > 0 && (
        <Bagian judul="Produk kami">
          <KartuProduk data={data.produk} href="#produk" />
        </Bagian>
      )}

      {data.layanan?.length > 0 && (
        <Bagian className="gelap layanan-beranda">
          <h2 className="judul">Layanan kami</h2>
          <ul>
            {data.layanan.map(({ judul, teks }) => (
              <li key={judul}>
                <a href="#layanan">
                  <h3>{judul}</h3>
                  <p>{teks}</p>
                  <span>Selengkapnya</span>
                </a>
              </li>
            ))}
          </ul>
        </Bagian>
      )}

      <AplikasiDinar />

      <Bagian className="dua-kolom putih">
        <div>
          <h2 className="judul">Melayani NTB sejak 2006</h2>
          <p>PT BPRS Dinar Ashri beroperasi sejak 26 Juli 2006 dan berkantor pusat di Mataram.</p>
          <a className="tautan" href="#tentang">Kenali Bank Dinar</a>
        </div>
        <div className="gedung">
          <img className="garis-gedung" src="/Bank Dinar Architectural Line Drawing.webp" alt="" />
          <img className="foto-gedung" src="/gedung.webp" alt="Gedung Bank Dinar" />
        </div>
      </Bagian>

      <Ajakan judul="Beasiswa Generasi NTB Bersinar" teks="Untuk calon mahasiswa dan mahasiswa S1/S2.">
        <Tombol href="#beasiswa">Lihat beasiswa</Tombol>
      </Ajakan>

      <Bagian judul="Berita terbaru">
        <GridTautan data={kabar} />
      </Bagian>

      <Kurs />

      <Bagian judul="Tanya jawab" className="putih">
        {tanyaJawab.map(([tanya, jawab]) => <details key={tanya}><summary>{tanya}</summary><p>{jawab}</p></details>)}
      </Bagian>

      <Ajakan judul="Ada pertanyaan?" teks={`Call center ${kontak.telepon.nomor}`}>
        <Tombol href={kontak.whatsapp.url}>Chat WhatsApp</Tombol>
      </Ajakan>
    </>
  )
}