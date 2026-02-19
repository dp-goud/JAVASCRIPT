(function demo()
{
    console.log("hello");
}
)();

(function()
{
    console.log("js");
}
) ();


let a = (() => 
{
    console.log("web-tec");
}

)();

(function(a,b){
    let c= a+b;
    console.log(c);
}
)(10,20);



(( )=> {
    var a ="abhi"
    function demo()
    {
        console.log(a);
    }
    demo()
     
    var b = "imran"
    function demo1()
    {
        console.log(b);
    }
    demo1() 
}) ();