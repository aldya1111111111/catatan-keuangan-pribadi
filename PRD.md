# Product Requirements Document (PRD) — Catatan Keuangan Pribadi

## 1. Tujuan Produk
Aplikasi web untuk mencatat pemasukan dan pengeluaran pribadi, melihat daftar
transaksi, memfilter berdasarkan jenis, dan melihat ringkasan saldo. Data tersimpan
otomatis di browser.

## 2. Pembagian Modul Fitur (Iteratif)

### Iterasi 1: `src/components/TransactionForm.jsx`
- Input teks keterangan (`title`), wajib diisi, maksimal 60 karakter.
- Input angka nominal (`amount`), wajib lebih dari 0.
- Dropdown jenis (`type`): `"Pemasukan"` atau `"Pengeluaran"`.
- Tombol submit nonaktif jika data tidak valid.
- Saat dikirim, memanggil prop `onAddTransaction(newTransaction)` lalu mengosongkan input.

### Iterasi 2: `src/components/TransactionList.jsx`
- Menerima props: `transactions` dan `onDeleteTransaction`.
- 3 tombol filter lokal: `"Semua"`, `"Pemasukan"`, `"Pengeluaran"`.
- Nominal ditampilkan berformat Rupiah (hijau untuk Pemasukan, merah untuk Pengeluaran).
- Pesan informatif jika hasil filter kosong.

### Iterasi 3: `src/components/Summary.jsx`
- Menerima prop: `transactions`.
- Menampilkan total Pemasukan, total Pengeluaran, dan Saldo (Pemasukan - Pengeluaran).

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `transactions` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:

```json
{
  "id": 1734230000000,
  "title": "Gaji Bulanan",
  "amount": 3000000,
  "type": "Pemasukan",
  "date": "2026-12-19"
}
```

## 4. Kriteria Penerimaan (Acceptance Criteria)
1. Pembaruan state wajib immutable (`[...transactions, newTransaction]`, `.filter()`).
2. Data tersimpan di `localStorage` dengan kunci `"keuangan-pribadi-transactions"`.
3. Proyek lolos `npm run build` tanpa error maupun warning.
4. Seluruh fitur berjalan di Production URL Vercel.