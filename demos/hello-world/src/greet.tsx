function FullName (props){

      return(
              <div>
             <h2>This is a FullName component</h2>   
            <h3>{props.fname}</h3>
            <h3>{props.lname}</h3>
              </div>

      )

}

export default FullName;