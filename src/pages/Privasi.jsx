import { Bagian, GridKartu } from '../components/Umum.jsx'
import { judul, bagian } from '../data/privasi.js'

export default function Privasi() {
  return (
    <Bagian id="privasi" judul={judul} draf>
      <GridKartu data={bagian} />
    </Bagian>
  )
}
