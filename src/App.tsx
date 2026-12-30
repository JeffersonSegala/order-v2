import './App.css'
import Header from './Components/Header';
import OnlineMembers from './Components/OnlineMembers/OnlineMembers'
import { OrderProvider } from './contexts/OrderContext';

function App() {

  return (
    <OrderProvider>
      <div className="App">
        <Header />

        <div className='windowsContainer windowsContainer--stacked'>
          <div>
            <OnlineMembers />
          </div>
        </div>

      </div>
    </OrderProvider>
  )
}

export default App
