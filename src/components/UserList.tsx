// import React from 'react'
type User= {
    id: number;
    name: string;
}


type userListProps={
    users: User[];
}

const UserList:React.FC<userListProps> = ({users}) => {
  return (
      <>
          <div className="border border-dark">
              <h1>Render the array of object with index number</h1>
              <ul>
                  {users.map((user, index) => (
                      <li key={user.id}>{index+1}.{user.name}</li>
                  ))}
              </ul>
        </div>
      </>
  )
}

export default UserList