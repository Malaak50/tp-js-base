// --- Exercice 1 ---
var x = 5;
let y = 10;
const z = 15;//constante
console.log(x, y, z);

// --- Exercice 2 ---
function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }
  console.log(a);
 // console.log(b); //let b est accessible uniquement dans le bloc if 
}
testScope();
// --- Exercice 3
function sayHello(name) { 
return `Bonjour ${name}`; 
} 
const sayHelloArrow = (name) => `Bonjour ${name}`; 
// --- Exercice 4

const person = { 
  name: "Sara", 
  sayHello: function () { 
    console.log("Bonjour " + this.name); 
  }, 
  sayHelloArrow: () => { 
    console.log("Bonjour " + this.name); 
  }, 
}; 
 
person.sayHello(); 
person.sayHelloArrow();//affiche undefined  en utulise pas this 
//--Import / Export de modules (ES6) 
//Étape 2 : L’utiliser dans ton script principal 
Dans ton index.js : 
      // index.js 
import message, { PI, carre } from "./mathUtils.js"; 
 
message(); //  Module mathUtils chargé ! 
console.log("PI =", PI); 
console.log("Carré de 5 =", carre(5));