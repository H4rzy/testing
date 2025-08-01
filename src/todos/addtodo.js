import React, { useState } from "react";

// class Addtodos extends React.Component
// {
//     state = {
//         title:''
//     }

//     handleOnChangeTitle = (a) =>
//     {
//          this.setState(
//             {
//                 title: a.target.value
//             }
//          )
//     }
//     handleAdd = () =>
//     {
//         if(!this.state.title)
//         {
//             alert('asdsad');
//             return;
//         }
//         let todo = {
//             id: Math.floor(Math.random()*1001),
//             title: this.state.title
//         }

//         this.props.addnewTodo(todo)
//         this.setState
//         (
//             {title: ''}
//         )
//     }
//     render()
//     {
//         let {title} = this.state;
//         return(
//             <div className="add-todo">
//                 <input type="text" value={title} onChange={(a) => this.handleOnChangeTitle(a)}></input>
//                 <button type="button" className="add" onClick={()=> this.handleAdd()}>Add</button>
//             </div>
//         )
//     }
// }

const Addtodos = ({addnewTodo}) =>
{
   

   //onchange title

    const [title,SetTitle] = useState('');
    
    const handleOnChangeTitle = (a) =>
    {
        SetTitle(a.target.value);
        
    }
    
    // them
    
        

        const handleAdd = () =>
        {

            if(!title)
            {
                alert('asdsad');
                return;
            }
            let todo = {
                id: Math.floor(Math.random()*1001),
                title: title
            }

            addnewTodo?.(todo);
            
            console.log('Type of addNewTodo:', typeof addNewTodo); 
            SetTitle('');
        }
    


    
        return(
            <div className="add-todo">
                <input type="text" value={title} onChange={(a) => handleOnChangeTitle(a)}></input>
                <button type="button" className="add" onClick={handleAdd}>Add</button>
            </div>
        )
    
}

export default Addtodos;