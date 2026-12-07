const numbers = [3, 8, 1, 9, 4]

// Exercise 1: print every number
console.log('Exercise 1: every number')
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i])
}

// Exercise 2: print only numbers bigger than 3
console.log('Exercise 2: bigger than 3')
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 3) {
    console.log(numbers[i])
  }
}

// Exercise 3: running total
console.log('Exercise 3: total')
let total = 0
for (let i = 0; i < numbers.length; i++) {
  total = total + numbers[i]
}
console.log('Total:', total)