function Buttonclick (){
    // const name = "boi";
    // const clicker=() => alert(`stop clicking ${name}`);
    let count =0;
    const frontend =(name)=>{
        if(count<10){
            count++;
            for(let i=0;i<10;i++){
                console.log(`${name} you have clicked ${count} times this loop has runned ${count *(i+1)} times`)

            }
        }
        else{
            console.log(`${name} stop clicking me`)
        }
        // console.log("html, css");
        
    }
    const backend =(e)=>{
        // console.log(e)
        if(e.textContent === "ouch"){
            e.target.textContent = "clcick me";
        }
        else{
            e.target.textContent = "ouch";

        }

    }
    return(
        <>
            <button onClick={()=>frontend("raunik")}>Click Me</button>
            <button onClick={(e)=>backend(e)}>Click here</button>
        </>
    )
}
export default Buttonclick;