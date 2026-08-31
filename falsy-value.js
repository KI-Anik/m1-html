// The falsy values are:

// false (Boolean false)
// 0 (Number zero, including -0 and 0.0)
// "" (Empty string, including '' and ` `)
// null
// undefined
// NaN (Not-a-Number)

let age = null;

if(age){
    console.log("age exist");
}else{
    console.log("not exists");
}

console.log("type of variable is : " + typeof age);