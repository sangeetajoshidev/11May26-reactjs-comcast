import { NavLink, Outlet } from 'react-router'
const MainLayout = ()=>{

      return(

           <div>
                <h4>Main Layout</h4>
                <ul>
                <nav>
                <li>
                <NavLink to="/home" >Home</NavLink>
                </li>
                <li>
                <NavLink to="/about" >About</NavLink>
                </li>
                <li>
                <NavLink to="/contact" >Contact</NavLink>
                </li>
                </nav>
                </ul>
               

           </div>



      )
}
export default MainLayout;