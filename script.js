
function btn() {
  let name = document.getElementById("name")
  let email = document.getElementById("email")
  let pass = document.getElementById("pass")

  let obj ={
    name :name.value,
    email :email.value,
    pass:pass.value
  }
  console.log(obj.name,obj.email,obj.pass);

  let ul = document.getElementById("ul");
  ul.innerHTML +=`<li>${name.value}</li>`;
  ul.innerHTML +=`<li>${email.value}</li>`;
  ul.innerHTML +=`<li>${pass.value}</li>`;
   name.value="";
   email.value="";
   pass.value="";
  
}
