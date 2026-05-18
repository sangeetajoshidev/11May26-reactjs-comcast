import './App.css'
import CounterComp from './ctr-comp'
import TitleChangeComp from './titleChange'
import UseEffectCleanup from './useEffectcleanUp'

function App() {
 

  return (
          <div>
          <h3>State hook demo</h3>
          <CounterComp />
          <TitleChangeComp />
          <UseEffectCleanup />
          <cleanUpDemo />
          </div>
  )
}

export default App
