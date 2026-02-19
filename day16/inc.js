// let add = document.getElementById("add")
// console.log(add);
// let sub = document.getElementById("sub")
// console.log(sub);
// let demo = document.getElementById("demo")
// console.log(demo);

// add.onclick = () => {

//     console.log (demo.value);
//     demo.value++

// }
// sub.onclick =() => {
//     // console.log(demo.value);
//     let count = 0
//     if(demo.value > count)
//     {
//         demo.value--
//     }else
//     {
//         count
//     }
// }
let add = document.getElementById("add")
console.log(add);
let sub =document.getElementById("sub")
console.log(sub);
let demo = document.getElementById("demo")
console.log(demo);

add.onclick=() =>{
  // console.log(demo.value);
  demo.value++

}
sub.onclick = () =>{
  // console.log(demo.value);
let count = 0
if(demo.value>count)
{
  demo.value--
}else{
  count
}
}

function hello ()
{
    let res = window.navigator.geolocation.getCurrentPosition((position) => {
        //    console.log(position);
        let {latitude,longitude} = position.coords
        console.log(latitude,longitude);
        let maps = `https://www.google.com/maps/place/${latitude},${longitude}`
        console.log(maps);
    })
    console.log(res);
}
hello()


let btn = document.getElementById("btn")
console.log(btn);

btn.onclick = () =>{

  let video =document.getElementById("video")
  console.log(video);
//   let res = window.navigator.mediaDevices.getDisplayMedia()
  let res = window.navigator.mediaDevices.getUserMedia({
    audio:true,
    video:{height:300, width: 300}

  })
  .then( (stream) =>{
  video.srcObject = stream
  video.play()
  })
  .catch(() =>{
    console.log("error occured");
  })
  console.log(res);

}