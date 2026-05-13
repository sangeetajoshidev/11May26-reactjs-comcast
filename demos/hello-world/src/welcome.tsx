import FullName from "./greet";

type welcomeprops = {
     fname:number,
     lname:string
}

function Welcome({fname,lname}:welcomeprops){
    const title = "Welcome";

     return(
       
        <div>
          <h3>Hello {fname }!!with {lname} there, {title} to react world</h3>
          <FullName fname='firstName' lname='last name'   />  
        </div>
     )

}

export default Welcome;