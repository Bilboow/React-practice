import React from 'react'
import {createPortal} from 'react-dom'

const PopupContent = ({copied}) => {
  return createPortal(
    <section>
        {copied &&( <div style={{position :"absolute", bottom: "3rem"}} >Copy to clipboard.</div> )}
    </section>,
    document.querySelector("#popcontent")
  )
}

export default PopupContent