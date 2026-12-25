import { useState, useEffect } from 'react'
import { cariHalaman } from '../data/navigasi.js'

const bacaHash = () => window.location.hash.slice(1)

// Mengubah alamat (#...) menjadi nama halaman, lalu menggulir ke bagian yang dituju
export default function useRute() {
  const [hash, setHash] = useState(bacaHash)
  const halaman = cariHalaman(hash)

  useEffect(() => {
    const ganti = () => setHash(bacaHash())
    window.addEventListener('hashchange', ganti)
    return () => window.removeEventListener('hashchange', ganti)
  }, [])

  useEffect(() => {
    const bagian = document.getElementById(hash)
    if (bagian) bagian.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash, halaman])

  return halaman
}
