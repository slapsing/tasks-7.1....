// 7.1
function printInfo() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
}

const person = {name: 'Alice', age: 30};
printInfo.call(person);


// 7.2
function calculate(a, b, operator) {
    switch (operator) {
        case '+':
            return a + b;
        case '-':
            return a - b;
        case '*':
            return a * b;
        case '/':
            return a / b;
        default:
            throw new Error('Unknown operator');
    }
}

const result = calculate.apply({a: 2, b: 3, operator: '+'}, [2, 3, '+']);
console.log(result);


// 7.3
const users = [
    {name: 'Alice', age: 17},
    {name: 'Bob', age: 22},
    {name: 'Alex', age: 18},
];

const adults = users.filter(u => u.age >= 18);
const names = adults.map(u => u.name);

console.log(adults);
console.log(names);


// 7.4
function setFullName(fullName) {
    this.fullName = fullName;
}

const person2 = {name: 'Alice', age: 30};
const setPersonFullName = setFullName.bind(person2);

setPersonFullName('John Smith');
console.log(person2.fullName);


// 7.5
function uniqueSorted(nums) {
    return [...new Set(nums)].sort((a, b) => a - b);
}

console.log(uniqueSorted([5, 2, 3, 2, 5, 1])); 
