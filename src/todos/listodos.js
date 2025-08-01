import React from "react";
import './listodos.scss'
import Addtodos from "./addtodo";
import {toast} from 'react-toastify'
class ListTodo extends React.Component
{
    state ={
        ListTodos:
        [
            {id:'td1', title: 'doingsth1'},
            {id:'td2', title: 'doingsth2'},
            {id:'td3', title: 'doingsth3'},

        ],

        editTodo:{}
    }
    addnewTodo = (a) =>
    {
        this.setState(
        {
            ListTodos: [...this.state.ListTodos,a]
        })
    }

    dellTodo =(a) =>
    {
        let currTodo= this.state.ListTodos;
        currTodo = currTodo.filter(b => b.id !== a.id)
        this.setState(
            {
                ListTodos: currTodo
            }
        )
    }

    handleEdit =(a)=>
    {
        
        let {editTodo,ListTodos} = this.state;

        let isEmptyObj = Object.keys(editTodo).length === 0;

        //save
        if(isEmptyObj === false && editTodo.id === a.id)
        {
            let listodoscopy = [...ListTodos];
            
            let objindex = listodoscopy.findIndex((b=>b.id ===  a.id))

            listodoscopy[objindex].title = editTodo.title;

            this.setState(
            {
                listTodos:listodoscopy,
                editTodo: {}
            })
            
            return;
        }
        
        this.setState(
        {
            editTodo: a
        }
        )
    }

    handleOnChangeEdit = (a) =>
    {

        let edittodocopy = {...this.state.editTodo}
        edittodocopy.title = a.target.value;
        this.setState
        (
            {
                editTodo: edittodocopy
            }
        )
       
    }
    render()
    {
        let {ListTodos, editTodo} = this.state;

        let isEmptyObj = Object.keys(editTodo).length === 0;
        console.log('check ewmpty obj:', isEmptyObj)
        return(
            <>
             <p>simple todo app with react.js</p>
       <div className="list-todo-container">
            
            <Addtodos addnewTodo={this.addnewTodo}/>
            <div className="list-todo-content">
                {ListTodos && ListTodos.length> 0 &&
                    ListTodos.map((item,index) => 
                    {
                        return(
                            
                            <div className="todo-child" key={item.id}>
                                {isEmptyObj === true ?
                                <span>{index + 1} - {item.title}</span>
                                : 
                                <>
                                {editTodo.id  === item.id ?
                                <span>
                                    {index + 1} - <input value={editTodo.title} onChange={(event)=>this.handleOnChangeEdit(event)}></input>
                                </span>
                                :
                                <span>{index + 1} - {item.title}</span>
                                }
                                </>
                                }
                                <button className="edit" onClick={()=>this.handleEdit(item)}>
                                    {isEmptyObj === false && editTodo.id === item.id? 'Save' : 'Edit'}
                                    </button>
                                <button className="delete" onClick={()=>this.dellTodo(item)}>Delete</button>
                            </div>
                            
                            
                        )
                         
                    })
                }
                
            </div>
       </div>
       </>
        )
    }
}


export default ListTodo;