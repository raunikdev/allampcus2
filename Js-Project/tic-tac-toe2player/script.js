const box  = document.querySelectorAll(".single");
const chance = document.getElementById("chance");
let ticks = false;
box.forEach((box)=>{
  box.addEventListener("click",()=>{
    // alert("hello");
    if(ticks===false){
        chance.innerHTML = "";
        for(let i=0;i<2;i++){
          if(box.value=="X"){
            alert("hllo")
          }
          else{
            alert("hi");
          }
        }
    }
})
})
 


