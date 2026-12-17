
let foods = [
    {id: 1, name: "Pizza", price: 250, available: true},
    {id: 2, name: "Burger", price: 120, available: true},
    {id: 3, name: "Sandwich", price: 100, available: true},
    {id: 4, name: "Pasta", price: 180, available: true},
    {id: 5, name: "Cold Drink", price: 60, available: false}
];

let number = 100;
let name = "Restaurant";
let status = true;
let value = null;
let address;
let restaurant = {name: "Food Corner"};
let menu = ["Pizza", "Burger"];

let itemId = Number(prompt("Enter Food Item ID (1-5):"));
let quantity = Number(prompt("Enter quantity:"));
let customerName = prompt("Enter your name:");

let member = confirm("Are you a registered member?");

let food = foods.find(f => f.id === itemId);

let availableFoods = foods.filter(f => f.available);
let foodNames = availableFoods.map(f => f.name);

console.log("Available Food Names:", foodNames);

let cheapFoods = foods.filter(f => f.price < 200);
console.log("Food below ₹200:", cheapFoods);

availableFoods.forEach(f => {
    console.log("Food:", f.name, "Price:", f.price);
});

let totalMenuValue = foods.reduce((total, f) => total + f.price, 0);
console.log("Total Menu Value:", totalMenuValue);

if (food && food.available && quantity > 0) {

    let totalAmount = food.price * quantity;
    totalAmount += 0;

    let eligible = totalAmount >= 500;
    let discountRate = member && eligible ? 15 :
                       eligible ? 5 : 0;

    let discount = totalAmount * discountRate / 100;
    let finalAmount = totalAmount - discount;

    alert(
        "Customer Name: " + customerName +
        "\nFood Item: " + food.name +
        "\nQuantity: " + quantity +
        "\nTotal Amount: ₹" + totalAmount +
        "\nDiscount: ₹" + discount +
        "\nFinal Payable Amount: ₹" + finalAmount
    );

} else {
    alert("Invalid Food ID, unavailable item or quantity!");
}
