/*primitive datatype:
(string,number,boolean,null,undefind,BigInt,symbol)

NON-PREMITIVE
(array,object,function,)
 */
//symbol:
let s1 = Symbol("Geeks");
let s2 = Symbol("Geeks");
console.log(s1 == s2);

//object:
let gfg = {
    type: "Company",
    location: "Noida"
}
console.log(typeof gfg.type)
console.log(gfg.location)


//array:
let a1 = [1, 2, 3, 4, 5];
console.log(a1);
let a2 = [1, "two", { name: "Object" }, [3, 4, 5]];
console.log( typeof a2);

//functions:
// Defining a function to greet a user
function greet(name) { return "Hello, " + name + "!"; }
// Calling the function
console.log(greet("Ajay"));



//memory:
//stack(premitive), heap(non premitive)
let username="partha@gmail.com"
let anothername=username
anothername="maity@gmail.com"
console.log(username)
console.log(anothername)


//heap(non premitive)
let obj1={
    email:"maitypartha5@gmail.com",
    age:23
}
let obj2=obj1;
obj2.age=22;
console.log(obj1.age)
console.log(obj2.age)