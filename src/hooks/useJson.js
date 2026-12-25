import { useState, useEffect } from 'react'

// Membaca berkas JSON dari folder public. status: 'memuat', 'siap', atau 'gagal'
export default function useJson(sumber) {
  const [hasil, setHasil] = useState({ data: [], status: 'memuat' })

  useEffect(() => {
    fetch(sumber, { cache: 'no-store' })
      .then(r => r.json())
      .then(data => setHasil({ data, status: 'siap' }))
      .catch(() => setHasil({ data: [], status: 'gagal' }))
  }, [sumber])

  return hasil
}
