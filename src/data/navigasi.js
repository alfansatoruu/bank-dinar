import { isi } from './isi.js'

export const { menuKaki, menuUtama } = isi.navigasi

// Halaman -> daftar alamat (#...) yang membukanya
const alamat = {
  tentang: ['tentang', 'visi', 'budaya', 'penghargaan'],
  layanan: ['layanan', 'produk', 'deposito', 'simulasi', 'rekening'],
  csr: ['csr', 'bukti'],
  beasiswa: ['beasiswa'],
  informasi: ['informasi', 'berita', 'edukasi', 'kisah'],
  privasi: ['privasi'],
  karir: ['karir'],
  kontak: ['kontak', 'kantor'],
}

export const cariHalaman = hash =>
  Object.keys(alamat).find(halaman => alamat[halaman].includes(hash)) ?? 'beranda'

