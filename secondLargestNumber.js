// Given an array of positive integers arr[], return the second largest element from the array. If the second largest element doesn't exist then return -1.

// Note: The second largest element should not be equal to the largest element.

// Examples:

 //Input: arr[]= [12, 35, 1, 10, 34, 1]
// Output: 34
// Explanation: The largest element of the array is 35 and the second largest element is 34.
// Input: arr[] = [10, 5, 10]
// Output: 5
// Explanation: The largest element of the array is 10 and the second largest element is 5.
// Input: arr[] = [10, 10, 10]
// Output: -1
// Explanation: The largest element of the array is 10 and the second largest element does not exist.
// Constraints:
// 2 ≤ arr.size() ≤ 105
// 1 ≤ arr[i] ≤ 105

class SecondLargestNumber {
    getSecondLargest(arr) {
        if (arr.length < 2) return -1;

        let first = -Infinity;
        let second = -Infinity;

        for (let num of arr) {
            if (num > first) {
                second = first;
                first = num;
            } else if (num > second && num < first) {
                second = num;
            }
        }

        return second === -Infinity ? -1 : second;
    }
}

// ----------------------
// ✅ Test Cases
// ----------------------

const solver = new SecondLargestNumber();

const testCases = [
    { input: [12, 35, 1, 10, 34, 1], expected: 34 },
    { input: [10, 5, 10], expected: 5 },
    { input: [10, 10, 10], expected: -1 },
    { input: [1, 2], expected: 1 },
    { input: [100000], expected: -1 },
    { input: [1, 2, 3, 4, 5], expected: 4 },
    { input: [5, 4, 3, 2, 1], expected: 4 },
    { input: [5, 5, 4, 4, 3], expected: 4 },
    { input: [2, 2, 3, 1], expected: 2 },
];

console.log("Running Test Cases:\n");

testCases.forEach(({ input, expected }, index) => {
    const result = solver.getSecondLargest(input);
    const passed = result === expected ? "✅ Passed" : `❌ Failed (Got ${result})`;
    console.log(`Test ${index + 1}: ${passed}`);
});
