//JavaScript Assignment – Operators, Comparison & Logical Expressions
//SECTION 1: COMPARISON & TYPE COERCION
//Question 1: Predict the output and explain the reasoning:
console.log("9" > "100"); //output: true
console.log(9 > "100"); //output: false
console.log("5" == 5); //output: true
console.log("5" === 5); //output: false
console.log(null == 0); //output: false
console.log(undefined == null); //output: true
//Explanation:
// ""9" > "100"" – Both are strings, so JavaScript compares them lexicographically. ""9"" comes after ""1"", so the result is true.
// "9 > "100"" – JavaScript converts the string into a number. 9 is not greater than 100, so false.
// ""5" == 5" – Loose equality converts the string into a number, so true.
// ""5" === 5" – Strict equality checks both value and data type, so false.
// "null == 0" – Null is not loosely equal to zero, so false.
// "undefined == null" – They are loosely equal to each other, so true.

//Question 2: Assignment & Comparison Logic
//Correct Answer: C
//"a =+ b" assigns positive "b" to "a", whereas "a += b" adds "b" to the existing value of "a".

//Question 3: What will be the output?
let a = 5;
console.log(a == "5"); //output:true
//Explanation:
//The "==" operator checks values after type conversion. Therefore, the number 5 and string "5" are considered equal.


//SECTION 2: LOGICAL OPERATORS
//Question 1: Predict the output
console.log(0 && "hello"); //output: 0
console.log("world" || 0); //output: world
console.log(null || undefined && "JS"); //output: undefined
console.log(" " && 55 && [] && "done"); //output: done
//Explanation:
// "0 && "hello"" – AND stops at the first falsy value, so output is 0.
// ""world" || 0" – OR returns the first truthy value, so output is world.
// ""null || undefined && "JS"" – AND has higher precedence than OR. The result is undefined.
//"" " && 55 && [] && "done"" – All values before "done" are truthy, so the final output is done.

//Question 2: What will be printed?
console.log(true && false);
//Correct Answer: B) false
//Explanation:
//The AND ("&&") operator returns true only when both conditions are true. Since one value is false, the output is false.


//SECTION 3: ASSIGNMENT, BITWISE OPERATORS & EXPRESSIONS
//Question 1: Rewrite using shorthand operators
//Answer using shorthand operators:
let x = 10;
x += 5;
x -= 3;
x *= 2;
console.log(x); //output: 24

//Question 2: Predict the final values
let p = 7;
let q = 12;
let r = 5;
p = p & r;
q = q | r;
r = r ^ p;
console.log(p, q, r); //output: 5 13 0

//Question 3: Expression & Logical Thinking
let a1 = 4, b1 = "6", c1 = 2;
console.log(a1 + b1 * c1);
//Correct Answer: A) 16
//Explanation:
//Multiplication has higher precedence than addition.

//Question 4: What will be printed?
let a2 = 4, b2 = "6", c2 = 2;
console.log((a2 + b2) * c2);
//Correct Answer: A) 92

//Question 5: What is the output?
let a3 = 4, b3 = "6", c3 = 2;
console.log(a3++ + --c3 + b3);
//Correct Answer: B) "56"

