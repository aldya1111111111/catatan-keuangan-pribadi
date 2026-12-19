import './App.css';
import Summary from './components/Summary';

// di dalam return, tepat setelah </header>:
<section className="kartu">
  <h2>Ringkasan</h2>
  <Summary transactions={transactions} />
</section>

function App() {
  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Pribadi</h1>
        <p>Spec-Driven Vibe Coding, GitHub Workflow & Vercel</p>
      </header>
    </div>
  );
}

export default App;