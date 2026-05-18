const UserService = ()=>{

      

}
export default UserService;


export const fetchUsers = async()=>{
            const response  = await fetch('https://jsonplaceholder.typicode.com/users');
     
            const data= response.json();
             
            console.log(data)
            return data;

      }