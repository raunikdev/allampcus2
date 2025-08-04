import { useState } from "react";
function Onchange(){
    const [name,Setname] = useState("Guest");
    const [numberhello,Setnumberhello] = useState()
    const [payment,Setpayment] = useState()
    const [delivery,Setdelivery]=useState();
    function handleNameChange(event){
        Setname(event.target.value);
    }
    function snumber(event){
        Setnumberhello(event.target.value);
    }
    function handlePaymentChange(e){
        Setpayment(e.target.value);
    }
    function handleDeliveryChange(event){
        Setdelivery(event.target.value);
    }
    return(
        <>
            <textarea value ={name}onChange={handleNameChange}></textarea>
            <h1>Name: {name}</h1>
            <input type="number" value={numberhello} onChange={snumber}></input>
            <h1>{numberhello}</h1>
            <select value={payment} onChange={handlePaymentChange}>
                <option>Select an option</option>
                <option value="visa">Visa</option>
                <option value="mastercard">MasterCard</option>
                <option value="upi">UPI</option>
                <option value="giftcard">Gift Card</option>

            </select>
            <p>Payment: {payment}</p>
            <input type="radio" value ="Pick Up" onClick={handleDeliveryChange} checked={delivery === "Pick Up"}></input>
            <p>Pick up</p>
            <input type="radio" value ="Dine In" onClick={handleDeliveryChange} checked={delivery === "Dine In"}></input>
            <p>Dine In</p>
            <p>Delivery: {delivery}</p>
        </>
    )
}
export default Onchange;