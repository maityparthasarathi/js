"use strict"//treat all js code as newer version
//alert(3+3)//we are using nodejs not browser
let name="33abc"
let age=22;
let islogin=true;
/*
types of data
number
bigint
boolean
string
null
undefined
symbol
*/

//Object
console.log(typeof name);//string
console.log(typeof age);//age
console.log(typeof null);//object
console.log(typeof undefined);//undefined

//converstion of data type
let valueInNumber=Number(name);
console.log(typeof valueInNumber );
console.log(valueInNumber);
//"33"=>33
//"33abc"=>naN
//"true"=>1,"false"=>0


/*let isLoggedIn=0;
let booleanIs=Boolean(isLoggedIn);
console.log(typeof booleanIs)
console.log(booleanIs)*/

/*0=>false,"1"=>true
""=>false,"partha"=>true*/
let someNumber=33;
let stringNumber=String(someNumber);
console.log(stringNumber);
console.log(typeof stringNumber);
