const dealerName = "John Motors";
const location = "Kampala";
const product = "Toyota Corolla";

const message = "Dealer: " + dealerName + 
                " | Location: " + location + 
                " | Product: " + product;

console.log(message);

const dealerName = "John Motors";
const location = "Kampala";
const product = "Toyota Corolla";

const message = `Dealer: ${dealerName} | Location: ${location} `;
console.log(message);

let a = "Refactory";
let b = 25;
let c = false;
let d;
let e = null;
let f = { course: "Software Engineering" };
let g = ["HTML", "CSS", "JavaScript"];
let h = function () {};
console.log (function);

const trimmed = text.trim();                
const upper = trimmed.toUpperCase();        
const lower = trimmed.toLowerCase();        
const words = trimmed.split(" ");           
const hasHello = trimmed.includes("hello"); 
const replaced = trimmed.replace("world", "JavaScript"); 
console.log(message);

const dealerName = rawDealerName.trim().toUpperCase();


const productCodes = rawProductCodes
  .trim()
  .toUpperCase()
  .split(",")
  .map(code => code.trim());

const [date, quantity] = rawProcurementRecord
  .trim()
  .split("|")
  .map(item => item.trim());const isValidDealer = dealerName.length > 0;
const isValidCodes = productCodes.length > 0;
const isValidQuantity = quantity.endsWith("pcs");


const message = `
DEALER REPORT
----------------------
Dealer: ${dealerName}
Product Codes: ${productCodes.join(", ")}
Date of Procurement: ${date}
Quantity Supplied: ${quantity}

Validation:
- Dealer Valid: ${isValidDealer}
- Codes Valid: ${isValidCodes}
- Quantity Valid: ${isValidQuantity}
`;
console.log(message);