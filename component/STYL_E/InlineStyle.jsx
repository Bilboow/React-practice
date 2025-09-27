import React from 'react'
import { SiFoodpanda } from "react-icons/si";
import { RiComputerLine } from "react-icons/ri";

const styles = {color : "white",backgroundColor:"blue",padding:"2rem" };

const InlineStyle = () => {
  return (
    <div>
        <h1 style = {{color : "white",backgroundColor:"green",padding:"2rem" }} >InlineStyle</h1>
        <h2 style = {styles} >This is using css as object in React.</h2>
        <SiFoodpanda />
        <RiComputerLine />
    </div>
  );
};

export default InlineStyle;