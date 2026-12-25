// Kartu 3D yang miring dan berkilau mengikuti kursor
export default function KartuBank() {
  const gerak = e => {
    const kotak = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - kotak.left) / kotak.width
    const y = (e.clientY - kotak.top) / kotak.height
    const gaya = e.currentTarget.style
    gaya.setProperty('--miring-x', `${(0.5 - y) * 18}deg`)
    gaya.setProperty('--miring-y', `${(x - 0.5) * 22}deg`)
    gaya.setProperty('--kilau-x', `${x * 100}%`)
    gaya.setProperty('--kilau-y', `${y * 100}%`)
  }

  return (
    <div className="panggung" onPointerMove={gerak} onPointerLeave={e => e.currentTarget.removeAttribute('style')}>
      <div className="kartu-bank">
        <b>Bank Dinar</b>
        <span className="chip" />
        <span className="nomor">•••• •••• •••• ••••</span>
        <span>Nama Nasabah</span>
      </div>
    </div>
  )
}
