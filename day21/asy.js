
 let asy = async ()  =>
{
   let asy = await window.fetch("https://restcountries.com/v3.1/all?fields=name,flags")
   console.log(asy);
   let res = await asy.json()
   console.log(res);
   for(let ele of res)
   {
      console.log(ele);
      console.log(ele.flags);
      let demo = document.getElementById("demo")
      console.log(demo);
      let tr = `
      <tr>
      <td>${ele.name}</td>
      <td> ${ele.name}</td>
      <td>${ele.id}</td>
      <td><img src=${ele.flags.png} /></td>
      </tr>
      `
      demo.innerHTML += tr
   }
}
asy();