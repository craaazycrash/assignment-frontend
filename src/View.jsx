import React, { useEffect, useState } from 'react'
import { Form } from './Form'
import axios from 'axios';

export const View = () => {
  const [viewdata, setViewdata] = useState([]);
  
  useEffect(()=>{
    handlefetch()
  },[])
    
  async function handlefetch() {
    await axios.get(`${import.meta.env.VITE_API_URL}/getting/`).then((res)=>{
      console.log("API DATA:", res.data);  
      setViewdata(res.data);
    })
  }
  
  return (
    <div>
      <Form handlefetch={handlefetch} />

      <table className='table' border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th className='heading'>Name</th>
            <th className='heading'>Email</th>
          </tr>
        </thead>

        <tbody>
          {Array.isArray(viewdata) &&
            viewdata.map((dd, index) => (
              <tr key={index}>
                <td className='content'>{dd.myname}</td>
                <td className='content'>{dd.myemail}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}