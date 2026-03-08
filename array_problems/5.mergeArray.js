// 5️⃣ Merge Two Arrays Without Using concat or spread
// Input: [1, 2, 3] and [4, 5]
// Output: [1, 2, 3, 4, 5]

function mergeArr(arr1, arr2) {
  let arr = [];
  for (let ele of arr1) {
    arr.push(ele);
  }

  for (let ele of arr2) {
    arr.push(ele);
  }

  return arr;
}

console.log(mergeArr([1, 2, 3], [4, 5]));
