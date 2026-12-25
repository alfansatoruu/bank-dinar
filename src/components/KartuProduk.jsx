import { Tautan, Gambar } from './Umum.jsx'

// data: isi dari public/produk/produk.json. href opsional, menampilkan "Selengkapnya"
export default function KartuProduk({ data, href }) {
  return (
    <div className="kl-grid">
      {data.map(({ judul, teks, kategori, pil, foto }) => (
        <article className="kl" key={judul}>
          <div className="kl-foto">
            <Gambar src={foto} alt={judul} cadangan={<span className="kl-kosong">{foto ? `Simpan foto: public${foto}` : judul}</span>} />
            {kategori && <span className="kl-kategori">{kategori}</span>}
          </div>
          <div className="kl-kepala">
            <h3>{judul}</h3>
            {pil && <span className="kl-pil">{pil}</span>}
          </div>
          <p>{teks}</p>
          {href && <Tautan className="tautan" href={href}>Selengkapnya</Tautan>}
        </article>
      ))}
    </div>
  )
}
