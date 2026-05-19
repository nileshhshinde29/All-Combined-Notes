import React from 'react';
import HOC from './HOC';

const Wcomp1 = (props) => {

    const {inc, setInc}=props
    return (
        <div >
            <div>{inc}</div>
            <button style={{backgroundColor:"red"}} onClick={()=>setInc(prev=>prev+1)}>button1</button>
        </div>
    );
}

export default HOC(Wcomp1);
