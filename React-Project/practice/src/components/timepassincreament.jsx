import { useState } from "react";

function Timepass(){
    const [number,setNumber]=useState(20000);
    function start() {
        for (let i = 0; i < 20000; i++) {
            setTimeout(() => {
            setNumber(prev => prev - 1);
            }, i*1); 
        }
    }

    return(
        <>
            <h1 style={{marginLeft: "20px" }}> {number}      </h1>   
            <button onClick={start}>-20,000</button>      
        </>
    )
}
export default Timepass;