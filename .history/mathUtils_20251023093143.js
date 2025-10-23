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
console.log(fruits); 
//--Exercice 6 – map, filter, reduce 
const nums = [1, 2, 3, 4, 5]; 
 
// Multiplie chaque nombre par 2 
Pr. BE.ELBAGHAZAOUI TP. ES6 / JS Moderne 
 
 
3 / 4 
 
console.log(nums.map(n => n * 2)); 
 
// Garde seulement les nombres pairs 
console.log(nums.filter(n => n % 2 === 0)); 
 
// Calcule la somme totale 
console.log(nums.reduce((sum, n) => sum + n, 0)); 