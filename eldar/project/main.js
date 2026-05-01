document.addEventListener("DOMContentLoaded", function() {
    let modal = document.getElementById("modal");
    let closeBtn = document.querySelector(".close");

    modal.style.display = "block";

    closeBtn.onclick = function() {
        modal.style.display = "none";
    };

    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    };
});




function updateLoan() {
    let amount = document.getElementById('amount').value;
    let months = document.getElementById('months').value;
    let rate = 26.99 / 100 / 12; 
    
    let monthlyPayment = (amount * rate) / (1 - Math.pow(1 + rate, -months));
    let totalAmount = monthlyPayment * months; 

    document.getElementById('amountValue').innerText = amount;
    document.getElementById('monthsValue').innerText = months;
    document.getElementById('monthlyPayment').innerText = monthlyPayment.toFixed(2) + " KGS";
    document.getElementById('totalAmount').innerText = totalAmount.toFixed(2) + " KGS";
}

updateLoan();