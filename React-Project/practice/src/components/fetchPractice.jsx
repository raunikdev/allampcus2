import { useEffect } from "react";

function FetchPractice(){
    async function getUserInfo(){
        try{
            const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
            const user = await response.json();
            alert("user's name is:" +user.name)
        }
        catch(error){
            alert("error hai"+error)
        }
    }
    useEffect(()=>{
        getUserInfo();
    },[])

    return(
        <>
            {/* {getUserInfo} */}
        </>
    )
}
export default FetchPractice;