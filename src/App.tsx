import './App.css'
import Header from './Components/Header';
import OnlineMembers from './Components/OnlineMembers/OnlineMembers'
import Window from './Components/Window/Window';
import { OrderProvider } from './contexts/OrderContext';
import retropvp2026 from '/retropvp2026.png'

function App() {

  return (
    <OrderProvider>
      <div className="App">
        <Header />

        <div className='windowsContainer windowsContainer--stacked'>
          <div>
            <OnlineMembers />
          </div>
            <div>
              <img src={retropvp2026} alt="retropvp2026" />
            </div>
        </div>

        <div className='windowsContainer'>
          <div style={{paddingTop: '2rem'}}>
            <Window title="Meu fã Nº1" isOpen={false}>
              <video className="featuredVideo" controls preload="metadata">
                <source src="/ups.mp4" type="video/mp4" />
                Seu navegador não suporta a reprodução de vídeo.
              </video>
              <video className="featuredVideo" controls preload="metadata">
                <source src="/xolpicjacare.mp4" type="video/mp4" />
                Seu navegador não suporta a reprodução de vídeo.
              </video>
            </Window>
          </div>
        </div>

      </div>
    </OrderProvider>
  )
}

export default App
