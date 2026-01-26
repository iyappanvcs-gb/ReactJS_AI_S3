import React from 'react'

function Employee() {
    const empdetails =[{
        name: "John Doe",
        id: "E123",
        department: "Engineering"
    },{
        name: "John Doe",
        id: "E123",
        department: "Engineering"
    }] ;
  return (
    <div>Employee
        {empdetails.map((emp) => (
            <Employee {...emp}/>
        ))}
    </div>
  )
}

export default Employee