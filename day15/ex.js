let btn = document.getElementById("btn")
console.log((btn));

let speech = new SpeechSynthesisUtterance()
console.log(speech);

btn.onclick = () => {

    let demo = document.getElementById("demo").value
    console.log(demo);
     speech.text = demo
    speechSynthesis.speak(speech)
   
}



// let demo1 =document.getElementById("demo1")
// console.log(demo1);
// demo1.c = () => {
//     let demo2 = document.getElementById("demo2")
//     console.log(demo2);
//     let text = new TextDecoderStream()
//     console.log(text);
//     text.
// }


let demo1 = document.querySelector("#demo1")
console.log(demo1);

demo1.onclick = () =>{
   
    
}