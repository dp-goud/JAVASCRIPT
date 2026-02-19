let div = document.querySelector("div")
console.log(div);

div.addEventListener("click",(e) => {
    if(e.target.tagName === "BUTTON"){
        console.log("hello");
        e.target.style.backgroundColor = "yellow"
    }
    
})

let ol = document.querySelector("ol")
console.log(ol);

ol.addEventListener("click" , (e) =>{

    // console.log("hello");
    if(e.target.tagName === "LI"){
        console.log("hii");
    e.target.style.backgroundColor = "red"
    e.target.style.color = "white"

    }
    

})