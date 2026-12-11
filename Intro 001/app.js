import { add, subtract, divide, multiply as times } from '../math.js'; //named export
import * as math from '../math.js'; //import everything and rename as math
import greeting from './greetings.js';

const username = "Ann";

console.log("Hello world from node.js!");
console.log("Hello, from watch mode");
console.log("Hello, I am not on autosave");
console.log("1, start");
console.log("2, start");
setTimeout(() => console.log("3,done working!!"), 5000);
console.log('2 ,still working');
console.log(add(30, 40));
console.log(subtract(30, 10));
console.log(times(2, 3));
console.log(divide(10, 2));
console.log(add(2, 2));
console.log(math.add(2, 2));
console.log(math.divide(10, 2));
console.log(greeting(username));
