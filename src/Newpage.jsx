import { useState } from "react";

function Mybutton({count,onClick}) {
    return (
        <button onClick = {onClick}>Click times {count}</button>
    );
}

const Name =()=>{
    return "Hello Pongpipat";
}

function Hello({name,surname}){
    return (
        <>
        <h1>Hello {name} {surname}</h1>
        </>
    );
}

export default function Newpage() {
    const [count,setCount] = useState(0);

    function handleClick(){
        setCount(count + 1 );
    }
    return (
        <>
            <h1>Hello World</h1>
            <h1>Pongpipat</h1>
            <p>Hello guys <br></br> Hello</p>
            <Mybutton count ={count} onClick = {handleClick}/>
            <Mybutton count ={count} onClick = {handleClick}/>
            <Hello name ="Pongpipat"></Hello>
            <hr/>
        </>
    );
}
