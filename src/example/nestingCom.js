import React from "react";

class ChildComp extends React.Component
{
    state = {
        firstname: '',
        lastname: '',
    }

    handleChangeFirstName = (a) =>
    {
        this.setState(
            {
                firstname: a.target.value
            }
        )
    }
    handleChangeLastName = (a) =>
    {
        this.setState(
            {
                lastname: a.target.value
            }
        )
    }

    handleSubmit = (a) =>
    {
       a.preventDefault()
        alert('click me')
        console.log(this.state)
    }
    render()
    {
        //let name1 = this.props.name;
        let {fname,lname,list} = this.props;
        return(
            <>
            <div className="list">
                {
                    list.map((item,index) => 
                    {
                        return(
                            
                                // <div key={item.id}>
                                //     {item.id}
                                // </div>
                                <div></div>
                        )
                    })
                }
            </div>
            </>
        )
    }
}

export default ChildComp;
