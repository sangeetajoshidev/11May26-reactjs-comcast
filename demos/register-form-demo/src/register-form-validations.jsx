import { useState } from "react";

const RegisterFormValidations = ()=>{

      const [formData,setFormData] = useState({

            firstName:'',
            lastName:'',
            email:'',
            password:'',
            confirmPassword:''
      })
      
      const [erros,setErrors] =useState({});

      const validate=(name,value)=>{

            switch(name)
            {

              case 'firstName':
              case 'lastName':
                  return value.length < 2 ? 'Must be at least 2 characters':''
              case 'email':
                  return !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)?
                  'Invalid email format' :'';
              case 'password':
                  return value.length < 6 ?'password min length 6 chars':'';

              case 'confirmPassword':
                  return value !== formData.password ? 'Passwords do not match':''
              default:
              return ''
            }
      }
       const handleChange =(e)=>{
           const {name,value}         =   e.target;
           setFormData(prev=>({...prev,[name]:value}));
           const errorMessage = validate(name,value);
           setErrors(prev => ({...prev,[name]:errorMessage}));
       }

       const handleSubmit = (e)=>{
                  e.preventDefault();

                  //if(formData.password !== formData.confirmPassword)
                 // alert("Passwords do not match")
                  console.log("Submitted form data for user",formData.firstName);


       }
      

      return(

               <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* Field Factory - reusable pattern */}
        {[
          { name: 'firstName', label: 'First Name', type: 'text' },
          { name: 'lastName', label: 'Last Name', type: 'text' },
          { name: 'email', label: 'Email', type: 'email' },
          { name: 'password', label: 'Password', type: 'password' },
          { name: 'confirmPassword', label: 'Confirm Password', type: 'password' },
        ].map((field) => (
          <div key={field.name}>
            <input
              type={field.type}
              name={field.name}
              placeholder={field.label}
              value={formData[field.name ]}
              onChange={handleChange}
              style={{ 
                width: '100%', 
                padding: '8px', 
                borderColor: errors[field.name ] ? 'red' : '#ccc' 
              }}
            />
            {errors[field.name] && (
              <span style={{ color: 'red', fontSize: '12px' }}>
                {errors[field.name ]}
              </span>
            )}
          </div>
        ))}

        <button type="submit" style={{ padding: '10px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
          Create Account
        </button>
      </form>

      )
}
export default RegisterFormValidations;