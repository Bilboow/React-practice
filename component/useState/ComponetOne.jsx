import React from 'react'

const ComponetOne = ({count,onAction}) => {

    const onHandler =()=> onAction()

  return (
    <div>
        <h1>{count}</h1>
        <button onClick={onHandler}>+</button>
    </div>
  )
}

export default ComponetOne