// Loading Spinner

let loaderTimeout;

function showLoader() {
    const loader = document.getElementById('loading-spinner-wrapper');
    loader.classList.add('visible');
}

function hideLoader() {
    clearTimeout(loaderTimeout); // Clear any existing timeout
    loaderTimeout = setTimeout(() => {
        const loader = document.getElementById('loading-spinner-wrapper');
        loader.classList.remove('visible');
    }, 1000); // Adjust the timeout duration as needed (e.g., 300ms)
}
window.addEventListener('beforeunload', function(){
    showLoader();
});
window.addEventListener('load', function(){
    hideLoader();
});
window.addEventListener('pageshow', function(e){
    if(e.persisted){
        hideLoader();
    }
});


// Loading Spinner Ends
window.addEventListener('DOMContentLoaded', function(){

    if(this.document.body.classList.contains('user-type-vendor')){
        const siteLogo = this.document.querySelector('a.site-logo');
        if(siteLogo){
            siteLogo.href = '/user/vendordashboard';
        }
    }

    if(document.body.classList.contains('path-frontpage')){
        const footerMenuItemHome = document.querySelector('ul.navbar-nav[data-block="footer"] > li:first-child a');
        footerMenuItemHome.classList.add('is-active');
    }

    if(this.location.pathname.includes('/my-orders')){
        const footerMenuItemOrders = document.querySelector('ul.navbar-nav[data-block="footer"] > li:nth-child(2) a');
        footerMenuItemOrders.classList.add('is-active');
    }


    // if(location.pathname.includes('/products-by-category/')){
        
    //     const heading = this.document.createElement('h4');
    //     heading.classList.add('filter-heading');
    //     const filter = document.querySelector('.view-product-listing-by-category .view-filters');
    //     filter.parentNode.insertBefore(heading, filter.nextSibling);

    //     function updateSubCategoryTitle(){
    //         const checkedRadio = document.querySelector('#views-exposed-form-product-listing-by-category-page-1 input[type="radio"]:checked');
    //         if(checkedRadio){
    //             const label = document.querySelector(`label[for="${checkedRadio.id}"]`);
    //             const filterHeading = document.querySelector('.filter-heading');
    //             if(filterHeading){
    //                 filterHeading.textContent = label ? label.textContent : '';
    //             }
    //         }
    //     }

    //     updateSubCategoryTitle();

    //     document.querySelectorAll('#views-exposed-form-product-listing-by-category-page-1 input[type="radio"]').forEach((radio) => {
    //         radio.addEventListener('change', updateSubCategoryTitle);
    //     });
        
    // }

    if(location.pathname.includes('/order_information')){
        const orderSummaryBlock = document.querySelector('.layout-region-checkout-secondary');
        if(orderSummaryBlock){
            orderSummaryBlock.style.display = 'none';
        }

        const razorpayInput = document.querySelector('#edit-payment-information-payment-method-razorpay');
        if(razorpayInput){
            razorpayInput.checked = true;
        }
    }

    // ---------Address Book Page-------------

    if (location.pathname.includes('/address-book')) {
    
        const addressProfiles = document.querySelectorAll('.address-book__profiles .address-book__profile');
    
        // Appending toggler element
        if (addressProfiles.length > 0) {
            addressProfiles.forEach((address) => {
                const addressActionToggler = document.createElement('div');
                addressActionToggler.classList.add('address-profile-action-toggler');
                address.appendChild(addressActionToggler);
    
                addressActionToggler.addEventListener('click', function(event) {
                    event.stopPropagation();
                    address.classList.toggle('action-menu-active');
                });
            });
        }
    
        // Adding click event on profile div to close menu
        addressProfiles.forEach((profile) => {
            profile.addEventListener('click', function() {
                if (profile.classList.contains('action-menu-active')) {
                    profile.classList.remove('action-menu-active');
                }
            });
        });
    }

    if(this.location.pathname.includes('/user/profile')){
        const userProfileImg = document.querySelector('#edit-user-advanced .current-logo');
        const defaultImgSrc = userProfileImg.src;
        const selectImgField = document.getElementById('edit-upload-logo-upload');
        if(userProfileImg){
            userProfileImg.addEventListener('click', function(){
                // selectImgField.style.display = 'block';
                selectImgField.click();
            });
            selectImgField.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if(file){
                    const reader = new FileReader();
                    reader.onload = function(e){
                        userProfileImg.src = e.target.result;
                    }
                    reader.readAsDataURL(file);
                }else{
                    userProfileImg.src = defaultImgSrc;
                }
            });
        }

        const currentPasswordContainer = document.querySelector('#edit-user-advanced #edit-current-password-container');
        const passwordContainer = document.querySelector('#edit-user-advanced #edit-password-container');
        const resetPasswordButton = document.querySelector('#edit-user-advanced #reset-password-button');

        if(currentPasswordContainer && passwordContainer){
            resetPasswordButton.addEventListener('click', function(){
                currentPasswordContainer.style.display = 'block';
                passwordContainer.style.display = 'block';
            });

            const currentPass = currentPasswordContainer.querySelector('input[type="password"]');
            const newPass = passwordContainer.querySelectorAll('input[type="password"]');

            newPass.forEach((pass) => {
                pass.disabled = true;
            });

            currentPass.addEventListener('input', function(){
                if(currentPass.value != 0){
                    newPass.forEach((pass) => {
                        pass.disabled = false;
                    });
                }else{
                    newPass.forEach((pass) => {
                        pass.disabled = true;
                    });
                }
            });
        }

    }

    // Displaying datepicker on focus of date Input
    if(this.location.pathname.includes('/order_information')){
        const date = this.document.querySelector('form .form-item-select-date input[type="date"]');
        date.addEventListener('click', function(){
            date.showPicker();
        });

        // Select Vendor

        const vendorList = document.querySelector('#vendor-list');
        const vendorHeading = document.querySelector('.vendor-list-wrappper .vendor-heading');
        const vendors = document.querySelectorAll('ul#vendor-list li');
        const selectedVendorField = document.querySelector('.selected_vendor_data');
        const ratings = document.querySelectorAll('#vendor-list li .rating');

        vendorHeading.addEventListener('click', function(){
            vendorList.classList.toggle('show');
        });

        document.addEventListener('click', function(event) {
            // Check if the click is outside the vendor list and vendor heading
            if (!vendorList.contains(event.target) && !vendorHeading.contains(event.target)) {
                vendorList.classList.remove('show');
            }
        });

        if(vendors.length > 0){
            vendors.forEach((vendor) => {
                vendor.addEventListener('click', function(e){
                    vendors.forEach(ven => {ven.classList.remove('selected');});
                    vendor.classList.add('selected');
                    const vendorId = vendor.dataset.vendorId;
                    const slectedData = Array.from(vendor.children).map(child => child.cloneNode(true));
                    vendorHeading.innerHTML = '';
                    slectedData.forEach(child => vendorHeading.appendChild(child));
                    selectedVendorField.value = vendorId;
                    vendorList.classList.remove('show');
                });
            });

            // Representing the rating in star form

            ratings.forEach(rating => {
                const score = parseFloat(rating.getAttribute('data-rating'));
                const fullStars = Math.floor(score);
                const halfStar = score % 1 >= 0.5 ? 1 : 0;
            
                let stars = '';
                for (let i = 0; i < fullStars; i++) {
                    stars += '<span class="star full-star"></span>'; // Full star
                }
                if (halfStar) {
                    stars += '<span class="star half-star"></span>'; // Half star
                }
                for (let i = 0; i < 5 - fullStars - halfStar; i++) {
                    stars += '<span class="star empty-star"></span>'; // Empty star
                }
                
                if(score === 0){
                    rating.innerHTML = '(0 Reviews)';
                }else{
                    rating.innerHTML = stars;
                }    
            });

        }else{
            vendorList.classList.add('no-result');
            vendorList.innerHTML = '<li>No Vendor Available</li>';
        }

    }

    if(this.location.pathname.includes('/review')){

        const starLabels = document.querySelectorAll('.review-form .form-item-rating label');
        const starInputs = document.querySelectorAll('.review-form .form-item-rating .star-input');

        if(starLabels.length > 0){

            starLabels.forEach(label => {
                label.addEventListener('mouseenter', function() {
                    label.classList.add('hovered');
                    let currentItem = label.parentNode;
                    while(currentItem.previousElementSibling){
                        let prevItem = currentItem.previousElementSibling;
                        let prevLabel = prevItem.querySelector('label');
                        prevLabel.classList.add('hovered');
                        currentItem = currentItem.previousElementSibling;
                    }
                });
        
                label.addEventListener('mouseleave', function() {
                    label.classList.remove('hovered');
                    let currentItem = label.parentNode;
                    while(currentItem.previousElementSibling){
                        let prevItem = currentItem.previousElementSibling;
                        let prevLabel = prevItem.querySelector('label');
                        prevLabel.classList.remove('hovered');
                        currentItem = currentItem.previousElementSibling;
                    }
                });
            });

            starInputs.forEach(input => {
                input.addEventListener('change', function(){
                    if(input.checked){
                        let currentItem = input.parentNode;
                        currentItem.classList.add('checked');
                        while (currentItem.previousElementSibling) {
                            currentItem.previousElementSibling.classList.add('checked');
                            currentItem = currentItem.previousElementSibling;
                        }
                        
                        currentItem = input.parentNode; // Resetting the current item
                        while (currentItem.nextElementSibling) {
                            currentItem.nextElementSibling.classList.remove('checked');
                            currentItem = currentItem.nextElementSibling;
                        }
                    }
                });
            });
        }
    }

    // Servive request update form
    if(this.location.pathname.includes('/service-request-details/update')){
        const form = document.querySelector('.vendor-order-edit-form');
        if(form){
            const completeOptions = form.querySelector('.service-complete-options-container');
            const cancelOptions = form.querySelector('.service-cancel-options-container');
            const orderStates = form.querySelectorAll('input.new-order-state');
            orderStates.forEach(state => {
                state.addEventListener('change', function(e){
                    if(state.checked && state.value == 'service'){
                        cancelOptions.style.display = 'none';
                        completeOptions.style.display = 'block';
                        cancelOptions.querySelectorAll('input[type="checkbox"]').forEach(input => {
                            input.required = false;
                        });
                        completeOptions.querySelectorAll('input[type="checkbox"]').forEach(input => {
                            input.required = true;
                        });
                        
                    }
                    if(state.checked && state.value == 'cancel'){
                        completeOptions.style.display = 'none';
                        cancelOptions.style.display = 'block';
                        completeOptions.querySelectorAll('input[type="checkbox"]').forEach(input => {
                            input.required = false;
                        });
                        cancelOptions.querySelectorAll('input[type="checkbox"]').forEach(input => {
                            input.required = true;
                        });
                    }
                })
            })
        }
    }
    

});

// Menu Active and Form Data Handling
(function ($, Drupal) {
    Drupal.behaviors.orderInformation = {
        attach: function (context, settings) {
            const userId = settings.userId || 'defaultUser'; // Get this dynamically based on the logged-in user

            // Mutation Observer for Menu Activation
            const observer = new MutationObserver(() => {
                const orderInfo = $('.order-information', context).get(0);
                const footerItem = $('#footer ul.nav li:nth-child(2) a', context).get(0);

                if (orderInfo && footerItem) {
                    $(footerItem).addClass('is-active');
                    observer.disconnect(); // Stop observing after class is added
                }
            });

            
        }
    };    

})(jQuery, Drupal);


