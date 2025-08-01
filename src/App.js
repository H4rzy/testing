import logo from './logo.svg';
import './App.scss';
import MyComponent from './example/state';
import DOM from './example/DOM';
import SetState from './example/form';
import ListTodo from './todos/listodos';
import Nav from './react_router/nav';
import Home from './example/Home';
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";
import ListUser from './users/ListUser';
import DetailUser from './users/DetailUser';
function App() {
  return (
    // <BrowserRouter>
    //   <div className="App">
    //     <header className="App-header">
    //       <Nav/>
    //       <img src={logo} className="App-logo" alt="logo"/>
    //       <Routes>
    //         <Route path="/home" element={<Home/>} />
    //         <Route path="/todo" element={<ListTodo/>} />
    //         <Route path="/ex" element={<SetState/>} />
    //         <Route path='/User' element={<ListUser/>}></Route>
    //         <Route path='/User/:id' element={<DetailUser/>}/>
    //       </Routes>

    //     </header>
    //   </div>
    // </BrowserRouter>
    <div className="App">
      Hello World
      <button>Test</button>
    </div>
  );
}

export default App;