import { useState } from "react";


function CounterComp (){

 const   [ctr, setCtr ] = useState(0)
 const [color,setColor] = useState("Blue");
 const [make,setMake] = useState("Merc");

    return(

            <div>
               <h3> Value of Counter {ctr} </h3>
               <h3>Car color {color}</h3>
               <h3>Car make {make}</h3>
               <button onClick={()=>setCtr(ctr + 1)}>Increment</button>
               <button onClick={()=>setColor("Grey")}>Change color</button>
               <button onClick={()=>setMake("BMW")}>Change Make</button>

            </div>

    )

}
export default CounterComp;