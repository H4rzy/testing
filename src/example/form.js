import React, { useState } from "react";
import ChildComp from "./nestingCom";
import CondOut from "./conditional output";
import AddComponent from "./AddComp";
// class SetState extends React.Component
// {
//     state = {
//         arr:
//         [
//             {id: 'nigga0'},
//             {id: 'nigga1'},
//             {id: 'nigga2'},
//             {id: 'nigga3'},
//             {id: 'nigga4'},
//             {id: 'nigga5'},
//             {id: 'nigga6'},
//         ]
//     }

//     addnewNigga = (a) =>
//     {
//         console.log('check nigga from child:',a)
//         let curnig = this.state.arr;
//         curnig.push(a);
//         this.setState(
//             {
//                 // arr: [...this.state.arr,a]
//                arr:curnig
//             }
//         )
//     }
    
//     deleteaNigga = (a) =>
//     {
        
//         let curnig = this.state.arr;
//         curnig = curnig.filter(item => item.id !== a.id)
//         this.setState(
//         {
//             arr: curnig
//         })
//     }
//     render()
//     {
        
//         return(
//             <>
//             <AddComponent
//             add = {this.addnewNigga}
           
//             />
             
//             {/* <ChildComp 
//             fname={this.state.firstname}
            
//             lname={this.state.lastname}

//             list ={this.state.arr}
//             /> */}

//             <CondOut 
//             list={this.state.arr} 
//             Del = {this.deleteaNigga}
//             />
//             </>
//         )
//     }
// }

const SetState = () =>
{
    const [Arr,SetArr] = useState(
          [
            {id: 'nigga0'},
            {id: 'nigga1'},
            {id: 'nigga2'},
            {id: 'nigga3'},
            {id: 'nigga4'},
            {id: 'nigga5'},
            {id: 'nigga6'},
        ]
    )

    const addnewNigga = (a) =>
    {
        //console.log('check nigga from child:',a)
        SetArr([a,...Arr])
    }

    const deleteaNigga = (a) =>
    {
        
        let curnig = Arr;
        curnig = curnig.filter(item => item.id !== a.id)
        SetArr(curnig)
    }

    return(
            <>
            <AddComponent
            add = {addnewNigga}
           
            />
             
            {/* <ChildComp 
            fname={this.state.firstname}
            
            lname={this.state.lastname}

            list ={this.state.arr}
            /> */}

            <CondOut 
            list={Arr} 
            Del = {deleteaNigga}
            />
            </>
        )
}

export default SetState;