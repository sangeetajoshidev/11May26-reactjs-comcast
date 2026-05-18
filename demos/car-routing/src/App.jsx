import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router'
import MainLayout from './mainlayout'
import CarList from './CarList'
import CarDetails from './Car-Details'
import {data } from './cardb';

function App() {
  
  return (
    <div>
      <h3> Car Routing Demo</h3>
      <BrowserRouter>
        <Routes>
          <Route path="/" element = {<MainLayout />}/>
          <Route path="/cars" element ={<CarList data={data} />} />
          <Route path="/cars/:id" element={<CarDetails data={data}/> }/>

        </Routes>
      </BrowserRouter>
    </div>
      
  )
}

export default App
