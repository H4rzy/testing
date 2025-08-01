// Document Object Model => DOM
import React from "react";
class DOM extends React.Component
{

    handleClickButton = () =>
    {
        alert("click me")
    }
    render()
    {
        return( 
            <div>
                <button onClick={() => this.handleClickButton()}>click me</button>
            </div>
        )
    }
}
export default DOM;