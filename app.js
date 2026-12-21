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
// 5.Satrdagi so'zlarning bosh harflarini oling. (split, map, join)

// function boshHarflar(str) {
//   return str.split(" ").map((soz) => soz[0]).join("");
// }
// console.log(boshHarflar("George Raymond Richard Martin"));
// ======================================================================================
// 6.Massivdagi eng yosh va eng qarilarni topib, ularning
// yoshlari farqini toping. (sort)

// function yoshFarqi(odamlar) {
//   let saralangan = [...odamlar].sort((a, b) => a.age - b.age);
//   return saralangan[saralangan.length - 1].age - saralangan[0].age;
// }
// console.log( yoshFarqi([
//     { name: "John", age: 13 },
//     { name: "Mark", age: 56 },
//     { name: "Rachel", age: 45 },
//     { name: "Nate", age: 67 },
//     { name: "Jeniffer", age: 65 },
//   ])
// );
// ======================================================================================
// 7.N ta elementdan iborat massiv berilgan. Massiv elementlari
// orasidan juftlari va toqlarini o'z ichiga oladigan massivlar
// hosil qilinsin. (filter)

// function juftToq(arr) {
//   let juft = arr.filter((son) => son % 2 === 0);
//   let toq = arr.filter((son) => son % 2 !== 0);
//   return { juft, toq };
// }
// console.log(juftToq([1, 2, 3, 4, 5, 6, 7, 8]));
// ======================================================================================

// let products = [
//   { id: 6, name: "Smarthpone", price: 12000, rating: 4.5, discount: 20 },
//   { id: 2, name: "Acer", price: 10000, rating: 4.3, discount: 10 },
//   { id: 1, name: "Mac book", price: 17000, rating: 4.7, discount: 40 },
//   { id: 4, name: "HP", price: 21000, rating: 4.1, discount: 30 },
//   { id: 5, name: "Dell", price: 35000, rating: 4.9, discount: 30 },
// ];

// 9.Products massivini id, name, price, rating va discount
// bo'yicha sortlash. (sort)

// function saralash(arr, kalit) {
//   return [...arr].sort((a, b) => {
//     if (kalit === "name") {
//       return a.name.localeCompare(b.name);
//     }
//     return a[kalit] - b[kalit];
//   });
// }
// console.log(saralash(products, "id"));
// console.log(saralash(products, "name"));
// console.log(saralash(products, "price"));
// console.log(saralash(products, "rating"));
// console.log(saralash(products, "discount"));
// ======================================================================================
// 10.Rating bo'yicha eng kuchli product topilsin. (sort)

// function engKuchli(arr) {
//   return [...arr].sort((a, b) => b.rating - a.rating)[0];
// }
// console.log(engKuchli(products));
// ======================================================================================
// 11.Narxi eng past bo'lgan product topilsin. (sort)

// function engArzon(arr) {
//   return [...arr].sort((a, b) => a.price - b.price)[0];
// }
// console.log(engArzon(products));
// ======================================================================================
// 13.Faqatgina products nomlaridan iborat bo'lgan massiv
// qaytaring. (map)

// function nomlar(arr) {
//   return arr.map((product) => product.name);
// }
// console.log(nomlar(products));
// ======================================================================================
// 14.Id si 5 bo'lgan elementning nomini qaytaruvchi dastur
// yozing. (find)

// function nomTopish(arr, id) {
//   return arr.find((product) => product.id === id).name;
// }
// console.log(nomTopish(products, 5));
// ======================================================================================
// 15.Id si 4 bo'lgan productni o'chiruvchi dastur yozing. (filter)

// function ochirish(arr, id) {
//   return arr.filter((product) => product.id !== id);
// }
// console.log(ochirish(products, 4));
// ======================================================================================
// 16.Berilgan satr faqatgina harflardan iborat ekanligini
// tekshiring. (split, every)

// function faqatHarf(str) {
//   return str.split("").every((belgi) => /[a-z]/i.test(belgi));
// }
// console.log(faqatHarf("Abdulaziz"));
// console.log(faqatHarf("Abdulaziz123"));
// ======================================================================================
// 17.Massiv truthy va falsy elementlardan tuzilgan. Ularni alohida
// massivlarga ajratib, object qilib qaytaruvchi getTruthyFalsy
// funksiya tuzing. (filter)

// function getTruthyFalsy(arr) {
//   return {
//     truthy: arr.filter((el) => el),
//     falsy: arr.filter((el) => !el),
//   };
// }
// console.log(getTruthyFalsy([false, 1, 10, "", null, "abdulaziz", 1.13, 0]));
// ======================================================================================
// 18.Satr berilgan. Satrdagi so'zlar uzunligidan iborat bo'lgan
// massiv qaytaring. (split, map)

// function uzunliklar(str) {
//   return str.split(" ").map((soz) => soz.length);
// }
// console.log(uzunliklar("Men Abdulaziz Programmerman"));
// ======================================================================================
// 19.Satrda bo'sh joy bor yoki yo'qligini tekshiring. (split, some)

// function boshJoyBormi(str) {
//   return str.split("").some((belgi) => belgi === " ");
// }
// console.log(boshJoyBormi("Men Abdulaziz Programmerman"));
// ======================================================================================
// 20.Objectning kalit va qiymatlarining string ko'rinishidagi
// yig'indisidan iborat massiv qaytaring. (Object.entries, map, join)

// function birlashtirish(obj) {
//   return Object.entries(obj).map((juftlik) => juftlik.join(""));
// }
// console.log(birlashtirish({ a: 2, b: 5, c: 7 }));
// ======================================================================================
// 21.Sonning raqamlari yig'indisini hisoblab beradigan digitSum()
// funksiya yozing. (rekursiv funksiya)

// function digitSum(son) {
//   son = Math.abs(son);
//   if (son < 10) {
//     return son;
//   }
//   return (son % 10) + digitSum(Math.floor(son / 10));
// }
// console.log(digitSum(12345));
// ======================================================================================
// DIQQAT: 23-24 masalalarni ishlatish uchun shu massivni ham
// komentariyadan chiqaring.

// let pupils = [
//   { name: "Elbek", protcent: 95 },
//   { name: "Zafar", protcent: 78 },
//   { name: "Aziz", protcent: 83 },
//   { name: "Jasur", protcent: 88 },
//   { name: "Bobur", protcent: 66 },
//   { name: "Kamron", protcent: 75 },
// ];
// ======================================================================================
// 23.grade propertyga protcent 90-100 oralig'ida bo'lsa 5,
// 80-90 oralig'ida bo'lsa 4, 70-80 oralig'ida bo'lsa 3, qolgan
// holatlarda 2 bahoni o'zlashtiring. (map)

// function baholash(arr) {
//   return arr.map((pupil) => {
//     let grade = 2;
//     if (pupil.protcent >= 90) {
//       grade = 5;
//     } else if (pupil.protcent >= 80) {
//       grade = 4;
//     } else if (pupil.protcent >= 70) {
//       grade = 3;
//     }
//     return { ...pupil, grade };
//   });
// }
// console.log(baholash(pupils));
// ======================================================================================
// 24.isPassed propertyga protcent 70 dan o'tsa true, aks holda
// false qiymat o'zlashtirilsin. (map)

// function imtihon(arr) {
//   return arr.map((pupil) => {
//     return { ...pupil, isPassed: pupil.protcent >= 70 };
//   });
// }
// console.log(imtihon(pupils));