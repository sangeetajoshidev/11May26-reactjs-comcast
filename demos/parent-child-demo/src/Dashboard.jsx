import { useState } from "react";
import UserProfile from "./UserProfile";
const Dashboard = ()=>{
     const [status,setStatus]= useState("unknown")
     const[user]= useState("Alex");

    const handleStatusUpdate = (newStatus)=>{setStatus(newStatus)}

     return(

                 <div>
                     <h3>Dashboard - Parent comp</h3>
                     <h4>The User Status is {status}</h4>

                     <UserProfile userName={user}  onStatusChange= {handleStatusUpdate}/>


                 </div>



     )





}
export default Dashboard;