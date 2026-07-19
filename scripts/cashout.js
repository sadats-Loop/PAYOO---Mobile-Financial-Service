document.getElementById("cashout-Btn").addEventListener("click", function () {

    // Cashout number
    const cashoutNumber = getValueFromInput("cashout-number");

    if (cashoutNumber.length !== 11) {
        alert("Invalid mobile number");
        return;
    }

    // Cashout amount
    const cashoutAmount = getValueFromInput("cashout-amount")
    console.log(cashoutAmount);
    const currentBalance= getBalance();
    const newBalance = currentBalance - Number(cashoutAmount);

    
    if (newBalance < 0) {
        alert("Invalid amount");
        return;
    }

    // PIN validation
   
    const pin = document.getElementById("cashout-pin").value;

    if (pin === "1234") {
        alert("Cashout successful");
       setBalance(newBalance);
     
      // current time
        const now = new Date();

const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
});

        // 1. History Container k dhore niye asbo
        const history= document.getElementById("history-Container");
        
        // 2. new div create korbo
        const newHistory=document.createElement("div");

        // 3. new div er moddhe inner html create korbo
        newHistory.innerHTML=`<div class="card bg-base-100 border border-gray-200 rounded-2xl shadow-sm">
    <div class="card-body py-3 px-4">
        <div class="flex items-center justify-between">

            <!-- Left Side -->
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-base-200 flex items-center justify-center">
                    <img src="./images/opt-2.png" alt="Transaction" class="w-5 h-5">
                </div>

                <div>
                    <h4 class="font-bold text-[20px] leading-none">
                        Cash Out
                    </h4>
                    <p class="text-sm text-gray-500">
                Today ${time}
            </p>
                </div>
            </div>

           <!-- Right Side Menu -->
    <button class="text-gray-500 hover:text-gray-700 transition">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="5" r="1.8"/>
            <circle cx="12" cy="12" r="1.8"/>
            <circle cx="12" cy="19" r="1.8"/>
        </svg>
    </button>

        </div>
    </div>
</div>
`

        // 4. history container a new div ta append korbpo

        history.prepend(newHistory);

    } else {
        alert("Invalid PIN");
    }
});
























































// document.getElementById("cashout-Btn").addEventListener("click", function () {

//     const cashoutNumber = document.getElementById("cashout-number").value;
//     console.log(cashoutNumber);
//     if(cashoutNumber.length !=11)
//     {
//         alert("Invalid credentials")
//         return;
//     }

//     const cashoutAmount = document.getElementById("cashout-amount").value;
//     console.log(cashoutAmount);

//     const balanceElement = document.getElementById("balance");
//     const balance = Number(balanceElement.innerText);
//     console.log(balance);

//     const newBalance = balance - Number(cashoutAmount);

//     if (newBalance < 0) {
//         alert("Invalid amount");
//         return;
//     }

//     const pin = document.getElementById("cashout-pin").value;

//     if (pin === "1234") {
//         alert("Cashout successful");
//         balanceElement.innerText = newBalance;
//     } else {
//         alert("Invalid PIN");
//     }

// });
