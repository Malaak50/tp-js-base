//Étape 1 : Créer un module 
// mathUtils.js 
export const PI = 3.14; 
 
export function carre(x) { 
  return x * x; 
} 
 
// Export par défaut 
export default function message() { 
  console.log(" Module mathUtils chargé !"); 
} 
//Exercice 5 – Manipulation de base 
const fruits = ["pomme", "banane", "orange"]; 
fruits.push("kiwi"); 
fruits.pop(); 
console.log(fruits); //[ 'pomme', 'banane', 'orange' ]
//--Exercice 6 – map, filter, reduce 
const nums = [1, 2, 3, 4, 5]; 
 
// Multiplie chaque nombre par 2  
console.log(nums.map(n => n * 2)); //[ 2, 4, 6, 8, 10 ]
 
// Garde seulement les nombres pairs 
console.log(nums.filter(n => n % 2 === 0)); //[ 2, 4 ]
 
// Calcule la somme totale 
console.log(nums.reduce((sum, n) => sum + n, 0)); //15
//--Exercice 7 – find, some, every 

console.log(nums.find(n => n > 3)); //4
console.log(nums.some(n => n < 0)); //false
console.log(nums.every(n => n > 0)); //true
//Objets et déstructuration 
//Exercice 8 
const user = { id: 1, name: "Ali", city: "Rabat" }; 
 
// Déstructuration 
let { name, city } = user; 
console.log(`${name} habite à ${city}`);//Ali habite à Rabat 
 
// Renommage 
const { name: fullName, ...rest } = user; 
console.log(fullName); //Ali
console.log(rest); //{ id: 1, city: 'Rabat' }
//Asynchronisme et Promesses 
//Exercice 9 – Promise simple 
const p = new Promise((resolve) => { 
  setTimeout(() => resolve("Opération terminée !"), 2000); 
}); 
 
p.then(result => console.log(result)); 
//Exercice 10 – async/await 
async function getUsers() { 
  try { 
    const res = await 
fetch("https://jsonplaceholder.typicode.com/users"); 
    const data = await res.json(); 
    console.log(data); 
  } catch (e) { 
    console.error("Erreur :", e.message); 
  } 
} 
 
getUsers(); 
 
//Fonctions avancées et opérateurs modernes 
//Exercice 11 – Template literals 
name = "Nadia"; 
const hour = new Date().getHours(); 
console.log(`Bonjour ${name}, il est ${hour}h`); //Bonjour Nadia, il est 9h
//Exercice 12 – Spread / Rest 
const arr1 = [1, 2]; 
const arr2 = [...arr1, 3, 4]; 
console.log(arr2); //[ 1, 2, 3, 4 ] 
function sum(...numbers) { 
return numbers.reduce((a, b) => a + b, 0); 
} 
console.log(sum(1, 2, 3, 4)); //10
//Exercice 13 – Optional chaining et Nullish coalescing 
const settings = { theme: null }; 
console.log(settings.theme ?? "light"); // light 
const user2 = { profile: { email: "x@y.com" } }; 
console.log(user2.profile?.email); // x@y.com 
console.log(user2.address?.city);  // undefined
//  Erreur : fetch failed
// Opération terminée !