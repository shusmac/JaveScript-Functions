// 1. Greeting Function
function greeting(name) {
    console.log("Hello, " + name + ".");
}

// 2. Even or Odd Checker
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}

// 3. Square Calculator
function square(num) {
    return num * num;
}

// 4. Convert Celsius to Fahrenheit
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

// 5. Largest of Three Numbers
function largest(a, b, c) {
    return Math.max(a, b, c);
}

// ✅ TESTING THE FUNCTIONS
greeting("Shusma");             // Output: Hello, Shusma.
checkEvenOdd(7);                // Output: Odd
console.log(square(5));         // Output: 25
console.log(celsiusToFahrenheit(25));  // Output: 77
console.log(largest(10, 20, 5));       // Output: 20
