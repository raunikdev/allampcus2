import {useState} from 'react';
import './colorselection.css'
function Colorselection(){
  const [colour, Setcolour] = useState("rgba(0, 0, 0, 1)");
  const changeColor = (event)=>{
    Setcolour(event.target.value)
  }
  return (
    <>
        <h1>Colour Picker</h1>
        <div style={{backgroundColor: colour, height:"100px", width:"100px",transition: '0.3s ease'}}>
            
        </div>
        <input type="color" value={colour} onChange={changeColor}></input>
        
        <p>{colour}</p>
    </>
  )

}
export default Colorselection; 