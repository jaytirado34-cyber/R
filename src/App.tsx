import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header className="app-header">
        <h1>Welcome to R</h1>
        <p className="tagline">Launchpad Engineering — frontend</p>
      </header>

      <main>
        <div className="card">
          <p>Edit <code>src/App.tsx</code> and save to see changes.</p>
          <button onClick={() => setCount((c) => c + 1)}>
            count is {count}
          </button>
        </div>
      </main>
    </div>
  )
}

export default App