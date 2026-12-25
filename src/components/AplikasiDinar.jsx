import { useState, useRef } from 'react'
import { Bagian, Tombol } from './Umum.jsx'
import { keunggulan } from '../data/profil.js'
import { daftarKantor } from '../data/kantor.js'
import { kontak } from '../data/kontak.js'

const jumlah = jenis => daftarKantor.filter(k => k.jenis === jenis).length

// Isi layar ponsel; kuncinya harus sama dengan judul di data keunggulan
const rincian = {
  'Prinsip syariah': {
    ikon: 'akad',
    teks: 'Setiap transaksi memakai akad yang dijelaskan dan disepakati sebelum dijalankan.',
    poin: ['Mudharabah: keuntungan dibagi sesuai nisbah', 'Murabahah: harga pokok dan margin diberitahukan', 'Dana dikelola untuk usaha yang halal'],
    aksi: ['Pelajari akad', '#edukasi'],
  },
  'Diawasi OJK': {
    ikon: 'perisai',
    teks: 'Bank Dinar berizin dan diawasi oleh Otoritas Jasa Keuangan.',
    poin: ['Kegiatan usaha berizin resmi', 'Diawasi sesuai ketentuan perbankan syariah', 'Jangan bagikan PIN atau OTP kepada siapa pun'],
    aksi: ['Tentang Bank Dinar', '#tentang'],
  },
  'Peserta LPS': {
    ikon: 'gembok',
    teks: 'Simpanan dijamin Lembaga Penjamin Simpanan sesuai ketentuan LPS.',
    poin: ['Penjaminan hingga Rp2 miliar per nasabah', 'Berlaku sesuai syarat penjaminan LPS', 'Bank Dinar peserta program penjaminan'],
    aksi: ['Lihat deposito', '#deposito'],
  },
  'Dekat dengan NTB': {
    ikon: 'lokasi',
    teks: 'Berkantor pusat di Mataram dan melayani di Lombok serta Sumbawa.',
    poin: [`${jumlah('Cabang')} kantor cabang`, `${jumlah('Sentra Keuangan Khusus')} sentra keuangan khusus`, `${jumlah('Kas')} kantor kas`],
    aksi: ['Cari kantor', '#kantor'],
  },
}

const cadangan = { ikon: 'akad', teks: '', poin: [], aksi: ['Hubungi kami', '#kontak'] }

const gambar = {
  akad: 'M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z',
  perisai: 'M12 3l8 3v5c0 5-3.5 8.500-8 10-4.500-1.500-8-5-8-10V6zM8.500 12l2.500 2.500 4.500-5',
  gembok: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2',
  lokasi: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
  masjid: 'M4 21V11M20 21V11M7 21v-7c0-3 5-6 5-6s5 3 5 6v7M3 21h18M12 8V4',
  kiblat: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM16 8l-2.500 5.500L8 16l2.500-5.500z',
  telepon: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h4v6H4zM16 14h4v6h-4z',
  ambulans: 'M2 7h12v10H2zM14 10h4l4 4v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 9v5M5.500 11.500h5',
  kantor: 'M5 21V4h9v17M14 10h5v11M3 21h18M8 8h3M8 12h3M8 16h3',
}

const Ikon = ({ nama }) => (
  <svg className="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d={gambar[nama]} /></svg>
)

const menu = [['masjid', 'Masjid terdekat'], ['kiblat', 'Arah kiblat'], ['akad', 'Juz Amma'], ['telepon', 'Call center'], ['ambulans', 'Ambulance'], ['kantor', 'Kantor terdekat']]

function Utama() {
  return (
    <>
      <div className="app-atas">
        <img src="/logo.svg" alt="Bank Dinar" />
        <div className="app-waktu">
          <div><span>Mataram</span><b>Dzuhur 12:11</b><span>WITA</span></div>
          <div><span>Matahari terbit 06:10</span><span>Matahari terbenam 18:13</span></div>
        </div>
      </div>
      <span className="app-login">Login</span>
      <ul className="app-menu">
        {menu.map(([ikon, teks]) => <li key={teks}><Ikon nama={ikon} />{teks}</li>)}
      </ul>
    </>
  )
}

export default function AplikasiDinar() {
  const [pilih, setPilih] = useState(null) // null = layar utama aplikasi
  const ponsel = useRef(null)
  const isi = pilih && (rincian[pilih] ?? cadangan)

  const tekan = judul => {
    setPilih(judul === pilih ? null : judul)
    // Di layar kecil ponsel ada di bawah kartu, jadi digulir agar terlihat
    if (window.matchMedia('(max-width: 900px)').matches) ponsel.current.scrollIntoView({ block: 'nearest' })
  }

  return (
    <Bagian judul="Mengapa Bank Dinar">
      <div className="app-bagian">
        <div className="app-kartu">
          {keunggulan.map(([judul, teks]) => (
            <button key={judul} aria-pressed={judul === pilih} onClick={() => tekan(judul)}>
              <Ikon nama={(rincian[judul] ?? cadangan).ikon} />
              <span><strong>{judul}</strong>{teks}</span>
            </button>
          ))}
        </div>
        <div>
          <div className="ponsel" ref={ponsel}>
            <div className="ponsel-layar ganti" key={pilih ?? 'utama'} aria-live="polite">
              {isi ? (
                <>
                  <div className="app-atas">
                    <button onClick={() => setPilih(null)}>‹ Kembali</button>
                    <Ikon nama={isi.ikon} />
                    <h3>{pilih}</h3>
                  </div>
                  <div className="app-rinci">
                    <p>{isi.teks}</p>
                    <ul className="daftar-cek">{isi.poin.map(p => <li key={p}>{p}</li>)}</ul>
                    <Tombol href={isi.aksi[1]}>{isi.aksi[0]}</Tombol>
                    {pilih === 'Dekat dengan NTB' && <a className="tautan" href={kontak.telepon.url}>Telepon {kontak.telepon.nomor}</a>}
                  </div>
                </>
              ) : <Utama />}
            </div>
          </div>
          <small className="app-catatan">Ilustrasi tampilan aplikasi. Jadwal yang tertera hanya contoh.</small>
        </div>
      </div>
    </Bagian>
  )
}
