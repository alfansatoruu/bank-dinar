import { useState } from 'react'
import { Bagian } from './Umum.jsx'
import useJson from '../hooks/useJson.js'
import { bahasa } from '../bahasa.js'

const SUMBER = 'https://open.er-api.com/v6/latest/USD'
const mataUang = {
  USD: 'Dolar Amerika', SAR: 'Riyal Arab Saudi', MYR: 'Ringgit Malaysia', SGD: 'Dolar Singapura',
  AUD: 'Dolar Australia', EUR: 'Euro', IDR: 'Rupiah',
}
const angka = n => new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(n)

export default function Kurs() {
  const { data, status } = useJson(SUMBER)
  const [jumlah, setJumlah] = useState('1')
  const [dari, setDari] = useState('SAR')
  const [ke, setKe] = useState('IDR')
  const [putar, setPutar] = useState(0)

  const rates = data.rates
  const nilai = (a, b) => rates[b] / rates[a]
  const tukar = () => { setDari(ke); setKe(dari); setPutar(putar + 180) }

  const pilihan = (label, isi, ubah) => (
    <select aria-label={label} value={isi} onChange={e => ubah(e.target.value)}>
      {Object.entries(mataUang).map(([kode]) => <option key={kode} value={kode}>{kode}</option>)}
    </select>
  )

  return (
    <Bagian id="kurs" judul="Kurs mata uang">
      <div>
        {!rates ? (
          <p>{status === 'memuat' ? 'Memuat kurs…' : 'Kurs belum bisa dimuat. Periksa koneksi internet, lalu muat ulang halaman.'}</p>
        ) : (
          <div className="kurs">
            <ul className="kurs-daftar">
              {Object.keys(mataUang).filter(k => k !== 'IDR').map((kode, i) => (
                <li key={kode} style={{ animationDelay: `${i * 70}ms` }}>
                  <button title={mataUang[kode]} aria-pressed={dari === kode} onClick={() => { setDari(kode); setKe('IDR') }}>
                    <img src={`https://flagcdn.com/w80/${kode.slice(0, 2).toLowerCase()}.png`} alt="" />
                    <span>{kode}</span><b>Rp{angka(nilai(kode, 'IDR'))}</b>
                  </button>
                </li>
              ))}
            </ul>
            <div className="kurs-hitung">
              <h3>Konversi</h3>
              <div className="kurs-isian">
                <input type="number" min="0" aria-label="Jumlah" value={jumlah} onChange={e => setJumlah(e.target.value)} />
                {pilihan('Dari mata uang', dari, setDari)}
              </div>
              <button className="kurs-tukar" style={{ rotate: `${putar}deg` }} onClick={tukar} aria-label="Tukar mata uang">⇅</button>
              <div className="kurs-isian">
                <output className="ganti" key={dari + ke + jumlah}>{angka(Math.max(0, Number(jumlah)) * nilai(dari, ke))}</output>
                {pilihan('Ke mata uang', ke, setKe)}
              </div>
              <p>1 {dari} = {angka(nilai(dari, ke))} {ke}</p>
            </div>
          </div>
        )}
        <p className="kurs-catatan">
          Kurs referensi pasar, diperbarui harian, bukan kurs transaksi Bank Dinar.
          {rates && ` Data per ${new Date(data.time_last_update_unix * 1000).toLocaleDateString(bahasa === 'en' ? 'en-GB' : 'id-ID', { dateStyle: 'long' })}.`}
        </p>
      </div>
    </Bagian>
  )
}