// import React from 'react'

import { useState } from "react"

const FormHandling = () => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = () => {
        setSubmitted(true)
    }
    return (
        <>
            <div className="alert alert-primary">Concept:Input Controll</div>
            <div>
      <h2>User Form</h2>
      <input
        type="text"
        value={name}
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <input
        type="number"
        value={age}
        placeholder="Enter your age"
        onChange={(e) => setAge(e.target.value)}
      />
      <br />
      <button className="btn btn-primary" onClick={handleSubmit}>Submit</button> <br />
     <button  className='btn btn-danger'onClick={()=>setSubmitted(false)}>Reset</button>
      {submitted && (
        <p>
          Name: {name}, Age: {age}
        </p>
      )}
    </div>
  
        </>
    )
}

export default FormHandling