import React, { useState } from 'react';
import { createContext } from 'react';
import Chiled from './Chiled';

export const myContext=createContext()
const CreateC = () => {

    const[count, setCount]=useState(0)

    return (
        <myContext.Provider value={{count, setCount}}>
            <Chiled/>
        </myContext.Provider>
    );
}

export default CreateC;
