// import React from 'react'
interface loginStatusProps  {
    isLoggedIn: boolean;
    userName: string;
}

const LoginStatus = ({isLoggedIn,userName}:loginStatusProps) => {
  return (
      <>
            <p>{isLoggedIn? <b className="alert alert-primary">Welcome Back {userName}</b>:<button className="alert alert-secondary">PleaseLogIN</button>}</p>
      </>
  )
}

export default LoginStatus