let form = document.querySelector("form")
console.log(form);

form.onsubmit = (e) => {

  e.preventdefault()
  let name = document.getElementById("name")
   console.log(name);
   let password = document.getElementById("password")
   console.log(password);
  
   let tr = `
   <td>${name.value}</td>
   <td>${password.value}</td>
   `
   name.value=""
   password.value=""
   let table = document.getElementById("table")
   console.log(table);
   table.innerHTML += tr

}