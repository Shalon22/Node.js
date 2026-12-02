import{add, subtract} from './math.js'

console.log("Hello world from node.js!")
console.log("Hello, from watch mode")
console.log("Hello, I am not on autosave");
console.log("1, start");
console.log("2, start");
setTimeout(()=>console.log("3,done working!!"), 5000);
console.log('2 ,still working');
console.log(add(30,40))
console.log(subtract(30,10))
console.log(times(2, 3))
console.log(math.add(2, 2))