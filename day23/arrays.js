// ==ARRAYS==
// arrays are used to store the data of different datatypes
// in javascript arrays are heterogeneous

// two ways 
// 1) literal way
let arr = [10,'hello',null,10n,true]
console.log(arr);

//  2) by using new keyword
let arr1 =[10,20,30]
console.log(arr1);

// ARRAY METHODS ====

let arr2 = [10,20,30,40]
console.log(arr2);
console.log(arr2.length);
console.log(arr2.indexOf());
console.log(arr2.indexOf(20));

// UNSHIFT ==  (add new item at the starting of index)
console.log(arr2.unshift(5,'hello'));
console.log(arr2);

// SHIFT == (remove items from the starting of an array)
console.log(arr2.shift());
console.log(arr2);

// PUSH === (to add items at the end of an array)
console.log(arr2.push(50,60));
console.log(arr2);

// pop === (to remove items from the end of an array)
console.log(arr2.pop());
console.log(arr2);

//  SLICE == (used to create new array)
console.log(arr2.slice(0,3));
console.log(arr2);


//  SPLICE == (to modify an array / to update an array)
console.log(arr2.splice(0,2,5));
console.log(arr2);


// REVERSE == (to reverse the array)
console.log(arr2.reverse());

// JOIN === (to add the array values)
console.log(arr2.join('+'))
let s='hello'
console.log( s.split(' |'));
console.log(s.split("").reverse().join());