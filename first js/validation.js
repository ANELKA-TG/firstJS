
const form= document.getElementById('form')
const name_input= document.getElementById('name-input')
const email_input= document.getElementById('email-input')
const password_input= document.getElementById('password-input')
const repeat_input= document.getElementById('repeat-input')

form.addEventListener('submit',(e)=> {
   // e.preventDefault()
   let errors=[]
   if(name_input){
    errors=getsignupFormErrors(name_input.value,email_input.value,password_input.value,repeat_input.value)
   }
   else{
    errors=getLoginFormErrors(email_input.value,password_input.value)
   }
})

function getsignupFormErrors(name,email,password,repeat){
let errors=[]

if(name === '' || name== null){
    errors.push('name is required')
    name_input.parentElement.classList.add('incorrect')
}

if(email === '' || email== null){
    errors.push('email is required')
    email_input.parentElement.classList.add('incorrect')
}

if(password === '' || password== null){
    errors.push('password is required')
    password_input.parentElement.classList.add('incorrect')
}

if(repeat === '' || repeat== null){
    errors.push('name is required')
    repeate_input.parentElement.classList.add('incorrect')
}
return errors;
}
    