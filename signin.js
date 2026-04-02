const form = document.getElementById('form');
const error_messages = document.getElementById('error-messages');
const name_input = document.getElementById('name');
const email_input = document.getElementById('email');
const password_input = document.getElementById('password');
const repeat_password_input = document.getElementById('repeat_password');

function submit(){
    alert("you have successfully been signed");

}

form.addEventListener('submit', (e) => {
    let errors = [];

    // Determine form type and validate accordingly
    if (name_input) {
        // This is a signup form
        errors = getSignupFormErrors(
            name_input.value,
            email_input.value,
            password_input.value,
            repeat_password_input.value
        );
    } else {
        // This is a signin form
        errors = getSigninFormErrors(email_input.value, password_input.value);
    }

    if (errors.length > 0) {
        e.preventDefault();
        error_messages.innerText = errors.join(". ");
        //error_messages.parentElement.classList('incorrect')
    }

    else{
        submit();
    }
});

function getSignupFormErrors(name, email, password, repeatpassword) {
    let errors = [];

    if (name === '' || name == null) {
        errors.push('name is required');
        name_input.parentElement.classList.add('incorrect');
    }

    if (email === '' || email == null) {
        errors.push('email is required');
        email_input.parentElement.classList.add('incorrect');
    }

    if (password === '' || password == null) {
        errors.push('password is required');
        password_input.parentElement.classList.add('incorrect');
    }

    if (repeatpassword === '' || repeatpassword == null) {
        errors.push('please repeat password');
        repeat_password_input.parentElement.classList.add('incorrect');
    }

    if(password.length< 6){
        errors.push('password must have at least 6 characters');
        password_input.parentElement.classList.add('incorrect');
    }

    else if(password.length>15){
        errors.push('password must be less than 15 characters');
        password_input.parentElement.classList.add('incorrect');
    }

    if(password!==repeatpassword){
        errors.push('password does not match please try again');
        password_input.parentElement.classList.add('incorrect');
        repeat_password_input.parentElement.classList.add('incorrect');
    }

    return errors;
}

function getSigninFormErrors(email, password) {
    let errors = [];

    if (email === '' || email == null) {
        errors.push('email is required');
        email_input.parentElement.classList.add('incorrect');
    }

    if (password === '' || password == null) {
        errors.push('password is required');
        password_input.parentElement.classList.add('incorrect');
    }


    return errors;
}



