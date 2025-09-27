import React from 'react'
import { useReducer,useState } from 'react'

const initialState = {count :0};

const countReduce =(state,action)=>{
    switch (action.type) {
        case "inc":
            return{...state,count:state.count+1};
        case "dec":
            return{...state,count:state.count-1};
        case "reset":
            return{...state,count:0};
        case "addpay":
            return{...state,count:state.count+action.payload}; 
        case "subpay":
            return{...state,count:state.count-action.payload};  
        default:
            return state;
    }
}

const CountReducer = () => {
    const [state,dispatch] = useReducer(countReduce,initialState);
    const [inputValue,setInputValue] = useState(0);

    const changeAdd=()=>{
        dispatch({type : "inc"});
    }
    const changeSub=()=>{
        dispatch({type:"dec"});
    }
    const onRest =()=>{
        dispatch({type:"reset"});
    }
    const changeAddPay =()=>{
        dispatch({type:"addpay", payload:+inputValue});
        setInputValue(0);
    }
    const changeSubPay =()=>{
        dispatch({type:"subpay", payload:+inputValue});
        setInputValue(0);
    }

  return (
    <div>
        <h1>CountReducer: {state.count}</h1>
        <button onClick={changeSub}>-</button>
        <button onClick={changeAdd}>+</button>
        <input type="number" value={inputValue} onChange={e =>setInputValue(e.target.value)}/>
        <button onClick={changeAddPay}>Add pay</button>
        <button onClick={changeSubPay}>Sub pay</button>
        <button onClick={onRest}>reset</button>
    </div>
  )
}

export default CountReducer