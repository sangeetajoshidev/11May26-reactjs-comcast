import { useParams } from "react-router"
import {useNavigate} from "react-router"
const CarDetails = (props)=>{

     const {id}  = useParams();
     const navigate = useNavigate();

     const car = props.data.find(car => car.id === Number(id));

     if(!car){
          return(
             <div>
                <h3>Car not found</h3>
                <button onClick = {()=>navigate('/cars')}  >Go back</button>
             </div>
          )
      }

      return (
                <div>
                     <h2>{car.name}</h2>
                     <div><img src={car.media}></img></div>
                     <div>{car.price}</div>
                     <ul>
                          <h3>
                          <li>Make {car.make}</li>
                          <li>Model {car.model}</li>
                          <li>Year {car.year}</li>
                          </h3>


                     </ul>



                </div>

      )
   }
   export default CarDetails;

               



      