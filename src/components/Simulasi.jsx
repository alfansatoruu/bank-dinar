import { useState } from 'react'

const rupiah = n => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)

function Geser({ label, tampil, nilai, onUbah, min, max, step }) {
  const isi = ((nilai - min) / (max - min)) * 100
  return (
    <label>{label} <b>{tampil}</b>
      <input type="range" min={min} max={max} step={step} value={nilai} style={{ '--isi': `${isi}%` }} onChange={e => onUbah(+e.target.value)} />
    </label>
  )
}

export default function Simulasi() {
  const [setoran, setSetoran] = useState(1000000)
  const [bulan, setBulan] = useState(24)

  return (
    <section id="simulasi" className="bagian simulasi">
      <div>
        <h2 className="judul">Rencanakan tabungan Anda</h2>
        <p>Geser untuk mengatur setoran dan jangka waktu.</p>
        <Geser label="Setoran per bulan" tampil={rupiah(setoran)} nilai={setoran} onUbah={setSetoran} min={100000} max={10000000} step={100000} />
        <Geser label="Lama menabung" tampil={`${bulan} bulan`} nilai={bulan} onUbah={setBulan} min={6} max={60} step={6} />
      </div>
      <div className="hasil" aria-live="polite">
        <span>Total setoran Anda</span>
        <strong>{rupiah(setoran * bulan)}</strong>
        <small>Belum termasuk bagi hasil, pajak, dan biaya.</small>
      </div>
    </section>
  )
}
