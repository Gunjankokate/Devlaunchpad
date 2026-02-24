//WAP USINg array to check prime numbers in it,return array of prime numbers in string fromat ["3","5"]

function findPrime(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];
        let count = 0;

        for (let j = 1; j <= num; j++) {
            if (num % j == 0) {
                count++;
            }
        }

        if (count == 2) {   
            result.push(String(num)); 
        }
    }

    return result;
}

// Example
let numbers = [1, 2, 3, 4, 5];
console.log(findPrime(numbers));