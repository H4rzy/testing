import { act } from "react";

const initState = {
    users:[
        {id: 1, name: 'harzy'},
        {id: 2, name: 'harzy'},

    ]
}

const rootReducer = (state = initState,action) =>
{
    let users = state.users;
    switch(action.type)
    {
        case 'DELETE_USER':
            console.log('>>>> run into delete user:',action);
            

            
            users = users.filter(item=>item.id !== action.payload.id)
            return {
                ...state,users
            };
        
        case  'CREATE_USER':
             
            let id = Math.floor(Math.random()*10001);
            let user = {id: id, name:`random - ${id}`};
            console.log('nigga')
            return {
                ...state,users:[...state.users,user]
            };
            
        default:
             return state;
    }
    
   
}

export default rootReducer;