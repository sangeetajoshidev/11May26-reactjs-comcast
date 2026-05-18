import { useEffect, useState } from "react";
import UserService, { fetchUsers } from './userService';

const UserList = ()=>{

   const [users,setUsers]=useState([]);


         useEffect(()=>{
            const data =fetchUsers();
            data.then(setUsers[data]);
            console.log("data",data);
            


         },[])

         return(

                  <div>
                    <h3> User Data</h3>
    
                        {users}

                 </div>

         )

}
export default UserList;