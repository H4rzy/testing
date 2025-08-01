import React, { useEffect, useState } from "react";
import './demo.scss'

// class CondOut extends React.Component
// {
//     state = {show: false}

//     handleShowHide = () =>
//     {
//         this.setState(
//             {
//                 show: !this.state.show
//             }
//         )
//     }
//     handleDel = (a) =>
//     {
//         this.props.Del(a);
//     }
//     render()
//     {
//         let {list} = this.props;
//         let {show} = this.state;
//         let  check =  show === true ? 'show = true' : 'show = false';
//         return(
//             <>
//             {
//                 show === false  ? <div><button className="btn-show" onClick={() => this.handleShowHide()}>Show</button></div>  

            
//             :
//             <>
//              <div>
//                 {
//                 list.map((item,index) =>
//                 {
//                         return(<div>{item.id}<></><></> <span onClick={() => this.handleDel(item)} >X</span></div>)
                     
                        
//                 })
//                  }
//                 </div>
            
//                 <div><button onClick={() => this.handleShowHide()}>Hide</button></div>
//                 </>
            
//             }
//              </>
//         )
//     }
// }

const CondOut =(props) =>
{
    const [ShowHide,SetShowHide] = useState(false);
        
    const handleShowHide = () =>
    {
        //alert("nigga")
        SetShowHide(!ShowHide)
    }
        let {list} = props;
        // let {show} = this.state;
        // let  check =  show === true ? 'show = true' : 'show = false';

        const handleDel = (a) =>
            {
                props.Del(a);
            }

            useEffect(
                () =>
                {
                    if(list.length === 10)
                        alert('there are 10 users')
                },[list]
            )
        return(
            <>
            {
                ShowHide === false  ? <div><button className="btn-show" onClick={() => handleShowHide()}>Show</button></div>  

            
            :
            <>
             <div>
                {
                list.map((item,index) =>
                {
                        return(<div>{item.id}<></><></> <span onClick={() => handleDel(item)} >X</span></div>)
                     
                        
                })
                 }
                </div>
            
                <div><button onClick={() => handleShowHide()}>Hide</button></div>
                </>
            
            }
             </>
        )
    
}

export default CondOut;

//dieu kien do nguoi dung thuc hien