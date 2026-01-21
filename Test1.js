function validateForm() {
    const form = document.getElementById('addressForm');
    if (form.checkValidity()) {
        // If the form is valid, prevent default submission for a moment
        // and show the success message.
        event.preventDefault(); // Stop the form from submitting normally

        displaySubmissionMessage(); // Call function to show message
        return false; // Prevent actual form submission for this demo
    }
    // If the form is not valid, the browser's built-in validation
    // will show error messages, and prevent submission.
    return true; // Allow default HTML5 validation to take over
}

function copyAddress() {
    const sameAddressCheckbox = document.getElementById('sameAddress');
    if (sameAddressCheckbox.checked) {
        document.getElementById('billingFirstName').value = document.getElementById('firstName').value;
        document.getElementById('billingLastName').value = document.getElementById('lastName').value;
        document.getElementById('billingStreet').value = document.getElementById('street').value;
        document.getElementById('billingCity').value = document.getElementById('city').value;
        document.getElementById('billingState').value = document.getElementById('state').value;
        document.getElementById('billingZip').value = document.getElementById('zip').value;

        // Disable billing fields when copied
        document.getElementById('billingFirstName').disabled = true;
        document.getElementById('billingLastName').disabled = true;
        document.getElementById('billingStreet').disabled = true;
        document.getElementById('billingCity').disabled = true;
        document.getElementById('billingState').disabled = true;
        document.getElementById('billingZip').disabled = true;

    } else {
        // Clear and enable billing fields
        document.getElementById('billingFirstName').value = '';
        document.getElementById('billingLastName').value = '';
        document.getElementById('billingStreet').value = '';
        document.getElementById('billingCity').value = '';
        document.getElementById('billingState').value = '';
        document.getElementById('billingZip').value = '';

        document.getElementById('billingFirstName').disabled = false;
        document.getElementById('billingLastName').disabled = false;
        document.getElementById('billingStreet').disabled = false;
        document.getElementById('billingCity').disabled = false;
        document.getElementById('billingState').disabled = false;
        document.getElementById('billingZip').disabled = false;
    }
}

function displaySubmissionMessage() {
    const container = document.querySelector('.container');
    const form = document.getElementById('addressForm');
    
    // Hide the form
    form.style.display = 'none';

    // Create a message element
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('submission-message');
    messageDiv.innerHTML = `
        <h2>Thank You!</h2>
        <p>Your address has been successfully submitted.</p>
        <p>We appreciate your business!</p>
        <button onclick="resetForm()">Submit Another Address</button>
    `;
    
    // Append the message to the container
    container.appendChild(messageDiv);
}

function resetForm() {
    const form = document.getElementById('addressForm');
    const messageDiv = document.querySelector('.submission-message');

    // Clear form fields
    form.reset();
    
    // Enable disabled billing fields if they were copied
    document.getElementById('billingFirstName').disabled = false;
    document.getElementById('billingLastName').disabled = false;
    document.getElementById('billingStreet').disabled = false;
    document.getElementById('billingCity').disabled = false;
    document.getElementById('billingState').disabled = false;
    document.getElementById('billingZip').disabled = false;
    document.getElementById('sameAddress').checked = false; // Uncheck "same address" checkbox

    // Show the form again
    form.style.display = 'block';

    // Remove the message
    if (messageDiv) {
        messageDiv.remove();
    }
}