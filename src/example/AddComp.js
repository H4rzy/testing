import React, { useState } from "react";

// class AddComponent extends React.Component
// {
//     state = {
//         id: '',
//         name: ''
//     }
//     handleChangeFirstName = (a) =>
//     {
//         this.setState(
//             {
//                 id: a.target.value
//             }
//         )
//     }
//     handleChangeLastName = (a) =>
//     {
//         this.setState(
//             {
//                 name: a.target.value
//             }
//         )
//     }

//     handleSubmit = (a) =>
//     {
//        a.preventDefault()
//         //console.log(this.state)
//         if(!this.state.id)
//         {
//             alert('id is required');
//             return;
//         }
//         this.props.add(
//             {
//                 id: this.state.id
//             }
//         )
//         this.setState
//         (
//             {
//                 id: ' '
//             }
//         )
//     }
//     render()
//     {
//         return(
//             <>
//             <form>
//                 <label for="fname">First name:</label><br/>
//                 <input type="text" value={this.state.id} onChange={(event) => this.handleChangeFirstName(event)}/><br/>
//                 {/* <label for="lname">Last name:</label><br/>
//                 <input type="text" value={this.state.name} onChange={(event) => this.handleChangeLastName(event)}/><br/><br/> */}
//                 <input type="button" value="Submit" onClick={(a)=> this.handleSubmit(a)}/>
//             </form> 
//             </>
//         )
//     }
// }

const AddComponent = ({add}) =>
{
    const [AddComp,SetAddComp] = useState('');

    const handleChangeFirstName = (a) =>
    {
        SetAddComp(a.target.value);
    }


  
    const handleSubmit = (a) =>
    {
       a.preventDefault()
        //console.log(this.state)
        if(!AddComp)
        {
            alert('id is required');
            return;
        }
          let nigga = {
                id: AddComp
            }
        add?.(nigga)
        SetAddComp('');
    }

    return(
            <>
            <form>
                <label for="fname">First name:</label><br/>
                <input type="text" value={AddComp} onChange={(event) => handleChangeFirstName(event)}/><br/>
                {/* <label for="lname">Last name:</label><br/>
                <input type="text" value={this.state.name} onChange={(event) => this.handleChangeLastName(event)}/><br/><br/> */}
                <input type="button" value="Submit" onClick={(a)=> handleSubmit(a)}/>
            </form> 
            </>
        )
}

export default AddComponent;