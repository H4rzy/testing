import React from "react";
import { useNavigate } from "react-router-dom";
import color from "../HOC/color";
import Color from "../HOC/color";
import { connect } from "react-redux";
// Tạo HOC để cung cấp navigate cho class component
function withNavigate(Component) {
  return function WrappedComponent(props) {
    const navigate = useNavigate();
    return <Component {...props} navigate={navigate} />;
  };
}

class Home extends React.Component {
  componentDidMount() {
    // this.timer = setTimeout(() => {
    //   this.props.navigate('/todo');
    // }, 3000);
  }

  componentWillUnmount() {
    clearTimeout(this.timer); // Dọn dẹp timer khi component unmount
  }
  
  handleDeleteUser = (a) =>
  {
    //console.log(a);
    this.props.deleteUserRedux(a);
  }

  handleCreateUser =() =>
  {
    this.props.addUserRedux();
  }
  render() {
    let listUsers = this.props.dataRedux;
    console.log('check props redux:',  this.props.dataRedux)
    return (
      <>
    <div>Hello from home</div>
    <div>
      {listUsers && listUsers.length > 0 &&
      listUsers.map((item,index) =>
      {
        return(
          <>
          <div key={item.id}>{index +1} - {item.name} 
         <span onClick={()=>this.handleDeleteUser(item)}>X</span>

          </div>
          
          </>
        )
      })}

      <button onClick={() => this.handleCreateUser()}>Add new</button>
    </div>
      </>
    )
  }
}

//export default withNavigate(Home);

const mapStatetoPops = (state) =>
{
  return {dataRedux: state.users}
}


const mapDispatchtoProps = (dispatch) =>
{
  return {
    
    deleteUserRedux: (userdelete) => dispatch({type:'DELETE_USER',payload: userdelete}),
    addUserRedux: () =>dispatch({type:'CREATE_USER'})
  }
  
}

export default connect(mapStatetoPops,mapDispatchtoProps)(Color(Home));