var a = 10
let b= 20
function demo()
{
    console.log(a);
    console.log(b);
}
demo()

function parent()
{
    let a=100
    let b=200
    function child()
    {
        console.log(a);
        console.log(b);
    }
    return child()
}
parent()

//
// function parent()
// {
//     let a=10
//     function child()
//     {
//         console.log(a);
//         let b= 20
//         function child2
//         {
//             console.log(b);
//         }
//         return child2()
//     }
//     return child()
// }
// parent()()

// function parent()
// {
//     let a= 10
//     function child()
//     {
//         console.log(a);

//     }
//     return child
// }
// parent()()


function parent(){
    function child1()
    {
        console.log("i'am child1");
    }
    function child2(){
        console.log("i'am child2");
        function a(){
            console.log("hhh");
        }
        return a
    }
    return[child1 , child2]
}
let res=parent()
res[0]()
res[1]()()