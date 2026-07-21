document.getElementById("calculate-change").addEventListener("click", calculateChange);

function calculateChange() {

    const amountDue = parseFloat(document.getElementById("amount-due").value);
    const amountReceived = parseFloat(document.getElementById("amount-received").value);

    let change = Math.round((amountReceived - amountDue) * 100);

    let dollars = Math.floor(change / 100);
    change %= 100;

    let quarters = Math.floor(change / 25);
    change %= 25;

    let dimes = Math.floor(change / 10);
    change %= 10;

    let nickels = Math.floor(change / 5);
    change %= 5;

    let pennies = change;

    document.getElementById("dollars-output").textContent = "Dollars " + dollars;
    document.getElementById("quarters-output").textContent = 'Quaters ' + quarters;
    document.getElementById("dimes-output").textContent = 'Dimes '+ dimes;
    document.getElementById("nickels-output").textContent = "Nickels " + nickels;
    document.getElementById("pennies-output").textContent = "Pennies " + pennies;
}