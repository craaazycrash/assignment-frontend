import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios';  

export const Form = ({editdata,handlefetch}) => {
    const [myname,setMyname] = useState('');
    const [myemail,setMyemail] = useState('');

    async function handlesubmit(e) {
        e.preventDefault();
        await axios.post(`${import.meta.env.VITE_API_URL}/pushing/`,{myname,myemail}).then((res)=>{
            console.log(res.data);
            handlefetch();
                if(res.data) {
                    alert(res.data);
                }
                else{
                    alert("Check the data");
                }   
            })       
    }

  return (
    <div>    
        <form className='main' onSubmit={handlesubmit}>
            <div className="input-group">
                <input
                    required
                    type="text"
                    name="text"
                    autoComplete="off"
                    className="input"
                    value={myname}
                    onChange={(e) => setMyname(e.target.value)}
                />
                <label className="user-label">Name</label>
            </div>
            <div className="input-group">
                <input
                    required
                    type="text"
                    name="text"
                    autoComplete="off"
                    className="input"
                    value={myemail}
                    onChange={(e) => setMyemail(e.target.value)}
                />
                <label className="user-label">Email id</label>
            </div>                
            <button type='submit'><span className="shadow"></span>
  <span className="edge"></span>
  <span className="front text">Submit
  </span></button>
        </form> 
    </div>
  )
}
