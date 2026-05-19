import React from 'react';
import { useContext } from 'react';
import { myContext } from './CreateC';

const Chiled = () => {

    const { count, setCount } = useContext(myContext)
    return (
        <div>
            <div>Context API</div>
            <div style={{ display: 'flex', justifyContent: "center" }}>

                <small>{count}</small>
                <button onClick={() => setCount(prev => prev + 1)}>Inc</button>
            </div>
        </div>
    );
}

export default Chiled;
