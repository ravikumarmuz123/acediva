// Error Message
function createErrorMessage(element, message) {
    let errorMessage = document.createElement('p');
    errorMessage.classList.add('error-message', 'text-danger');
    errorMessage.textContent = message;
    let exist = element.nextElementSibling;

    if (!exist || !exist.classList.contains('error-message')) {
        element.parentNode.insertBefore(errorMessage, element.nextSibling);
    } else {
        exist.textContent = message;
    }
}

window.addEventListener('DOMContentLoaded', function(){
    // Login Page Form Validations
    if (location.pathname === '/user/login') {
        const loginForm = document.getElementById('user-login-form');
        const username = loginForm.querySelector('#edit-name');
        const password = loginForm.querySelector('#edit-pass');
        const loginBtn = loginForm.querySelector('#edit-submit');
    
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
    
            const errorMessages = loginForm.querySelectorAll('.error-message');
            errorMessages.forEach(msg => msg.remove());
    
            let hasError = false;
    
            if (username.value.trim() === '') {
                username.classList.add('error');
                createErrorMessage(username, 'Please enter a valid email ID');
                hasError = true;
            } else {
                username.classList.remove('error');
            }
    
            if (password.value.trim() === '') {
                password.classList.add('error');
                createErrorMessage(password, 'Please enter your password');
                hasError = true;
            } else {
                password.classList.remove('error');
            }
    
            if (!hasError) {
                loginForm.submit();
            }
        });
    }

    // Checkout form validations
    if(location.pathname.includes('/order_information')){
        const checkoutForm = document.querySelector('form.commerce-checkout-flow-multistep-default');
        const submit = checkoutForm.querySelector('.form-actions input.form-submit');

        submit.addEventListener('click', function(e){
            e.preventDefault();

            const selectDate = checkoutForm.querySelector('input[name="select_date"]');
            const selectTime = checkoutForm.querySelectorAll('input[name="time_slot"]');
            const firstName = checkoutForm.querySelector('input.given-name');
            const lastName = checkoutForm.querySelector('input.family-name');  
            const streetAddress = checkoutForm.querySelector('input.address-line1');  
            const pinCode = checkoutForm.querySelector('input.postal-code');
            const mobile = checkoutForm.querySelector('input[name="payment_information[billing_information][field_mobile][0][value]"]');  

            const errorMessages = checkoutForm.querySelectorAll('.error-message');
            errorMessages.forEach(msg => msg.remove());

            let hasError = false;

            if(selectDate){
                if(!selectDate.value){
                    selectDate.classList.add('error');
                    createErrorMessage(selectDate, 'Please Select Date');
                    hasError = true;
                }else{
                    selectDate.classList.remove('error');
                }
            }

            if(selectTime.length > 0){
                selectTime.forEach((time) => {
                    if(!time.checked){
                        time.classList.add('error');
                    }else{
                        time.classList.remove('error');
                    }
                });
            }
            
            if(firstName){
                if(firstName.value.trim() === ''){
                    firstName.classList.add('error');
                    createErrorMessage(firstName, 'Enter first name');
                    hasError = true;
                }else{
                    firstName.classList.remove('error');
                }
            }

            if(lastName){
                if(lastName.value.trim() === ''){
                    lastName.classList.add('error');
                    createErrorMessage(lastName, 'Enter last name');
                    hasError = true;
                }else{
                    lastName.classList.remove('error');
                }
            }

            if(streetAddress){
                if(streetAddress.value.trim() === ''){
                    streetAddress.classList.add('error');
                    createErrorMessage(streetAddress, 'Enter street address');
                    hasError = true;
                }else{
                    streetAddress.classList.remove('error');
                }
            }

            if(pinCode){
                if(pinCode.value.trim() === ''){
                    pinCode.classList.add('error');
                    createErrorMessage(pinCode, 'Enter pincode');
                    hasError = true;
                }else{
                    pinCode.classList.remove('error');
                }
            }

            if(mobile){
                if(mobile.value.trim() === ''){
                    mobile.classList.add('error');
                    createErrorMessage(mobile, 'Enter mobile number');
                    hasError = true;
                }else{
                    mobile.classList.remove('error');
                }
            }
            if (!hasError) {
                checkoutForm.submit();
            }
        });
    }
});