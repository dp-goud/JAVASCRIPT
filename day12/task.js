
let a = document.body
console.log(a);
let table = document.createElement("table")
console.log(table);
table.style.border="2px solid "
table.style.height="400px"
table.style.width="500px"

document.body.appendChild(table)




let tr1 = document.createElement("tr")
console.log(tr1);
table.append(tr1)
tr1.style.height="100px"
tr1.style.backgroundColor="red"
let td1 = document.createElement("td")
console.log(td1);
tr1.append(td1)
td1.textContent="A"
let td2 = document.createElement("td")
console.log(td2);
tr1.append(td2)
td2.textContent="B"
let td3 = document.createElement("td")
console.log(td3);
tr1.append(td3)
td3.textContent="C"




let tr2 = document.createElement("tr")
console.log(tr2);
table.append(tr2)
tr2.style.height="100px"
tr2.style.backgroundColor="blue"

let td4 = document.createElement("td")
console.log(td4);
tr2.append(td4)
td4.textContent="D"
td4.setAttribute("colspan",2)
// let td5 = document.createElement("td")
// console.log(td5);
// tr2.append(td5)
// td5.textContent="D"
let td6 = document.createElement("td")
console.log(td6);
tr2.append(td6)
td6.textContent="D"
td6.setAttribute("rowspan",2)





let tr3 = document.createElement("tr")
console.log(tr3);
table.append(tr3)
tr3.style.backgroundColor="green"

let td7 = document.createElement("td")
console.log(td7);
tr3.append(td7)
td7.textContent="G"
let td8 = document.createElement("td")
console.log(td8);
tr3.append(td8)
td8.textContent="H"
// let td9 = document.createElement("td")
// console.log(td9);
// tr3.append(td9)
// td9.textContent="I"