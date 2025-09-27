import React from 'react'

const ComponentTwo = ({count,onAction}) => {

    const onHandler = ()=> onAction()

  return (
    <div>
        <h1>{count}</h1>
        <button onClick={onHandler}>+</button>
    </div>
  )
}

export default ComponentTwo