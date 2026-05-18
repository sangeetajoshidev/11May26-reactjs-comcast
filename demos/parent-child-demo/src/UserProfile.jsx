
const UserProfile = (props)=>{
  



   return(
            <div>
                 <h5> User Profile - Child Comp</h5>
                  <p>Logged in as {props.userName}</p>

                  <button onClick={()=>props.onStatusChange('Online')} >Set Online</button>
                  <button onClick={()=>props.onStatusChange('Away')} >Away</button> 
            </div>
   )


}
export default UserProfile;