import React from 'react'
const Table = (props) => {
  return (
    <table className="table text-center">
        <thead>
            <tr>
                <th className="p-3">Id</th>
                <th className="p-3">Firstname</th>
                <th className="p-3">Lastname</th>
                <th className="p-3">Email</th>
                <th className='p-3'>Gender</th>
                <th className="p-3">Ip Address</th>
            </tr>
        </thead>
        <tbody>
            {props.users.map(user=>(
            <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.first_name}</td>
                <td>{user.last_name}</td>
                <td>{user.email}</td>
                <td>{user.gender}</td>
                <td>{user.ip_address}</td>
            </tr>
            ))}
        </tbody>
    </table>
  )
}

export default Table