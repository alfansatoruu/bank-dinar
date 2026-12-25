import { useState, useRef } from 'react'
import { Bagian, Gambar } from './Umum.jsx'
import useJson from '../hooks/useJson.js'

const Foto = ({ data }) => (
  <Gambar src={data.foto} alt={data.judul} cadangan={<span className="kosong">Simpan foto: public{data.foto}</span>} />
)

// sumber: alamat berkas JSON di folder public, mis. '/csr/bukti.json'
export default function Galeri({ id, judul, sumber }) {
  const { data: daftar, status } = useJson(sumber)
  const [pilih, setPilih] = useState(null)
  const dialog = useRef(null)
  const pesan = {
    memuat: 'Memuat foto…',
    gagal: `Data foto tidak terbaca. Periksa penulisan public${sumber}.`,
    siap: daftar.length ? '' : 'Belum ada foto.',
  }[status]

  const perbesar = b => { setPilih(b); dialog.current.showModal() }

  return (
    <Bagian id={id} judul={judul}>
      {pesan && <p>{pesan}</p>}
      <div className="galeri">
        {daftar.map(b => (
          <figure key={b.foto + b.judul}>
            <button onClick={() => perbesar(b)} aria-label={'Perbesar ' + b.judul}><Foto data={b} /></button>
            <figcaption><span>{b.jenis}</span><h3>{b.judul}</h3><small>{b.info}</small><p>{b.ket}</p></figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="lihat" onClick={() => dialog.current.close()}>
        {pilih && <><Foto data={pilih} /><h3>{pilih.judul}</h3><p>{pilih.ket}</p></>}
        <button>Tutup</button>
      </dialog>
    </Bagian>
  )
}
