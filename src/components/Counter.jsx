import { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <>
            <div className='counter'>
                <div>Counter: {count}</div>
                <button onClick={() => setCount(count + 1)}>Increment</button>
                <button onClick={() => { if (count !== 0) { setCount(count - 1); } }}>Decrement</button>
                <button onClick={() => setCount(0)}>Reset</button>
            </div>
        </>
    );
};

export default Counter;