let box = document.getElementById("box");
let closeBtn = document.getElementById("closebtn");
let output = document.getElementById("output");
let thanksBtn = document.getElementById("thanksbtn")

closeBtn.addEventListener("click", ()=>{
    box.style.display = "none";
    output.style.display = "block";
});
thanksBtn.addEventListener("click",()=>{
      box.style.display = "none";  
      output.style.display = "block"; 
});

let pop = setTimeout(()=>{
    box.style.display = "block";
    
},2000);




