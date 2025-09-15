import './ApiAssn.css'
import {useState,useEffect} from 'react'

 function ApiAssn(){
    //state
    let [users,setUsers]=useState([])
    //api req
    async function getUsersDataFromAPI(){
        let res=await fetch('https://jsonplaceholder.typicode.com/users')
        let users=await res.json()
        setUsers(users)
    }
    
    useEffect(()=>{
        getUsersDataFromAPI()
    },[])

    return(
       <div className='container' >
         <h2>API Req</h2>
         <div className="user-card">

                       {
                           users.map(userObj=><div key={userObj.id} className="card">
                            <p>ID:{userObj.id}</p>
                            <p>Name:{userObj.name}</p>
                            <p>UserName:{userObj.username}</p>
                            <p>Email:{userObj.email}</p>
                            <p> Address:{JSON.stringify(userObj.address)}</p>
                             <p>Phone:{userObj.phone}</p>
                              <p>Website:{userObj.website}</p>
                              <p>Company:{userObj.company.name},<br/>{userObj.company.catchPhrase},<br/>{userObj.company.bs}</p>
                            </div>)
                         }
                         </div>
        {/* table of users */}
        {/* <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>UserName</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Phone</th>
                    <th>Website</th>
                    <th>Company</th>
                </tr>
            </thead>
            <tbody>
                {
                    users.map(userObj=><tr key={userObj.id}>
                        <td>{userObj.id}</td>
                         <td>{userObj.name}</td>
                          <td>{userObj.username}</td>
                           <td>{userObj.email}</td>
                            <td><pre>{JSON.stringify(userObj.address,null,2)}</pre></td>
                             <td>{userObj.phone}</td>
                              <td>{userObj.website}</td>
                              <td>{userObj.company.name},<br/>{userObj.company.catchPhrase},<br/>{userObj.company.bs}</td>

                    </tr>)
                }
            </tbody>
        </table> */}
      </div>
    )
 }
  export default ApiAssn;