function BoilingVerdict (props){
  
              if(props.temp >= 100)
              return (<h3>Water will boil at {props.temp}</h3>)
              else
              return (<h3>Water will not boil at {props.temp}</h3>)
}

export default BoilingVerdict;