// Coding Challenge 02a Product Pricing assistant


// Code goes here
// Inputs for my Product
const productName = "Private Concorde Jet";
let costPerUnit = 67.67;
let basePrice = 670.99;
const discountRate = 0.20;
const salesTaxRate = 0.067;
let fixedMonthlyCosts = 41000;

// Pricing & Profit Metrics
const discountPrice = basePrice*(1-discountRate);
const finalPriceWithTax = discountPrice*(1+salesTaxRate);
const profitPerUnit = finalPriceWithTax-costPerUnit;
const breakEvenUnits = Math.ceil(fixedMonthlyCosts/profitPerUnit);
const isProfitablePerUnit = profitPerUnit>0;

console.log(`PRIVATE CONCORDE JETS LLC
     Product Pricing`);
console.log(`Product Name: ${productName}`);
console.log(`Discounted Price: $${discountPrice}`);
console.log(`Final price after Tax: $${finalPriceWithTax}`);
console.log(`Profit per Unit: $${profitPerUnit}`);
console.log(`Break Even Units: ${breakEvenUnits}`);
console.log(`Is the product Profitable per Unit: ${isProfitablePerUnit}`)