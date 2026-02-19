// demo()
// let demo = function(){
//     console.log("hello");
//     return 'hello-world'
//     console.log("jeijeijd");
// }
// console.log(demo);
// console.log(demo());

// let sum = function() {
//     let m = Number(prompt("enter m value"))
//     let n = Number(prompt("enter n value"))
//     for (let i=m; i<=n; i++){
//         console.log(i);
//     }
// }
// console.log(sum);
// sum()

let sum = function(){
    let a = Number(prompt("enter a value"))
    let b = Number(prompt("enter b value"))
    let c = Number(prompt("enter c value"))
   
    if(a > b && a > c){
        console.log(a);
    
       }else if(b>a && b>c){
        console.log(b);
       }else{
        console.log(c);
       }
}
sum()