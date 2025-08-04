import { useState } from 'react';
import './toggle.css'
function Toggle(){
    const [button, setButton] = useState(false);
    const buttonHandler =()=>{
        setButton((prev)=>!prev)
        console.log(button)
    }
    return(
        <>
            <div className={button?"light":"dark"}>
                <button value={button}
                    onClick={buttonHandler}
                    className={button?"red":"green"}>
                        {button? "Light-boy" : "Dark-boy" }
                </button>
            </div>
            
        </>
    )
}
export default Toggle;