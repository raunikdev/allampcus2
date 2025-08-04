import { useEffect, useState } from "react"
function Useeffect(){
  const [count,setCount] = useState(0);
  useEffect(()=>{
    document.title = `count: ${count}`
  })
  const incrementHandler =()=>{
    setCount((prev)=>prev+1)
  }
  const resetHandler =()=>{
    setCount((prev)=>prev-prev)
  }
  const decrementHandler =()=>{
    setCount((prev)=>prev-1)
  }
  return(
    <>
      <h1>{count}</h1>
      <button onClick={incrementHandler}>Increment</button>
      <button onClick={resetHandler}>Reset</button>
      <button onClick={decrementHandler}>Decrement</button>
    </>  
  )


}
export default Useeffect