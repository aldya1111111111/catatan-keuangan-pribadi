// 1. import baru (di bawah import TransactionForm)
import TransactionList from './components/TransactionList';

// 2. handler baru (di bawah handleAddTransaction)
const handleDeleteTransaction = (id) => {
  setTransactions(transactions.filter((t) => t.id !== id));
};

// 3. ganti <p>Total transaksi...</p> dengan:
<section className="kartu">
  <h2>Daftar Transaksi</h2>
  <TransactionList
    transactions={transactions}
    onDeleteTransaction={handleDeleteTransaction}
  />
</section>