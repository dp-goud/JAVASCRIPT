// new Promise((resolve,reject) =>{
// let room = true 
// if(room){
// return resolve()
// }else{
//     return reject()
// }
// })
// .then (() => {

//     console.log('room is cleaned');

// })
// .then (() => {

//     console.log(5+5);

// })
// .then (() => {

//     console.log('hello');

// })
// .catch (() => {
//     console.log('room is not cleaned');
// })



// let sample = new Promise((resolve,reject) =>
// {
//     setInterval(() =>{
//         room = true
//         if(room){
//             return resolve()
//         }else{
//             return reject()
//         }
//     },5000)
// })

// .then(() => {
//     console.log('sample is successful');
// })
// .catch(() =>{
//     console.log('sample is not successful');
// })
// sample()
// ####################exxxxxxxxxx
function sample (m,n)
{
    new Promise((resolve,reject) =>{
        setTimeout(() =>{
            if(isNaN(m) || isNaN(n)){
                return reject()
            }
            if(typeof m==="number" && typeof n==="number"){
                console.log("hello-world");
            }
            return resolve()
        },5000)
    })
    .then (() =>{
        console.log('successful');
    })
    .catch(() =>{
        console.log('error occured');
    })
}
sample(1,10)
function demo ()
{
    console.log('ahahah');
}
demo()

// ##########exxxxxxxxxxxxxxxxx
function main(m,n){

    new Promise ((resolve,reject) =>{
        setTimeout(() =>{
            if(isNaN(m) || isNaN(n)){
                return reject()
            }
            for( let i=m; i=n; i++){
                return resolve()
            }
        },4000)
    })
    .then(() => {
        console.log('succesful');
    })
    .catch(() => {
        console.log('error');
    })
}
main(1,10)
function home(){
    console.log('welcome-home');
}
home()