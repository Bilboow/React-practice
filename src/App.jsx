import Add from "../component/Add";
import Footer from "../component/Footer";
import Greet from "../component/list/Greet";
import Header from "../component/Header";
import JSExpression from "../component/list/JSExpression";
import JSXRules from "../component/JSXRules";
import List from "../component/list/List";
import MainContent from "../component/MainContent";
import ProductInfo from "../component/list/ProductInfo";
import ProductList from "../component/list/ProductList";
import UserList from "../component/list/UserList";
import Person from "../component/props/Person";
import Product from "../component/props/Product";
import Card from "../component/props/Card";
import Password from "../component/conditional rendering/Password";
import Cart from "../component/conditional rendering/Cart";
import Weather from "../component/conditional rendering/Weather";
import UserStatus from "../component/conditional rendering/UserStatus";
import Greeting2 from "../component/conditional rendering/Greeting2";
import InlineStyle from "../component/STYL_E/InlineStyle";
import StyleCard from "../component/STYL_E/StyleCard";
import ProfileCard from "../component/STYL_E/ProfileCard";
import IconComponent from "../component/STYL_E/IconComponent";
import Button from "../component/element/Button";
import Copy from "../component/element/Copy";
import Move from "../component/element/Move";
import UseState from "../component/useState/UseState";
import Friends from "../component/useState/Friends";
import Movie from "../component/useState/Movie";
import ComponetOne from "../component/useState/ComponetOne";
import ComponentTwo from "../component/useState/ComponentTwo";
import { createContext, useState } from "react";
import ExampleOne from "../component/useState/ExampleOne";
import ExampleTwo from "../component/useState/ExampleTwo";
import ExampleThree from "../component/useState/ExampleThree";
import Count from "../component/useState/Count";
import Todolist from "../component/useState/Todolist";
import Profile from "../component/useState/Profile";
import ShoppingList from "../component/useState/ShoppingList";
import CopyInput from "../component/portal/CopyInput";
import Switcher from "../component/portal/Switcher";
import Increment from "../component/useEffect/Increment";
import Data from "../component/useEffect/Data";
import BasicEffect from "../component/useEffect/BasicEffect";
import CounterEffect from "../component/useEffect/CounterEffect";
import FetchDataEffect from "../component/useEffect/FetchDataEffect";
import ComponentA from "../component/props drilling/ComponentA";
import ComponentB from "../component/props drilling/ComponentB";
import ComponentC from "../component/props drilling/ComponentC";
import { useContext } from "react";
import Counter01 from "../component/useReducer/Counter01";
import CountReducer from "../component/useReducer/CountReducer";
import Example from "../component/useRef/Example";
import FocusInput from "../component/useRef/FocusInput";
import Timer from "../component/useRef/Timer";
import Example_1 from "../component/custom Hook/useFetch";
import useFetch from "../component/custom Hook/useFetch";
import UnqiueId from "../component/useId/UniqueId";
import UniqueId from "../component/useId/UniqueId";

//useContent for props drill or providing data to multiple component
export const Data3 = createContext();
export const Data1 = createContext();


//component
function App() {

  const [count, setCount] = useState(0);
  const name1 = "Abhishek is Fool";
  const age1 = 24;

  // using custom hook that i created
  const [data] = useFetch("https://jsonplaceholder.typicode.com/todos");


  return (
    <div>
      {/*<Header/>
            <MainContent/>
            <Footer/>
            <JSXRules/>
      
            <JSExpression/>
            <Greet/>
            <ProductInfo/>
            <List/>
            <UserList/>
            <ProductList/>
      
            <Person/>
            <Product/>
            <Card>
              <h2>My Card 1</h2>
              <p>This have something card 1.</p>
              <h2>My Card 2</h2>
              <p>This have something card 2.</p>
              <h2>My Card 3</h2>
              <p>This have something card 3.</p>
              <h2>My Card 3</h2>
              <p>This have something card 4.</p>
            </Card>
      
            <Password/>
            <Cart/>
            <Weather/>
            <UserStatus/>
            <Greeting2/>
      
            <InlineStyle/>
            <StyleCard/>
            <ProfileCard/>
            <IconComponent/>
      
            <Button/>
            <Copy/>
        
      
            <UseState/>
            <Friends/>
            <Movie/>
            <ComponetOne count = {count} onAction = {()=>setCount(count+1)}/>
            <ComponentTwo count = {count} onAction = {()=>setCount(count+1)}/>
            <ExampleOne/>
            <ExampleTwo/>
            <ExampleThree/>
            <Count/>
            <Todolist/>
            <Profile/>
            <ShoppingList/>
      
            <CopyInput/>
            <Switcher/>
      
            <Increment/>
            <Data/>
            <BasicEffect/>
            <CounterEffect/>
            <FetchDataEffect/> 

            <Data3.Provider value = {name1}>
              <Data1.Provider value = {age1}>
                <ComponentA/>
              </Data1.Provider>
            </Data3.Provider>

            <Counter01/> 
            <CountReducer/> 

            <Example/>
            <FocusInput/>
            <Timer/> 

            {data && data.map((item)=>{
              return <p key = {item.id}>{item.title}</p>
            })}
           */} 

           <UniqueId/>
           <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
            Odio ducimus impedit cupiditate placeat minus natus, nihil tempore!
            Distinctio fugit, iusto explicabo itaque quibusdam quia voluptatum.
            Aliquid quisquam dignissimos itaque. Excepturi?</p>
            <UniqueId/>
    </div>
  );
}


//props
/*const App = ()=>{
  return (
    < User 
    img ="https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.newyorker.com%2Fnews%2Fdaily-comment%2Fmonkey-see-monkey-click&psig=AOvVaw0XHwuSeyHuXJSxaZZCWwfj&ust=1757278422134000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCLDFzbOCxY8DFQAAAAAdAAAAABAL"
    name ="Abhishek" 
    age = {24} 
    isMarried = {false}
    hobbies = {["reading ","sleeping"]}/>
  );
};

const User = (props)=>{
  return(
    <section>
      <img src={props.img} alt={props.name} />
      <h1> Name: {props.name}</h1>
      <h2>Age: {props.age}</h2>
      <h3>Married: {props.isMarried}</h3>
      <h4>Hobbies: {props.hobbies}</h4>
    </section>
  );
};*/

export default App;
