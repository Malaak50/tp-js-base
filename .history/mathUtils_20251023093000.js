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