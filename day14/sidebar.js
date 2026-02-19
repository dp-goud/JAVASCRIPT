let btn1 = document.getElementById("btn1")
console.log(btn1);

btn1.onclick = () => {

let ol = document.querySelector("ol")
console.log(ol);
let res = ol.classList.toggle("ol")
console.log(res);
if(res)
{
    ol.style.transform="translate(-100px)"
    ol.style.transition="0.5s"
}else
{
    ol.style.transform="translate(2px)"
    ol.style.transition="0.5s"

}
}