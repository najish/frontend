import { useDispatch, useSelector } from 'react-redux';

import {
    increment,
    decrement,
    reset
} from '../features/counterSlice';

function Counter() {

    const count = useSelector((state) => state.counter.count);

    const dispatch = useDispatch();

    return (
        <>
            <h1>Welcome to counter page!</h1>

            <div>
                <button onClick={() => dispatch(decrement())}>
                    Decrease
                </button>

                <h1>Count: {count}</h1>

                <button onClick={() => dispatch(increment())}>
                    Increase
                </button>

                <button onClick={() => dispatch(reset())}>
                    Reset
                </button>
            </div>
        </>
    );
}

export default Counter;