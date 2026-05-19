import React from 'react';
import HOC from './HOC';

const Wcomp2 = (props) => {

    const {inc, setInc}=props
    
    return (
        <div>
            <div>{inc}</div>
            <button style={{backgroundColor:"green"}} onClick={()=>setInc(prev=>prev+2)}>button1</button>
        </div>
    );
}

export default HOC(Wcomp2);
