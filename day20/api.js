// let obj ={
//     name :"imran",
//     id : 1,
//     Boolean : true,
// }


// let obj1 = JSON.stringify(obj)
// console.log(obj1);
// let obj2 = JSON.parse(obj1)
// console.log(obj2);


// window.fetch("https://api.github.com/users")
// .then((api) => api.json())
// .then((res) => {
//     console.log(res);
//     console.log(res[0]);
//     console.log(res[1]);
//     for(let ele of res)
//     {
//         console.log(ele);
//         console.log(ele.name);
//         console.log(ele.id);
//         let demo = document.getElementById("demo")
//         console.log(demo);
//         let tr = `
//         <tr>
//         <td>${ele.login}</td>
//         <td>${ele.id}</td>
//         <td><img src=${ ele.avatar_url}  /></td>
//         </tr>`
//         demo.innerHTML += tr
//     }
// })


window.fetch("https://restcountries.com/v3.1/independent?status=true")
.then((api) => api.json())
.then((don) => {
    console.log(don);
    for(let dp of don)
    {
        console.log(dp);
        let demo = document.getElementById("demo")
        console.log(demo);
        let tr =`
        <tr>
        <td>${don.login}</td>
        <td>${don.id}</td>
        <td><img src=${don. image }  /></td>
        `
        demo.innerHTML += tr
    }
})
