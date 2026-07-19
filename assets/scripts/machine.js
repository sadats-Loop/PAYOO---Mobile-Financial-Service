// Machine -> Input
function getValueFromInput(id) {
    const input = document.getElementById(id);

    if (!input) {
        console.error("No element found with id:", id);
        return "";
    }

    return input.value;
}

// Machine -> Balance
function getBalance() {
    const balanceElement = document.getElementById("balance");
    const balance = Number(balanceElement.innerText);

    console.log("Current Balance:", balance);

    return balance;
}

// Machine -> Set Balance
function setBalance(value) {
    const balanceElement = document.getElementById("balance");
    balanceElement.innerText = value;
}



// show-hide 
// Show only one section
function showOnly(id) {

    const addMoney = document.getElementById("add-money");
    const cashOut = document.getElementById("cashout");
    const transferMoney = document.getElementById("transfer-money");
    const getBonus = document.getElementById("get-bonus");
    const payBill = document.getElementById("pay-bill");
    const transactions = document.getElementById("transactions");

    // Hide all sections
    addMoney.classList.add("hidden");
    cashOut.classList.add("hidden");
    transferMoney.classList.add("hidden");
    getBonus.classList.add("hidden");
    payBill.classList.add("hidden");
    transactions.classList.add("hidden");

    // Show the selected section
    const selected = document.getElementById(id);
    selected.classList.remove("hidden");
}