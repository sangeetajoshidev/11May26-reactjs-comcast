import { useEffect, useState } from "react"

function TitleChangeComp(){

   const [counter,setCounter] = useState(100)
   
   useEffect( ()=>{
        document.title = `You clicked ${counter} times`
       }

   )

   return(
                <div>
                <h3> Value of Counter {counter} </h3>
               
               <button onClick={()=>setCounter(counter + 1)}>Increment</button>
                </div>
   )

}
export default TitleChangeComp;