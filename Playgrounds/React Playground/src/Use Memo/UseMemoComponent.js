import React, { useMemo, useState } from 'react';

const UseMemoComponent = () => {

    const [count, setCount] = useState(0)
    const [count2, setCount2] = useState(0)

    const [optimize, setOptimize]=useState(true)

    const evenOddFun = () => {
        let i = 0
        while (i < 900000000) {
            i++
        }
        return count % 2 == 0 ? "Even" : "Odd"
    }

    const evenOddFunUsingUseMemo=useMemo(()=>{
        let i = 0
        while (i < 900000000) {
            i++
        }
        return count % 2 == 0 ? "Even" : "Odd"
    
    },[count])




    return (
        <div>
            <div className='d-flex justify-content-around'> <div> useMemo hook</div> <span> <input type="checkbox" value={optimize} checked={optimize} onChange={()=>setOptimize(prev=>!prev)} /></span></div>

            <div className='d-flex justify-content-around'>
                <div>
                    <span className='badge bg-light text-dark'>count 1: </span>{count}
                    <br />
                    <span className='badge bg-warning text-dark text-start'>{optimize? evenOddFunUsingUseMemo:evenOddFun()}</span>
                </div>
                <div><span className='badge bg-light text-dark'>count 2: </span> {count2} </div>
            </div>

            <button className='mx-1 badge btn btn-secondary btn-sm' onClick={() => setCount(prev => prev + 1)}>count 1+</button>
            <button className='mx-1 badge btn btn-secondary btn-sm' onClick={() => setCount2(prev => prev + 1)}>count 2+</button>
        </div>
    );
}

export default UseMemoComponent;
