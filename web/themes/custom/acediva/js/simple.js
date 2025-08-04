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

            observer.observe(document.body, { childList: true, subtree: true });

            // Function to load input values from sessionStorage
            function loadInputValues() {
                const firstNameInput = $('.given-name', context).get(0);
                const secondNameInput = $('.family-name', context).get(0);
                const autoFirstNameInput = $('#edit-first-name', context).get(0);
                const autoSecondNameInput = $('#edit-last-name', context).get(0);

                if (firstNameInput) {
                    firstNameInput.value = sessionStorage.getItem(`${userId}_firstName`) || '';
                }
                if (secondNameInput) {
                    secondNameInput.value = sessionStorage.getItem(`${userId}_secondName`) || '';
                }
                if (autoFirstNameInput) {
                    autoFirstNameInput.value = sessionStorage.getItem(`${userId}_firstName`) || '';
                }
                if (autoSecondNameInput) {
                    autoSecondNameInput.value = sessionStorage.getItem(`${userId}_secondName`) || '';
                }
            }

            // Load initial values
            loadInputValues();

            // Save data in sessionStorage on input change
            $('.given-name, .family-name', context).on('input', function() {
                sessionStorage.setItem(`${userId}_firstName`, $('.given-name', context).val());
                sessionStorage.setItem(`${userId}_secondName`, $('.family-name', context).val());
            });

            // Clear sessionStorage when the form is submitted
            $('#userForm', context).on('submit', function() {
                // Uncomment if you want to clear on submit
                // sessionStorage.removeItem(`${userId}_firstName`);
                // sessionStorage.removeItem(`${userId}_secondName`);
            });

            // Reload data on tab/window visibility change
            document.addEventListener('visibilitychange', function() {
                if (document.visibilityState === 'visible') {
                    loadInputValues();
                }
            });
        }
    };

})(jQuery, Drupal);


document.querySelector('.field--name-field-mobile').addEventListener('input', function(event) {
    const input = event.target;
    const value = input.value;

    // Remove non-digit characters
    const cleanedValue = value.replace(/\D/g, '');

    // Update the input value to only contain numbers
    input.value = cleanedValue;

    // Check the length and display an error message if needed
    const errorElement = document.getElementById('error');
    if (cleanedValue.length < 10) {
        errorElement.textContent = 'Mobile number must be at least 10 digits.';
    } else {
        errorElement.textContent = '';
    }
});
