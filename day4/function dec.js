//function declaration of js

console.log("start");
console.log(demo);
demo()

function demo()
{
    console.log("hello-world");
}
// console.log(demo);
demo( )

//

console.log(sum(30 , 30));
function sum (a,b)
{
    let c = a +b
    return c
    console.log('sijdojf');
}
console.log(sum);
console.log(sum(10 , 10));
console.log(sum(100+100 ,200));

// console.log(window.prompt())

// let m = Number(prompt('30'))
// let n = Number(prompt('20'))
// console.log(m + n);

// function demo()
// {
//     let m = Number(prompt("25"))
//     let n = Number(prompt("25"))
//     if (typeof m === "number" && typeof === "number")
//       {console.log("give input or data-type")}
// }
// demo()






//create a function declaration statement to perform all arithmatic of 3 numbers, and find largest of 3 numberrrrrs and input should be given by end user.

function demo( )
{
   let a = Number(prompt('enter a value'))
   let b = Number(prompt('enter a value'))
   let c = Number(prompt('enter a value'))
    
   if(a > b && a > c){
    console.log(a);

   }else if(b>a && b>c){
    console.log(b);
   }else{
    console.log(c);
   }
}
console.log(demo());
// demo()