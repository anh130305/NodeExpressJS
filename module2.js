//Modules
//CommonJS, every file is module (by default)

const names = require('./var');
const sayHi = require('./util');
const data = require('./alt');
const addValues = require('./grenade');

console.log(data.items);
console.log(data.singlePerson);

sayHi("Susan");
sayHi(names.John);

addValues();