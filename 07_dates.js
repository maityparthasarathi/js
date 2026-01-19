// const myDate=new Date()
// console.log(myDate.toString())
// console.log(myDate.toDateString())
// console.log(myDate.toISOString())
// console.log(myDate.toJSON())
// console.log(myDate.toLocaleString())
// console.log(myDate.toTimeString())
// console.log(myDate.toLocaleTimeString())


//const myDate=new Date(2025,2,30)
// const myDate=new Date(2025,0,30,6,45)
// const myDate=new Date("2025-08-21")
// const myDate=new Date("12-02-2024")
console.log(myDate.toLocaleString())


const myTimeStamp=Date.now()
//console.log(myTimeStamp)
//console.log(myDate.getTime())
//console.log(myTimeStamp>myDate)
//console.log(Math.floor(Date.now()/1000))
const newDate=new Date()
/*console.log(newDate)
console.log(newDate.getDate())
console.log(newDate.getDay())
console.log(newDate.getMonth())
console.log(newDate.getFullYear())*/
newDate.toLocaleString('default',{
    weekday:"long",
    })