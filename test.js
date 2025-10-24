const {sum} = require('./app.js')


test('adds 14 + 9 to equal 23', ()=>{
    const total = sum(14,9);
    expect(total).toBe(23);
} );

test("One euro should be 1.07 dollars", () => {
    const { fromEuroToDollar } = require('./app.js');
    const dollars = fromEuroToDollar(3.5);
    const expected = 3.5 * 1.07; 
    
    expect(fromEuroToDollar(3.5)).toBe(3.75); // 1 euro is 1.07 dollars, then 3.5 euros should be = (3.5 * 1.07)
});


test("107 dolars should be 15650 japan yen", () => {
    const { fromDollarToYen } = require('./app.js')
    expect(fromDollarToYen(107)).toBe(15650)
});


test("15650 yen should be 87 japan pound", () => {
    const { fromYenToPound } = require('./app.js')
    expect(fromYenToPound(15650)).toBe(87);
})
