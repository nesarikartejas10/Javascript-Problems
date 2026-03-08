// 2️⃣ Reverse an Array (Manual Method Only)
// Input: [1, 2, 3, 4, 5]
// Output: [5, 4, 3, 2, 1]
// ✨ Two pointer technique, no reverse().

function reverseArr(arr) {
  let leftIndex = 0;
  let rightIndex = arr.length - 1;

  while (leftIndex < rightIndex) {
    let temp = arr[leftIndex];
    arr[leftIndex] = arr[rightIndex];
    arr[rightIndex] = temp;

    leftIndex++;
    rightIndex--;
  }

  return arr;
}

console.log(reverseArr([1, 2, 3, 4, 5]));
