function Tryingrender(){
    const one =[{id: 1,name:"html"},
                {id: 2,name:"css"},
                {id: 3,name:"js"}]
    const display = one.map(ones => <li key={ones.id}>{ones.name}</li>);
    
    return(
        <>
            <ul>
                {display}
            </ul>
        </>
    )
}
export default Tryingrender;
















                                                               
// function Tryingrender(){
//     const one = [{name: "html"},
//                 {name: "css"},
//                 {name: "js"}]
//     const ones = one.map(one => <h1>{one.name}</h1>)
//     return(
//         <>
//          <ol>{ones}</ol>
//         </>
//     );
// }
// export default Tryingrender;