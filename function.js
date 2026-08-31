function total(price,quantity){
    const grandTotal = price * quantity;
    return grandTotal;
}

const spend = total(10, 12)
const save = 200 - spend
// console.log(spend, save);

// arrow function
const productCost = (price, quantity)=>{
    const sum = price * quantity
    return sum;
}
const totalBuy = productCost(10,14)
console.log(totalBuy);