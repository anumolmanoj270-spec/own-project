function analyzeBudget() {

    let budget = Number(document.getElementById("budget").value);
    let food = Number(document.getElementById("food").value);
    let rent = Number(document.getElementById("rent").value);
    let transport = Number(document.getElementById("transport").value);
    let other = Number(document.getElementById("other").value);

    let totalExpenses = food + rent + transport + other;
    let remaining = budget - totalExpenses;

    let output = document.getElementById("output");

    if (totalExpenses <= budget) {
        output.className = "output safe";
        output.innerHTML =
            "Total Expenses : ₹" + totalExpenses + "<br>" +
            "Remaining Amount : ₹" + remaining + "<br>" +
            "Status : Budget is under control ✅";
    } else {
        output.className = "output exceeded";
        output.innerHTML =
            "Total Expenses : ₹" + totalExpenses + "<br>" +
            "Exceeded Amount : ₹" + Math.abs(remaining) + "<br>" +
            "Status : Budget Exceeded ❌";

        alert("⚠️ Budget Exceeded! Please control your expenses.");
    }
}