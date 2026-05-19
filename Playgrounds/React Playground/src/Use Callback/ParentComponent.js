import React, { useCallback, useState } from 'react';
import Child from './Child';

const ParentComponent = () => {

    const[count, setCount]=useState(0)
    const[count2, setCount2]=useState(0)
    const [optimize, setOptimize]=useState(true)

    

    const callbackFunction =()=>{

    }

    const callbackFunctionUsingUseCallback=useCallback(()=>{
        
    },[])


    return (
         <div>
            <div className='d-flex justify-content-around'> <div> useCallback hook</div>  <span> <input type="checkbox" value={optimize} checked={optimize} onChange={()=>setOptimize(prev=>!prev)} /></span></div>

            <div className='d-flex justify-content-around'>
                <div>
                    <span className='badge bg-light text-dark'>count 1: </span>{count}
                    <br />
                </div>
                <Child count2={count2} callbackFunction={optimize ?callbackFunctionUsingUseCallback: callbackFunction}/>
            </div>

            <button className='mx-1 badge btn btn-secondary btn-sm' onClick={() => setCount(prev => prev + 1)}>count 1+</button>
            <button className='mx-1 badge btn btn-secondary btn-sm' onClick={() => setCount2(prev => prev + 1)}>count 2+</button>
        </div>
    );
}

export default ParentComponent;
