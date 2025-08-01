import React from "react";
import './nav.scss'
import {
  Link, NavLink
} from "react-router-dom";
class Nav extends React.Component
{
    render()
    {
        return(
            <div className="topnav">
                <NavLink to="/home" activeClassName="active">Home</NavLink>
                <NavLink to="/todo" activeClassName="active">To do</NavLink>
                <NavLink to="/ex" activeClassName="active">Example</NavLink>
                <NavLink to="/User" activeClassName="active">User</NavLink>
   
            </div>
        )
    }
}

export default Nav;