
let balance = Number(localStorage.getItem("balance")) || 1000;

function addMoney() {
    let amount = Number(
        document.getElementById("amount").value
    );

    if (amount > 0) {
        balance = balance + amount;
        localStorage.setItem("balance", balance);
        document.getElementById("balance").innerHTML = balance;
        document.getElementById("message").innerHTML =
            "Money added successfully!";
    }
}

function spendMoney() {

    let amount = Number(
        document.getElementById("amount").value
    );

    if (amount > 0 && amount <= balance) {
        balance = balance - amount;
        localStorage.setItem("balance", balance);
        document.getElementById("balance").innerHTML = balance;
        document.getElementById("message").innerHTML =
            "Expense recorded successfully!";

    } else {

        document.getElementById("message").innerHTML =
            "Invalid amount or insufficient balance.";

    }
}
document.getElementById("balance").innerHTML = balance;
