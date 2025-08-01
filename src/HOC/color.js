import React from "react";

const Color = (WrappedComponent) =>
{
    const CR = getRandomColor();
    return(props)=> (
        <div style={{color: CR}}><WrappedComponent {...props}/></div>
    )
}

function getRandomColor() {
  var letters = '0123456789ABCDEF';
  var color = '#';
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

export default Color;