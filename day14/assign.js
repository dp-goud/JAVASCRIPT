// let body = document.body
// console.log(body);
// body.onclick = () => 
// [

//     aside.style.visibility="visible"
//         // div.style.visibility="hidden"
//         // div1.style.visibility="hidden"

// ]

// let btn = document.getElementById("btn")
// console.log(btn);

// btn.onclick = () => {

// let aside = document.getElementById("aside")
// console.log(aside);
// let res = aside.classList.toggle("aside")
// console.log(res);

// if(res)
// {
//     aside.style.transform="translatey(50px)"
//     aside.style.transition="0.5s"
//     sec.style.backdropFilter="blur()"


// }else
// {
//     aside.style.transform="translatey(-800px)"
//     aside.style.transition="0.5s"
//     let sec = document.querySelector("#sec")
//     console.log(sec);
//     sec.style.filter="blur(10px)"
// }
// }


// let btn1 = document.getElementById("btn1")
// console.log(btn1);

// btn1.onclick = () => {

//     let div = document.querySelector("div")
//     console.log(div);
//     let res = div.classList.toggle("div")
//     console.log(res);
//     if(res){
//         div.style.transform = "translatey(50px)"

//     }else
//     {
//         div.style.transform = "translatey(-630px)"
//     }

// }



// let div = document.getElementById("div")
// console.log(div);

// div.onclick = () => {

//     let div1 = document.querySelector("#div1")
//     console.log(div1);
//     let res = div1.classList.toggle("div1")
//     console.log(div1);
//     if(res)
//     {
//         div1.style.transform="translatey(-600px)"
//         div1.style.transition="1s"
//         sec.style.filter="blur(5px)"
//         div.style.visibility="hidden"
//     }else
//     {
//         div1.style.transform="translatey(50px)"
//         div1.style.transition="o.5s"
//         div.style.visibility="visible"
          
//     }
// }

let btn = document.getElementById("btn")
console.log(btn);

btn.onclick = () =>{

let aside = document.getElementById("aside")
console.log(aside);
let res = aside.classList.toggle("aside")
console.log(res);

if(res) {
    aside.style.transform="translatey(1px)"
    aside.style.transition="0.5s"
}else
{
    aside.style.transform="translatey(-600px)"
    aside.style.backdropFilter="blur(7px)"
    aside.onclick = () =>{
        aside.style.transform="translatey(1px)"
    }
}

}



let btn1 = document.getElementById("btn1")
console.log(btn1);

btn1.onclick = () =>{
  let res = foot.classList.toggle("foot")
  console.log(foot);
  if (res) {
    foot.style.transform = "translatey(-1100px)"
    divv1.style.visibility ="hidden"
    ol2.onclick = () => {
      divv.style.visibility ="hidden"
      divv1.style.visibility = "visible"
      foot.style.backdropFilter = "blur(5px)"
      // window.open("url")
      // window.location.href = "url"
      
    }

  }else{
    foot.style.transform = "translatey(1px)"
    foot.style.transition = "0.5s"
    
  //   foot.onclick = () =>{
  //     foot.style.transform="translatey(1px)"
  // }
  }


}



// ol2.onclick = () =>{
//    let ref = foot.classList.toggle("foot")
//    console.log(foot);
  
//    if(ref) {
//     foot.style.transform="translatey(-1100px)"
//     foot.style.transition="0.5s"
//     foot.style.backdropFilter="blur(7px)"
//    }else
//    {
//     foot.style.transform="translatey(1px)"
//    }
   
// }


