import React, { useState } from 'react';

const HOC = (Wcomponent) => {
   
    function MyFun(){
        const[ inc, setInc]=useState(0)

         return (
        <div>
            <Wcomponent inc={inc} setInc={setInc}/>
        </div>
    );
    }

    return MyFun
}

export default HOC;
