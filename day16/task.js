let form = document.querySelector("form")
console.log(form);

let demo = document.querySelector("#demo")
console.log(demo);

let main = document.querySelector("#main")
console.log(main);


form.onclick = (e) => {
e.preventDefault()
if(e.target.innerHTML == "add"){
  // console.log("hudhu");
  main.innerHTML = `
   <p>${demo.value}</p>
   <button>delete</button>
   <button>edit</button> `
   demo.value = ""

}else if(e.target.innerHTML=="delete"){
  console.log("hiii");

  
}
}