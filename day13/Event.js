// 1st way

// function demo()
// {
//     console.log("hello-world");
// }

// // 2nd way

// let btn =document.getElementById("btn")
// console.log(btn);
// btn.onclick=function(a){
//     console.log(a);
//     console.log(a.target);
//     console.log("hello-worldhhh");
// }


// let btn1 = document.getElementById("btn1")
// console.log(btn1);

// btn1.onclick = () => {
// let res = Math.round(Math.round()*1000 .toString(3)) 
//  console.log(res);
//  document.body.style.backgroundColor=`#${res}`
// }


// let hover = document.getElementById("hover")
// console.log(hover);

// hover.onmouseover = () => {
// let res = Math.round(Math.random() * 1000 .toString(16))
//  console.log(res);
//  document.body.style.backgroundColor=`#${res}`
// }

// let name = document.getElementById("name")
// console.log(name);
// name.onkeyup = () => {
//     let res = Math.round(Math.random() * 1000 .toString(16))
//      console.log(res);
//      document.body.style.backgroundColor=`#${res}`

// }


let btn =document.getElementById("btn")
console.log(btn);

// let img = document.getElementById("img")
// console.log(img);
// img.style.height="300px"

btn.onclick= () =>
{
   let img = document.querySelector("img")
    console.log(img);
    let res = img.classList.toggle("true")
    if(res){
        img.style.visibility="visible"
    }else{
        img.style.visibility="hidden"
    }

}
