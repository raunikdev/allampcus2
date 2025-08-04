const UserGreetings =(prop)=>{
    if (prop.isLoggedIn == true){
            
        return(
            <>
                <h1>Welcome {prop.name}</h1>
                <p>Thanks for logging In!!</p>
            </>
        );
    }
    else{
        return(
            <>
                <h1>Welcome Stranger</h1>
                <p>Please Log In</p>
            </>
        );
    }
}
export default UserGreetings;



// proptypes