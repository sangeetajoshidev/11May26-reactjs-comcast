

import {Link} from 'react-router'

const CarList = (props)=>{


         return(

                <div>

                     <h2>Super Car Collection</h2>
                     
                     <div>

                        {
                               props.data.map((car)=>(
                                <Link 
                                  key = {car.id}
                                  to = {`/cars/${car.id}`}>
                                  <img 
                                    src = {car.media} 
                                    alt=  {car.name}></img>
                                  <h3>{car.name}</h3>
                                  <p>{car.year}</p>
                                  </Link>

                           ))





                       
                       
                       }
       
                     </div>

                </div>
         )



}
export default CarList;