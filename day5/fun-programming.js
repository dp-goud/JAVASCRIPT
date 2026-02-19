// function main(task)
// {
//     console.log(task());
// }
// main(function(){
//    console.log("i am call-back fun1");
   
// })
// main(function(){
//     console.log("i am call-back fun2");
//  })



 function name(a,b,task) {
    let c = task(a,b)
     return c
 }
 let add= name(
    2,2,function(a,b)
    {
        return a+b
    }

 )
 console.log(add);