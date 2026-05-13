import { useState } from "react";


function CounterComp (){

 const   [ctr, setCtr ] = useState(0)

    return(

            <div>
               <h3> Value of Counter {ctr} </h3>
               <button onClick={()=>setCtr(ctr + 1)}>Increment</button>

            </div>

    )

}
export default CounterComp;