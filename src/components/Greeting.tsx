interface GreetProps{
    name1: string;
    age?: number;
    isMember: boolean;
}


const Greeting = (props:GreetProps) => {
  return (
      <>
      {/* Exercise-2-create a greeting components and pas data via props */}
          <div className="border border-style">
            <h1>
                  Mr {props.name1} <br />
                  Your Age {props.age} <br />
                  {props.isMember?'Welocme back':'Please Join us'}
            </h1>
          </div>  
         
      </>
  )
}

export default Greeting