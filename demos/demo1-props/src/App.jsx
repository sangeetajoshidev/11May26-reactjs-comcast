
import './App.css'
import Welcome from './welcome'
import BoilingVerdict from './boilingVerdict'
function App() {
 

  return (
           <div>
            <h3> App Component</h3>
            <Welcome name='Sara'/>
            <Welcome name='Aakash' />
            <BoilingVerdict temp={10}/>
          </div>
      
  )
}

export default App
