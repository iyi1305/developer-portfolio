import Navbar from './components/layout/Navbar/Navbar'

function App() {
  return (
    <>
      <Navbar />

      <main id="home" className="container section">
        <h1>
          Software engineer.
          <br />
          <span className="text-primary">
            Business brain.
          </span>
        </h1>
      </main>
    </>
  )
}

export default App