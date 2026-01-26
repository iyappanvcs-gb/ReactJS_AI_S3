import React, { useState } from 'react';

export default function Counter() {
    const [count, setCount] = useState(10);
    const [step, setStep] = useState(1); // State to hold the textbox value

   // const increment = () => setCount(count + 1);
    //const decrement = () => setCount(count - 1);

    const increment = () => {
    if (count + step <= 10) {
      setCount(count + step);
    }
  };
//this is react way of defining functions using arrow function syntax in es6
  /* const decrement = () => {
    if (count - step >= 0) {
      setCount(count - step);
    }
  }; */
  // Using function declaration and this is another way of defining functions in javascript
  function decrement() {
    if (count - step >= 0) {
      setCount(count - step);
    }};

  const handleStepChange = (e) => {
    const value = parseInt(e.target.value, 10);
    setStep(isNaN(value) ? 0 : value); // Ensure the step is a valid number
  };
  let text="";
  if(count ==0 || count == 10){
    //text="Count is between 0 or 10";// text to display when count is 0 or 10 and its not jsx expression
    text = (<div><b>{`Count has reached its minimum value ${count}`}</b></div>);// text to display when count is 0 or 10 as jsx expression
  }
  else if(count == 10){
    text = (<div><b>{`Count has reached its maximum value ${count}`}</b></div>);
  }

    return (
        <div>
            <h2>Counter</h2>
           {/* <label>Count: {count}</label>*/} 
             {/*<div>
                <button onClick={increment}>Incr</button>
                <button onClick={decrement}>Decr</button> 
                <button onClick={decrement}>Decr</button>
                <label style={{ fontSize: '20px', fontWeight: 'bold' }}>{count}</label>
                <button onClick={increment}>Incr</button>
            </div>*/}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
        <button onClick={decrement} disabled={count  === 0}>
          Decr
        </button>
        <label style={{ fontSize: '20px', fontWeight: 'bold' }}>{count}</label>
        <button onClick={increment} disabled={count  === 10}>
          Incr
        </button>
      </div>
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <label>
          Step: 
          <input
            type="number"
            value={step}
            onChange={handleStepChange}
            style={{ marginLeft: '10px', width: '50px' }}
          />
        </label>
      </div>
      <div>
        <p>{text}</p>
      </div>
        </div>
    );
}

//export default Counter;