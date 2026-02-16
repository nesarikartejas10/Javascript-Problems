/*
1.Print Right-Angled Star Triangle
Input: Rows = 5
Output:
*
**
***
****
*****
*/

const row = 5;

for (let i = 1; i <= row; i++) {
  let str = "";
  for (let j = 1; j <= i; j++) {
    str += "*";
  }
  console.log(str);
}
