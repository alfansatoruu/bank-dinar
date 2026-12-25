import { createRoot } from 'react-dom/client'
import { isi } from './data/isi.js'
import { pasangBahasa } from './bahasa.js'
import './styles/dasar.css'
import './styles/tata-letak.css'
import './styles/komponen.css'
import './styles/halaman.css'

const root = document.getElementById('root')

async function mulai() {
  Object.assign(isi, await (await fetch('/data/isi.json', { cache: 'no-store' })).json())
  await pasangBahasa(root)
  const { default: App } = await import('./App.jsx') // dimuat setelah data siap
  createRoot(root).render(<App />)
}

// Tampil selama data dimuat, lalu otomatis diganti oleh App
root.innerHTML = `
  <div class="memuat" role="status">
    <img src="/logo.svg" alt="Bank Dinar" />
    <strong>BANK DINAR</strong>
  </div>`

mulai().catch(e => {
  console.error(e)
  root.textContent = 'Data tidak terbaca. Periksa public/data/isi.json.'
})
