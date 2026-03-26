function myFunction() {
    // Get input values
    let name = document.getElementById("fname").value;
    let id = document.getElementById("id").value;

    let serviceSelect = document.getElementById("services");
    let serviceText = serviceSelect.options[serviceSelect.selectedIndex].text; //serviceSelect for the options and selectedIndex for the number of that selected service
    let serviceValue = parseFloat(serviceSelect.value); //gets the value of the selected option

    let sessions = parseInt(document.getElementById("sessions").value); //assigns sessions with the sessions ID value and returns an integer

    let custType = document.getElementById("custType").value; 

    // Calculate subtotal
    let subtotal = calculateSubtotal(serviceValue, sessions);

    // Calculate discount
    let discount = 0;
    if (custType === "discount") {
        discount = subtotal * 0.20;
    }

    // Calculate total
    let total = subtotal - discount;

    // Display result
    document.getElementById("result").innerHTML =
        "APPOINTMENT SUMMARY"+ "<br>" +
        "Name: " + name + "<br>" +
        "ID Number: " + id + "<br>" +
        "Service: " + serviceText + "<br>" +
        "Sessions: " + sessions + "<br>" +
        "Subtotal: PHP " + subtotal.toFixed(2) + "<br>" + //Displays the subtotal into two decimal places
        "Discount: PHP " + discount.toFixed(2) + "<br>" + //Displays the discount into two decimal places
        "Total: PHP " + total.toFixed(2) + "<br>" + //displays the total into two decimal places
        "Thank you for booking with us!";


    // Prevent form from submitting/reloading
    return false;
}

// Function using switch
function calculateSubtotal(service, sessions) {
    let price;

    switch (service) {
        case 850:
            price = 850;
            break;
        case 900:
            price = 900;
            break;
        case 800:
            price = 800;
            break;
        default:
            return "Service not found";
    }
//subtotal
    return price * sessions;
}