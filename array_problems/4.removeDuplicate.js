// 4️⃣ Remove All Duplicates From an Array (Use filter method)
// Input: [1, 2, 2, 3, 3, 4]
// Output: [1, 2, 3, 4]

function removeDuplaicateFromArr(arr) {
  return arr.filter((ele, index) => arr.indexOf(ele) === index);
}

console.log(removeDuplaicateFromArr([1, 2, 2, 3, 3, 4]));
