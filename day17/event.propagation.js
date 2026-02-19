let gp = document.getElementById("gp")
console.log(gp);
gp.addEventListener("click",(e) =>{
    e.stopPropagation()
    console.log("gp_click");
    gp.style.backgroundColor = "gold"
})

let parent = document.getElementById("parent")
console.log(parent);
parent.addEventListener("click",(e) =>{
    e.stopPropagation()
    console.log("parent_click");
    parent.style.backgroundColor = "green"
})

let child = document.getElementById("child")
console.log(child);
child.addEventListener("click",(e) => {
    e.stopPropagation()
    console.log("child_click");
    child.style.backgroundColor = "blue"
})



let old = document.getElementById("old")
console.log(old);
old.addEventListener("click" , (e) => {
    e.stopPropagation()
    console.log("old_click");
    old.style.backgroundColor = "orange"
})


let men = document.getElementById("men")
console.log(men);
men.addEventListener("click" , (e) => {
    e.stopPropagation()
    console.log("men_click");
    men.style.backgroundColor = "green"
})


let sibling1 = document.getElementById("sibling1")
console.log(sibling1);
sibling1.addEventListener("click" , (e) => {
    e.stopPropagation()
    console.log("sibling1_click");
    sibling1.style.backgroundColor = "red"
})

let chotu = document.getElementById("chotu")
console.log(chotu);
chotu.addEventListener("click" , (e) => {
    e.stopPropagation()
    console.log("chotu_click");
    chotu.style.backgroundColor = "white"
})


let sibling2 = document.getElementById("sibling2")
console.log(sibling2);
sibling2.addEventListener("click" , (e) => {
    e.stopPropagation()
    console.log("sibling2_click");
    sibling2.style.backgroundColor = "yellow"
})


// function fun () {
// let str = ""
// for(let i=0 , i<4 , i++){
//    for (let j=0, j<4, j++){
//     str+ = str"*"
//    }
//    str str+ "*"
// }

// str+ = "\n"
// }