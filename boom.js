// // /*
// // // forEach  loop
// // const fruits = ['mango','apple','banana','orange','pine apple'];
// // fruits.forEach(function(fruit){
// //   console.log(fruit);
// // })

// // // example 2
// // console.log();
// // const richestCountries = ['Singapore','Luxembourg','Macao-SAR','Ireland','Qatar','Norway','Switzerland','Brunei-Darussalam','Guyana','United-States'];

// // richestCountries.forEach(function(country){
// //   console.log(country);
// // })
// // */
// // const numbers = [1,2,3,4,5,6];
// // numbers.forEach(printDouble);

// // function printDouble(element){
// //   console.log(element*2);
// // }
// // console.log();
// // const countries = ['america','china','russia','canada','sweden','Itally','london'
// // ]
// // countries.forEach((country)=>{
// //   console.log(country.toUpperCase());
// // })

// // countries.forEach((country,index,countries)=>{
// //   console.log(country,countries[index+1]);
// // })

// // console.log();

// // const fruits = ["apple", "banana", "cherry"];
// // fruits.forEach((fruit, index) => {
// //     console.log(`Index ${index}: ${fruit}`);
// // });


// const users = [
//   { name: "A", age: 18 },
//   { name: "B", age: 25 },
//   { name: "C", age: 30 }
// ];

// //forEach()
// const names = users.forEach(user => console.log(user.name));//result A B C vertically
//  console.log(names);// doesn't return any value just for testing purpose

//  // map()
//  const names2 = users.map(user =>user.name);
//  console.log(names2);

//  // filter()
// const adults = users.filter(user => user.age >= 21);
// console.log(adults);


// //reduce()
// console.log('reduce()');
// const digits = [1,2,,3,4,5];
//  digits.reduce((sum,num)=> sum + num , 0);
  

//  const numbers = [1, 2, 3];

// numbers.forEach(n => {
//   console.log(n * 2);
// });






// const students = [
//   { name: "A", age: 17 },
//   { name: "B", age: 22 },
//   { name: "C", age: 30 }
// ];

// const namesOfAdults = students
//   .filter(u => u.age >= 18)
//   .map(u => u.name);

//   console.log(namesOfAdults);

const b = [2,34,23,32,56];
console.log(Array.isArray(b));