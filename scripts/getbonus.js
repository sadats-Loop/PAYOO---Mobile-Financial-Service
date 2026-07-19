//get bonus
//coupon code enter
document.getElementById("bonus-Btn").addEventListener("click", function() {
console.log("bonus button clicked");
const bonusinput = document.getElementById("coupon-input").value;
const couponNumber = bonusinput;
console.log(couponNumber);

//verify the coupon code
if(couponNumber === "sadat is a good boy") {
     alert("Congratulations");

     //add 500 taka into the main account
      const currentBalance= getBalance();
    const newBalance = currentBalance + 500;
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
                    <img src="./images/opt-4.png" alt="Transaction" class="w-5 h-5">
                </div>

                <div>
                    <h4 class="font-bold text-[20px] leading-none">
                        Bonus Added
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
    return;


    
} else {
    alert("Invalid Coupon");
    return;
}








});
