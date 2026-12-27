import SoundButton from './SoundButton'
import Timer from './Timer'
import './App.css'

function App() {

  return (
    <div className="min-vh-100 d-flex align-items-center">
      <div className="container">
        <Timer />
        <SoundButton />
        <div className="row gx-4 gy-4 mazo">
          {Array.from({ length: 8 }, (_, i) => (
            <div className="col-3" key={i}>
              <div className="carta">
                <img
                  src="/src/assets/carta-reverso.png"
                  alt="Carta boca abajo"
                  className="w-100 h-100"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
