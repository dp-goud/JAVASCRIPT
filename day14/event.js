let demo = document.getElementById("demo")
console.log(demo);

demo.onclick = () => {

    let aside = document.querySelector("aside")
    console.log(aside);
    let res = aside.classList.toggle("result")
    console.log(res);
    if(res)
    {
        aside.style.display="block"
    }else
    {
        aside.style.display="none"
    }
}
let section = document.querySelector("section")
console.log(section);

section.onclick = () => {
     let aside = document.querySelector("aside")
     console.log(aside);
     aside.style.display="none"

}