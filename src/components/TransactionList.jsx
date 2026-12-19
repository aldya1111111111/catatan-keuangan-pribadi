import { useState } from 'react';
import { formatRupiah } from '../utils/formatRupiah';

function TransactionList({ transactions, onDeleteTransaction }) {
  const [filter, setFilter] = useState('Semua');

  const filtered = transactions.filter((t) => filter === 'Semua' || t.type === filter);

  return (
    <div>
      <div className="baris">
        {['Semua', 'Pemasukan', 'Pengeluaran'].map((status) => (
          <button
            key={status}
            type="button"
            className={`tombol tombol-filter ${filter === status ? 'aktif' : ''}`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="kosong">Tidak ada transaksi pada kategori ini.</p>
      ) : (
        <ul className="daftar">
          {filtered.map((t) => (
            <li key={t.id} className="item">
              <span className="judul">
                {t.title}
                <br />
                <span className="tanggal">{t.date}</span>
              </span>
              <span
                className={t.type === 'Pemasukan' ? 'nominal-pemasukan' : 'nominal-pengeluaran'}
              >
                {t.type === 'Pemasukan' ? '+' : '-'} {formatRupiah(t.amount)}
              </span>
              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteTransaction(t.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;