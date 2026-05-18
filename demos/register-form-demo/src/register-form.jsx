import { useState } from "react";

const RegisterForm = ()=>{

      const [formData,setFormData] = useState({

            firstName:'',
            lastName:'',
            email:'',
            password:'',
            confirmPassword:''
      })

       const handleChange =(e)=>{
           const {name,value}         =   e.target;
           setFormData(prev=>({...prev,[name]:value}));

       }

       const handleSubmit = (e)=>{
                  e.preventDefault();

                  if(formData.password !== formData.confirmPassword)
                  alert("Passwords do not match")
                  console.log("Submitted form data for user",formData.firstName);


       }
      

      return(

              <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap: '10px'}} >
                <input type="text" name = "firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange}></input>
                <input type="text" name = "lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange}></input>
                <input type="email" name = "email" placeholder="Email" value={formData.email} onChange={handleChange}></input>
                <input type="password" name = "password" placeholder="Password" value={formData.password} onChange={handleChange}></input>
                <input type="password" name = "confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange}></input>
                <button type = "submit" >Register</button>
              </form>

      )
}
export default RegisterForm;