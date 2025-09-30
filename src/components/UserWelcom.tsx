// import/? React from 'react'
//*Note-In this components we work with props using type functionn of typescript
//*we define the props type and implemant in react using "type" function
type UserWelcomeProps = {
    name: string;
    age: number;
    isActive: boolean;
}

const UserWelcom = (props:UserWelcomeProps) => {
  return (
      <div className="border border-dark">
          <h1>Welcome Mr {props.name}</h1>
          <h1>You'r Age is{props.age}</h1>
          <h3>{props.isActive?"You are the member of our club":"Please renew your subscription"}</h3>
      </div>
  )
}

export default UserWelcom