import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { decrement, increment, incrementByFive } from './CounterSlice';

const Counter = () => {
    const { value } = useSelector((state) => state.counter)
    const dispatch = useDispatch()

    return (
        <div>
            <div>Redux Toolkit</div>
            <div>{value}</div>
            <span>
                <button className='mx-1 btn btn-secondary btn-sm' onClick={() => dispatch(increment())}>Inc</button>
                <button className='mx-1 btn btn-secondary btn-sm' onClick={() => dispatch(decrement())}>Dec</button>
                <button className='mx-1 btn btn-secondary btn-sm' onClick={() => dispatch(incrementByFive(5))}>Inc 5</button>
            </span>
        </div>
    );
}

export default Counter;
