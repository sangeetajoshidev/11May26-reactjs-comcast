function ShowTime(){
   const timeOfDay = new Date().getHours();
     

     return (
       <div>
          <h1>Show time comp!!!</h1>
          <h2>Time of day {timeOfDay}</h2>
          
      </div>
  )



}
export default ShowTime;