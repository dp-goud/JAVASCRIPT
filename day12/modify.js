let a = document.body
console.log(a);
a.innerHTML +="<h2> web-tec </h2>"

let b = document.getElementById("b")
console.log(b);
b.style.border="2px solid green"

b.innerHTML = `<ol id="demo1"> 
  <li> item1 </li>
  <li> item2 </li>
  <li> item3 </li>
  <li> item4 </li
// </ol>`

// b.style.color="orange"
// b.style.listStyle ="none"

// create element
// step1 create an element using create Element
// let h1 = document.createElement("h1")
// console.log(h1);
// h1.textContent="react js"
 
// step2  append element to parent using appendchild() or append()

// document.body.appendChild(h1)
// 
// let ol =document.createElement("ol")
// console.log(ol);
// ol.style.backgroundColor="red"
// ol.setAttribute("type","A")

// let li1 = document.createElement("li")
// console.log(li1);
// li1.textContent="web-tec"
// ol.append(li1)
// let li2 = document.createElement("li")
// console.log(li2);
// li1.textContent="java"
// ol.append(li2)

// let demo = document.getElementById("demo")
// console.log(demo);
// demo.style.border="2px solid"
// demo.append(ol)