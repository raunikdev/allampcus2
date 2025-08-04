const inputbox = document.querySelector(".input-something");
const countletters = document.getElementById("count-letters");
const maxwords = document.querySelector('.max-words');
const addbutton = document.querySelector('.add');
const goalslist = document.querySelector('.goals');
countletters.innerHTML = "  ";
let statement = document.createElement('p');
maxwords.append(statement);    
statement.innerHTML = "Max Letters: 60 "
countletters.innerHTML = "00";

const lengthCheck = (length)=>{
    if(length===0){
        countletters.innerHTML = "00";

    }
    else if(length>0 && length<10){
            countletters.innerHTML = "0" + length;
    }
    else if(length>=10){
        countletters.innerHTML = length;
    }
    // alert("hello")

}

inputbox.addEventListener("input",()=>{
    const lengthinput = inputbox.value.length;
    console.log(inputbox.value);
    console.log(lengthinput);
    // countletters.innerHTML = lengthinput;
    lengthCheck(lengthinput);
    if(lengthinput===60 ){
        console.log("limit reached!!!");
        statement.innerText = "Limit Reached!!!";
        inputbox.style.backgroundColor = "rgb(255, 0, 0)";

    }
    else if(lengthinput<60){
        statement.innerHTML = "Max Letters: 60 "
        inputbox.style.backgroundColor = "rgb(53, 53, 53)";

        if(lengthinput>50){
            inputbox.style.backgroundColor = "rgb(253, 100, 100)";
            // console.log("hello");
            // statement.innerText = 60-;

        }
    }
    else{
        statement.innerText = "Limit Exceeded!!!";

    }
});
addbutton.addEventListener("click",()=>{
    const lengthinput = inputbox.value.length;
    lengthCheck(lengthinput);
    if(lengthinput> 60){
        alert("Make it less than 60 Letters!!")
    }
    else if(lengthinput === 0){
        alert("Type Somthing First")
    }
    else{
        let list = document.createElement('li');
        list.innerHTML = inputbox.value;
        list.classList.add('list-el');

        let checkBox = document.createElement('input');
        checkBox.type = 'checkbox';
        checkBox.classList.add("check-box");

        let empty = document.createElement('div');
        empty.innerHTML = ' ';
        empty.classList.add('empty'); 

        let x = document.createElement('p');
        x.innerHTML = 'x';
        x.classList.add('cross');


        let block = document.createElement('div');
        block.classList.add('checkbox-list');

        goalslist.appendChild(block);

        block.append(checkBox);
        block.append(list);
        block.append(empty);
        block.append(x);
        // goalslist.append(checkBox);
        console.log(list);
        console.log(checkBox);
        inputbox.value = "";
    }

});
const x =  document.querySelector(".cross");
x.addEventListener("click",()=>{
    alert("hello");
})


















// let checkBox = document.querySelectorAll('.checkbox-list');
// let checkboxes = document.querySelectorAll('.checkbox-list input[type="checkbox"]');

// // let listThings = document.querySelectorAll

// checkBox.addEventListener("change",()=>{
//     if(checkBox.checked){
//         alert("hello");
//         console.log("hi");
//     }
//     else{
//         alert("nope")
//     }
// })
// checkboxes.forEach(())