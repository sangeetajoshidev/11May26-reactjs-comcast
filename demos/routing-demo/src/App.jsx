import './App.css'
import {BrowserRouter,Route,Routes} from 'react-router'
import Home from './home'
import Contact from './contact'
import About from './About'
import MainLayout from './mainlayout'

function App() {
  

  return (
            <div>
              Routing Demo

              <BrowserRouter>
                <Routes>
                 <Route path='/' element = {<MainLayout/>}></Route>
                 <Route path='/home' element = {<Home/>}></Route>
                 <Route path='/about' element = {<About/>}></Route>
                 <Route path='/contact' element = {<Contact/>}></Route>
                            
               </Routes>
              </BrowserRouter>

   


            </div>
      
  )
}

export default App
