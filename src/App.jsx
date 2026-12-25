import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import useRute from './hooks/useRute.js'
import useMunculHalus from './hooks/useMunculHalus.js'
import Beranda from './pages/Beranda.jsx'
import Tentang from './pages/Tentang.jsx'
import Layanan from './pages/Layanan.jsx'
import Peduli from './pages/Peduli.jsx'
import Karir from './pages/Karir.jsx'
import Kontak from './pages/Kontak.jsx'
import Beasiswa from './pages/Beasiswa.jsx'
import Informasi from './pages/Informasi.jsx'
import Privasi from './pages/Privasi.jsx'
import { Component } from 'react'

class Penjaga extends Component {
  state = { gagal: false }
  static getDerivedStateFromError() { return { gagal: true } }
  render() {
    return this.state.gagal
      ? <p className="bagian">Halaman ini gagal ditampilkan.</p>
      : this.props.children
  }
}

const daftarHalaman = {
  beranda: Beranda,
  tentang: Tentang,
  layanan: Layanan,
  csr: Peduli,
  karir: Karir,
  kontak: Kontak,
  beasiswa: Beasiswa,
  informasi: Informasi,
  privasi: Privasi,
}

export default function App() {
  const halaman = useRute()
  const Halaman = daftarHalaman[halaman]
  useMunculHalus(halaman)

  return (
    <>
      <Header halaman={halaman} />
      <main key={halaman} className="halaman">
        <Penjaga><Halaman /></Penjaga>
      </main>
      <Footer />
    </>
  )
}
