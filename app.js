// const products = [
//   {
//     id: 1,
//     name: "iPhone 15 Pro",
//     category: "Smartphones",
//     price: 999,
//     stock: 15,
//   },
//   {
//     id: 2,
//     name: "Samsung Galaxy S24 Ultra",
//     category: "Smartphones",
//     price: 1199,
//     stock: 10,
//   },
//   { id: 3, name: "MacBook Air M3", category: "Laptops", price: 1099, stock: 8 },
//   { id: 4, name: "Dell XPS 15", category: "Laptops", price: 1499, stock: 5 },
//   {
//     id: 5,
//     name: "Sony WH-1000XM5",
//     category: "Headphones",
//     price: 399,
//     stock: 25,
//   },
//   {
//     id: 6,
//     name: "AirPods Pro 2",
//     category: "Headphones",
//     price: 249,
//     stock: 30,
//   },
//   { id: 7, name: "iPad Air", category: "Tablets", price: 599, stock: 12 },
//   {
//     id: 8,
//     name: "Apple Watch Series 9",
//     category: "Wearables",
//     price: 399,
//     stock: 18,
//   },
// ];
// // ===============================================================================
// let res = products.filter((hphones) => {
//   return hphones.category == "Headphones";
// });
// console.log(res);

// // =================================================================================

// let res2 = products.map((disc) => {
//   return { ...disc, discount: Math.trunc(disc.price * 0.9) };
// });

// console.log(res2);

// // =================================================================================

// let juft = products.filter((juftId) => {
//   if (juftId.id % 2 == 0) {
//     return juftId;
//   }
// });

// // =================================================================================

// let newArr = juft.map((cut)=>{
//   return{...cut,price: 0}
// })
// console.log(newArr);

// //================================================================================

//                                          Homework

//  1.  Bahosi 5, 4, 3 bo’lgan o’quvchilarni ismlaridan iborat massiv
// qaytaruvchi getNamesByGrade(students, grade) funksiya tuzing.
// (map, filter)

// 5 baho - (85 - 100)
// 4 baho - (70 - 85)
// 3 baho – (60 - 70)

// const students = [
//   { name: "Quincy", percent: 96 },
//   { name: "Jason", percent: 84 },
//   { name: "Alexis", percent: 100 },
//   { name: "Sam", percent: 65 },
//   { name: "Katie", percent: 90 },
//   { name: "Anna", percent: 75 },
// ];

// function getNamesByGrade(students, grade) {
//   return students.map((student) => {
//       if (student.percent >= 85) {
//         student.grade = 5;
//       } else if (student.percent >= 70) {
//         student.grade = 4;
//       } else if (student.percent >= 60) {
//         student.grade = 3;
//       }
//       return student;
//     }).filter((student) => student.grade === grade).map((student) => student.name);
// }
// console.log(getNamesByGrade(students, 5));

// ==============================================================================================

// 3.  Massiv elementlari kvadratlaridan hosil bo’lgan massiv hosil
// qiling. (map)

// let son = [1, 2, 3, 4, 5, 6];
// let newArr=son.map((num)=>{
// return num*num
// })
// console.log(newArr);
// ==============================================================================================