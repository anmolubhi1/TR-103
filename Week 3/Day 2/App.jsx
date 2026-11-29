import React from 'react';
import {useState} from 'react';

const App = () => {
  // const [count, setCount] = useState(0)
  const [string, setString] = useState("")
  // const [data, setData] = useState({
  //   name: "",
  //   count: 0
  // })

  const [arr, setArr] = useState([])

  //data is an object -> key-value pair 
  return (
    <>
    {/* <h1>{count}</h1>
    <button onClick={()=>{setCount((prev)=>prev + 1)}}>Increment</button> */}
    {/* <h1>{string}</h1> */}
    {/* <h1>{arr}</h1> */}
    {/* <input type="text" value={string} onChange={(e)=>{setString(e.target.value)}}/> */}
    {/* <button onClick={()=>{setArr([...arr,string])}}>Add</button> */}

    
    {/* <h1>{data.name}</h1>
    <h2>{data.count}</h2>
    <button onClick={()=>{setData({...data, count: data.count+1})}}>increment</button>
    <input type="text" value={data.name} onChange={(e)=>{setData({...data, name: e.target.value})}}/> */}
    


    </>
  )
}

export default App