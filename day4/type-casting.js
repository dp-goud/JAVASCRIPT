//implicit type-casting

console.log(5+5);
console.log(5+'5');
//js-engine converts number into string data-type

console.log(5-'5');
//js-engine converts string into number data-type

console.log(5+'a');
//js-engine converts string into number data-type

console.log(5-'a');//NaN
console.log(typeof NaN);//number

console.log(NaN ? true: false);
console.log(100  ? true: false);
console.log(undefined ? true: false);
console.log(null ? true: false);
console.log(0 ? true: false);
console.log(false ? true: false);

//explicit type-casting

console.log(Number('5') +5);
console.log(typeof Number);

console.log(String('5') + 5);
console.log(Boolean(0));
console.log(Boolean(-10));
console.log(Boolean(undefined));
console.log(Boolean(null));

console.log(Boolean(NaN));

console.log(5 == '5');
console.log(5 === '5');
console.log(5 === 5);