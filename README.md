# Bank Dinar

Website PT BPRS Dinar Ashri (Bank Dinar), bank syariah yang melayani masyarakat Nusa Tenggara Barat. Dibuat dengan React dan Vite.

## Demo

**[Buka demo website](https://6b2e320cafd08c64697b5fc7--bank-dinar.netlify.app/)**

> Situs ini masih dalam pengembangan. Sebagian teks dan foto masih berupa contoh.

## Fitur

- Informasi produk, layanan, dan deposito
- Simulasi tabungan
- Kurs mata uang (kurs referensi pasar, bukan kurs transaksi Bank Dinar)
- Daftar kantor beserta peta
- Beasiswa, CSR dan zakat, berita, serta edukasi keuangan
- Dua bahasa: Indonesia dan Inggris
- Tampilan menyesuaikan HP, tablet, dan desktop

## Menjalankan di komputer

Siapkan [Node.js](https://nodejs.org) versi LTS, lalu jalankan:

```bash
git clone https://github.com/alfansatoruu/bank-dinar.git
cd bank-dinar
npm install
npm run dev
```

Buka alamat yang muncul di terminal.

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat versi produksi di folder `dist` |
| `npm run preview` | Melihat hasil build |

## Struktur folder

```
public/          gambar, data JSON, dan terjemahan
src/
  components/    komponen yang dipakai ulang
  pages/         halaman
  data/          isi teks
  hooks/         React hooks
  styles/        CSS
  bahasa.js      pengaturan bahasa
```

## Mengubah isi situs

| Isi | File |
|---|---|
| Produk dan layanan | `public/produk/produk.json` |
| Banner promo | `public/iklan/iklan.json` |
| Bukti penyaluran CSR | `public/csr/bukti.json` |
| Penghargaan | `public/penghargaan/penghargaan.json` |
| Data umum | `public/data/isi.json` |
| Terjemahan Inggris | `public/bahasa/en.json` |

Setiap teks Indonesia yang baru perlu ditambahkan juga ke `en.json`.

## Deploy

Situs di-deploy ke Netlify dengan pengaturan berikut:

- Build command: `npm run build`
- Publish directory: `dist`