console.log("hello World")
const sum = (a, b) => {
    return a+b
}

const fromDollarToYen = (dollarAmount) => {
    return Math.round(dollarAmount / 1.07 * 156.5 *100) /100;
}


const fromEuroToDollar = (euroAmount) => {
    return Math.round(euroAmount * 1.07 *100) /100;
}


const fromYenToPound = (yenAmount) => {
    return Math.round(yenAmount / 156.5 * 0.87*100)/100
}



module.exports = { sum , fromDollarToYen, fromEuroToDollar, fromYenToPound};