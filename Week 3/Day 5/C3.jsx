import React, { useContext } from 'react'
import counterContext from '../../Context/context'

const C3 = () => {
     const {count, increment, decrement} = useContext(counterContext)
  return (
    <>
    <h1>{count}</h1>
    <button onClick={()=>{increment()}}>+ </button>
    <button onClick={()=>decrement()}>- </button>
    </>
  )
}

export default C3