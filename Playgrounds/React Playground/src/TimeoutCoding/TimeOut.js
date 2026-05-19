import React, { useEffect, useState } from 'react';

const TimeOut = () => {
    const[count, setCount]=useState(0)
    const[start,setStart]=useState(false)
    const[incCount, setIncCount]=useState(1)

useEffect(()=>{
    let a;
    if(start){
      a=  setInterval(()=>{
            setCount(prev=>prev+Number(incCount))
        },1000)
    }
    return ()=>clearInterval(a)
},[start,incCount])

const reset=()=>{
    setCount(0)
    setIncCount(1)
    setStart(false)
}

    return (
        <div>
            <div>{count}</div>
            <input type='number'className='mb-1' min={1} value={incCount} onChange={(e)=>setIncCount(e.target.value)}/>
            <button  className='mx-1 btn btn-secondary btn-sm' onClick={()=>setStart(prev=>!prev)}>Start</button>
            <button  className='mx-1 btn btn-secondary btn-sm' onClick={()=>setStart(false)}>Stop</button>
            <button  className='mx-1 btn btn-secondary btn-sm' onClick={()=>reset(false)}>reset</button>
        </div>
    );
}

export default TimeOut;
