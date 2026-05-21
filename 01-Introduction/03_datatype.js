// 1_Primitive data type
// number 
let age = 21;
console.log(age);

// string
let fullName = "Neha Sharma";

// boolean
isFollow = true;

// undefined
let x;

// null
let y = null;

// BigInt
let z = BigInt("123");

// symbol
let sym = Symbol("Hello");


// 2_Non-primitive
// Object
const student = {
    name : "Neha Sharma",
    age : 21,
    roll_no : 35,
    isPass : true,
};
// in future if we want to increase the age of student
student["age"] = student["age"] + 1;
console.log(student.age)
console.log(student["name"])



