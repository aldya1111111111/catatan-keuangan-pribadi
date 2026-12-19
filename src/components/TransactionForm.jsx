import { useState } from 'react';

function TransactionForm({ onAddTransaction }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('Pengeluaran');

  const nominal = Number(amount);
  const terlaluPanjang = title.length > 60;
  const tidakValid = title.trim() === '' || terlaluPanjang || !(nominal > 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tidakValid) return;
    onAddTransaction({
      id: Date.now(),
      title: title.trim(),
      amount: nominal,
      type,
      date: new Date().toISOString().slice(0, 10),
    });
    setTitle('');
    setAmount('');
    setType('Pengeluaran');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris">
        <input
          className="input"
          type="text"
          placeholder="Keterangan (maks. 60 karakter)..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="input"
          type="number"
          min="1"
          placeholder="Nominal (Rp)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select className="select" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Pemasukan">Pemasukan</option>
          <option value="Pengeluaran">Pengeluaran</option>
        </select>
        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah
        </button>
      </div>
      {terlaluPanjang && (
        <p className="galat">Keterangan maksimal 60 karakter ({title.length}/60).</p>
      )}
    </form>
  );
}

export default TransactionForm;