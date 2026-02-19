// implicit return arrow function

let a =() => console.log("hello");
console.log(a);
a()

// explicit return arrow function

let b = () => {return 'hello-world'}
console.log(b);
console.log(b());
b()

let sum= (a,b)=>{
    let c= a+ b
    return c
}
console.log(sum(10,10));
sum()


let main=(a,b,task)=>{
    let c=task (a,b)
    return c
}
let sum1= (a,b)=>{
    let c= a+b
    return c
}
console.log(sum1(10,10));


let sub= (a,b)=>{
    let c= a-b
    return c
}
console.log(sub(10,10));