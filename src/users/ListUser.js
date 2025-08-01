import React from "react";
import axios from 'axios';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

function withRouter(Component) {
  return function WrappedComponent(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const params = useParams();

    return (
      <Component
        {...props}
        navigate={navigate}
        location={location}
        params={params}
      />
    );
  };
}

class ListUser extends React.Component
{
    state={
        listUsers:[]
    }
    componentDidMount()
    {
        axios.get('https://reqres.in/api/users', {
        headers: {
            'x-api-key': 'reqres-free-v1'
        }
        }).then(res => {
            console.log('check res:',res.data.data)
            this.setState(
            {
                listUsers: res && res.data && res.data.data ?res.data.data : []
            }
        )
        })
        
    }

    handleViewDetailuser = (a) =>
    {
        this.props.navigate(`/User/${a.id}`)
    }
    render()
    {
        let {listUsers} = this.state;
        return(
            <div className="list-user-container">
                <div className="title">
                        Fetch all list users
                </div>
                <div className="list-user-content">
                    
                   {listUsers && listUsers.length >0  &&
                    listUsers.map((item,index)=>
                    {
                        return(
                            <div className="child" key={item.id}
                            onClick={()=>this.handleViewDetailuser(item)}
                            >
                                {index +1} - {item.first_name} {item.last_name}
                            </div>
                        )
                    })
                   }
                </div>
            </div>
        )
    }
}

export default withRouter(ListUser);