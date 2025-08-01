import React from "react";
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import axios from "axios";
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


class DetailUser extends React.Component
{
    state = {
        user: {}
    }
    async componentDidMount()
    {
        console.log('props',this.props,'params',this.props.params)
        if(this.props && this.props.params)
        {
            let id = this.props.params.id;

            axios.get(`https://reqres.in/api/users/${id}`, {
        headers: {
            'x-api-key': 'reqres-free-v1'
        }
        })
        .then(response => {
            this.setState(
                {
                    user: response && response.data && response.data.data ? response.data.data : {}
                }
            )
            console.log('User data:', response.data.data);
        })
        .catch(error => {
            console.log('nigga')
            console.error('Error:', error);
        });
        }
    }

    handleBackButton = () =>
    {
        this.props.navigate('/User')
    }
    render()
    {
        
        let {user} = this.state;
        let isEmptyObj = Object.keys(user).length === 0;
        console.log('>>>this props:',this.props)
        return(
            <>
            <div>something id: {this.props.params.id}</div>
            {
                isEmptyObj === false &&
            <>
            <div>User's name: {user.first_name} {user.last_name}</div>
            <div>User's email: {user.email}</div>
            <div>
                <img src={user.avatar}/>
            </div>
            <div>
                <button type="button" onClick={()=>this.handleBackButton()}>Back</button>
            </div>
            </>
            }
            </>
            
        )
    }
}

export default withRouter(DetailUser);