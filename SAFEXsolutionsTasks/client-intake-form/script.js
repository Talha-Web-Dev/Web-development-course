const form = document.getElementById("leadForm");

const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e){

e.preventDefault();

let valid = true;

successMessage.textContent="";

function showError(id,message){

const input=document.getElementById(id);

const error=document.getElementById(id+"Error");

input.classList.add("invalid");

input.classList.remove("valid");

error.textContent=message;

valid=false;

}

function showSuccess(id){

const input=document.getElementById(id);

const error=document.getElementById(id+"Error");

input.classList.remove("invalid");

input.classList.add("valid");

error.textContent="";

}

const name=document.getElementById("name").value.trim();

const email=document.getElementById("email").value.trim();

const company=document.getElementById("company").value.trim();

const service=document.getElementById("service").value;

const message=document.getElementById("message").value.trim();

if(name.length<3)
showError("name","Name must contain at least 3 characters.");
else
showSuccess("name");

const emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/i;

if(!emailPattern.test(email))
showError("email","Enter a valid email address.");
else
showSuccess("email");

if(company==="")
showError("company","Company name is required.");
else
showSuccess("company");

if(service==="")
showError("service","Please select a service.");
else
showSuccess("service");

if(message.length<20)
showError("message","Message must contain at least 20 characters.");
else
showSuccess("message");

if(valid){

successMessage.textContent="Form submitted successfully!";

successMessage.className="success";

form.reset();

document.querySelectorAll("input,select,textarea").forEach(el=>{
el.classList.remove("valid");
});

}

});