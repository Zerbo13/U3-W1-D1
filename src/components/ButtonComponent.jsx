import React from "react";

function ButtonComponent({ text }) {
  return (
    <button style={{ 
      backgroundColor: "blue",
      color: "white"}}>
      {text}
    </button>
  );
}

export default ButtonComponent;
