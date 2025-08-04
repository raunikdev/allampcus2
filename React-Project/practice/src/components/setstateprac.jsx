// import { useState } from "react";
import React,{useState}  from "react";
function Practiceset (){
    const [name,Setname] = useState("Guest");
    const changeName=()=>{
        Setname("Raunik");
    }
    const [age,setAge]=useState(0);
    const Increase=()=>{
        setAge(age+1);
    }
    const Decrease=()=>{
        if(age<=0){
            alert("Sorry can't go lower")
        }
        else{
            setAge(age-1);

        }
    }
    const Reset=()=>{
        setAge(0);
    }
    const [skills,setSkills] = useState ("ok");
    const frontend = [{id: 1,name:"html"},{id: 2,name:"css"},{id: 3,name:"js"}]
    const backend = [{name:"mongodb"},{name:"next"},{name:"node js"}]
    const disFrontend = () =>{
        const front = frontend.map(item=><ul key={item.id}>{item.name}</ul>);
        setSkills(front);
    }
    const disBackend = ()=>{
        const back = backend.map(items=><ul > {items.name}</ul>)
        setSkills(back);
    }
    return(
        <>
            <h1>Hello {name}</h1>
            <button onClick={changeName}>Click</button>
            <h1>Your Age: {age}</h1>
            <button onClick={Increase}>Increament</button>
            <button onClick={Reset}>Reset</button>
            <button onClick={Decrease}>Decrement</button>
            <h1>chooose</h1>
            <button onClick={disFrontend}>Frontend</button>
            <button onClick={disBackend}>Backend</button>
            <h1>{skills}</h1>

        </>
    );
}
export default Practiceset;