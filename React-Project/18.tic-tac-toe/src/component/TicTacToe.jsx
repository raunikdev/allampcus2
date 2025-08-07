import { useState } from "react";
import './TicTacToe.css'

function TicTacToe(){
    const [value,setValue] = useState(false)
    const [chance,setChance] = useState(true) 
    const [valueBox,setValueBox] = useState("")
    // if the value is true that means it is the chance of x
    const [win,setWin] = useState(false)
    const xchanceHandler=()=>{
        if(value){
            
        }
        else{
            setValue(true);
            setChance(false);

        }
    }
    const ochanceHandler=()=>{
        if(value){
            
        }
        else{
            setValue(true);
            setChance(true)
        }
    }

    return(
        <>  
            <h3 style={{textAlign:"center"}}>{win?"":(chance?"X's chance":"O's chance")}</h3>
            <div className="all-boxes">
                <div className="box" onClick={chance?xchanceHandler:ochanceHandler}>{valueBox}</div>
                <div className="box" onClick={chance?xchanceHandler:ochanceHandler}>{valueBox}</div>
                <div className="box" onClick={chance?xchanceHandler:ochanceHandler}>{valueBox}</div>
                <div className="box" onClick={chance?xchanceHandler:ochanceHandler}>{valueBox}</div>
                <div className="box" onClick={chance?xchanceHandler:ochanceHandler}>{valueBox}</div>
                <div className="box" onClick={chance?xchanceHandler:ochanceHandler}>{valueBox}</div>
                <div className="box" onClick={chance?xchanceHandler:ochanceHandler}>{valueBox}</div>
                <div className="box" onClick={chance?xchanceHandler:ochanceHandler}>{valueBox}</div>
                <div className="box" onClick={chance?xchanceHandler:ochanceHandler}>{valueBox}</div>
            </div>
        </>
    )
}
export default TicTacToe;