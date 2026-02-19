// console.log(window);
// console.log(typeof window);

// console.log(window.document);
// console.log(document);
// console.dir(document);

// window.prompt()
// window.alert()
// // window.confirm()

// console.log(window.history);
// console.log(window.navigator);
// console.log(window.screen);
// console.log(window.document);

// console.log(document);
// console.log(document.url);
// console.log(document.baseURI);
// console.log(document.doctype);
// console.log(document.characterSet);
// console.log(document.head);
// console.log(document.title);
// console.dir(document.head);
// document.title = "flipkart"
// console.log(document.body);

// document.write("abcd")

// document.writeln("imran")
// document.writeln("imran")
// document.writeln("imran")
 
// document.write("<h1> hi</h1>")


// let link = document.links
// console.log(link);
// console.log(link.length);
// console.log(link[0]);
// console.log(link[1]);
// console.log(link[2]);
// link[0].id="demo1"
// link[1].href ="http://www.pixabay.com"
// for(let i=0; i<link.length; i++){
//     console.log(link[i]);
//     link[i].className ="demo"
// }

let image =document.images
console.log(image);
 for(let i=0; i<image.length; i++){
    console.log(image[i]);
    image[i].style.height="250px"
    image[i].style.width="250px"
    image[i].style.borderRadius="100%"
    image[i].alt ="demo"
 }

let form = document.forms
console.log(form);
form[0].style.backgroundImage="url(https://cdn.pixabay.com/photo/2023/08/24/01/01/boy-8209561_640.jpg)"

console.dir(form[0]);
console.log(form[0].children);

form[0].onsubmit=function(e){
   e.preventDefault()
   console.log(form[0].children);
   let name = form[0].children[0]
   console.log(name.value);
   let password = form[0].children[2]
   console.log(password.value);
   if(name.value ==="abhi" && password.value ==="abhi@12")
   {
      window.open("http://flipkart.com")

   }else(
      window.alert("given password is wrong")
   )
}


// console.log(typeof undefined);

// document.writeln("hello-world")