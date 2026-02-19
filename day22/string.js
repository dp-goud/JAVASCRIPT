// /// strings in js
// /----any sequence of character which is enclosed with [' ', " ",` `] is called string
// ----it is aprimitive data-type

// =========literal way
let st ='hello'
console.log(st);
console.log(typeof st);

// ====new keyword
let a = new String('hello')
console.log(a);
console.log(typeof a);


// ===========methods of strings
let b = 'namasthe'
console.log(b);
console.log(b.length);
console.log(b.indexOf('h'));
console.log(b.toUpperCase());
console.log(b.toLocaleLowerCase());
console.log(b.charAt(3));
console.log(b.charCodeAt('h'));

// ============split string into array
let c = 'javascript'
console.log(c.split(''));
console.log(c.split());


// ==== slice(startindex , endindex)
let d = 'javascript'
console.log(d);
console.log(d.slice(0,4));
console.log(d.slice(-5,-2));
console.log(d.substring(0,3));
console.log(d.substring(-4,-2));
console.log(d.substring(-4,2));
console.log(d.substring(4,2));

// ===========concat

let str1 = 'java'
let str2 = 'script'

console.log(str1.concat (str2));
console.log(str1.concat(str2).repeat(5));

// let str = 'hello'
//  console.log(str.includes('h'));
//  console.log(str.includes('i'));
//  console.log(str.startsWith('h'));
//  console.log(str.endsWith('o'));

 let ex = ' hello '
 console.log(ex);
 console.log(ex.trim());

//  console.log(ex.replace('web-tec'));

let ex1 = 'java script'
console.log(ex1);
console.log(ex1.replace('java','ecma'));
let str = 'hello'
 console.log(str.includes('h'));
 console.log(str.includes('i'));
 console.log(str.startsWith('h'));
 console.log(str.endsWith('o'));
 console.log('hello world');



