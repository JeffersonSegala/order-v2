import './App.css'
import Header from './Components/Header';
import OnlineMembers from './Components/OnlineMembers/OnlineMembers'
import KillFeed from './Components/KillFeed/KillFeed';
import Window from './Components/Window/Window';
import { OrderProvider } from './contexts/OrderContext';

function App() {
  const showOnlyOnlineMembers =
    new URLSearchParams(window.location.search).get('view') === 'online-members';

  return (
    <OrderProvider>
      <div className="App">
        <Header />

        <div className='windowsContainer windowsContainer--stacked'>
          <div>
            <OnlineMembers />
          </div>
          {!showOnlyOnlineMembers && (
            <div>
              <KillFeed />
            </div>
          )}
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
