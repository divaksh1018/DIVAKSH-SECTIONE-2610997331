
function generateBill() {

    let customerName = prompt("Enter your name:");
    let purchaseAmount = Number(prompt("Enter purchase amount:"));

    let membership = confirm("Are you a premium member?");

    let discountAmount = 0;
    let finalAmount = purchaseAmount;

    let discountRate = purchaseAmount >= 2000
        ? (membership ? 20 : 10)
        : 0;

    discountAmount = purchaseAmount * discountRate / 100;

    finalAmount -= discountAmount;

    let eligible = purchaseAmount >= 2000;
    let specialOffer = membership && eligible;

    let customer = {
        name: customerName,
        amount: purchaseAmount
    };

    let items = ["Shopping", "Billing"];

    let extra = null;
    let address;

    alert(
        "Customer Name: " + customerName +
        "\nPurchase Amount: ₹" + purchaseAmount +
        "\nPremium Member: " + membership +
        "\nDiscount: ₹" + discountAmount +
        "\nFinal Payable Amount: ₹" + finalAmount
    );
}
