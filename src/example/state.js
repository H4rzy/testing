import React from "react";


class MyComponent extends React.Component
{
    state =
    {
        name: 'L',
        age:20
    }

    handleOnchangeName = (event) =>
    {
        this.setState(
            {
                name:event.target.value
            }
        )
    }

    render()
    {
        let name = 'harzy';
        return(
            // <div className="abc">
            <React.Fragment>
                <input value={this.state.name} type="text" onChange={(event) => this.handleOnchangeName(event)}></input>
            <div className="first">
                {console.log('my name is:',name)}
                Hello my name is {this.state.name}
                </div>

                <div className="second">I'm {this.state.age} years old</div>
            

            </React.Fragment>
        )
    }
}

export default MyComponent;