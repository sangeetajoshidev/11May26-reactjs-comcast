import { useEffect, useState } from "react";
function UseEffectCleanup(){

    const [seconds,setSeconds]=useState(0);
    const[date,setDate]= useState(new Date());
    
    useEffect(()=>{
        const timer =  setInterval(()=>{
            setSeconds((seconds)=>seconds +1)
            setDate(new Date())
        },1000)

       return()=>{clearInterval(timer)}
    },[])
    
    return(
              <div>
             <h3>Current time  {seconds} </h3>
             <h3>Current date and time {date.getDate()+"-"
                                        +date.getHours()+"-"
                                        +date.getMinutes()+"-"
                                        +date.getSeconds()              
                
                
                }</h3>
             </div>
    )
}
export default UseEffectCleanup;