import { formatRupiah } from '../utils/formatRupiah';

function Summary({ transactions }) {
  const totalMasuk = transactions
    .filter((t) => t.type === 'Pemasukan')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalKeluar = transactions
    .filter((t) => t.type === 'Pengeluaran')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="ringkasan">
      <div>
        <span>Pemasukan</span>
        <strong className="nominal-pemasukan">{formatRupiah(totalMasuk)}</strong>
      </div>
      <div>
        <span>Pengeluaran</span>
        <strong className="nominal-pengeluaran">{formatRupiah(totalKeluar)}</strong>
      </div>
      <div>
        <span>Saldo</span>
        <strong>{formatRupiah(totalMasuk - totalKeluar)}</strong>
      </div>
    </div>
  );
}

export default Summary;