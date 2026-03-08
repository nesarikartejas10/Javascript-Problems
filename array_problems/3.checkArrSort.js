// 3️⃣ Check if an Array is Sorted (Ascending)
// Input: [1, 2, 3, 4, 5]
// Output: true

function isArraySorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i - 1] > arr[i]) {
      return false;
    }
  }

  return true;
}
console.log(isArraySorted([1, 2, 3, 8, 4, 5]));

function checkArrAscDescNotSort(arr) {
  let isAsc = true;
  let isDesc = true;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i - 1] > arr[i]) {
      isAsc = false;
    }

    if (arr[i - 1] < arr[i]) {
      isDesc = false;
    }
  }

  if (isAsc) return "Asc";
  if (isDesc) return "Desc";
  return "Not Sorted";
}
console.log(checkArrAscDescNotSort([5, 4, 3, 2, 1]));
