/*
2.Print Inverted Right-Angled Triangle
Input: Rows = 5
Output:
*****
****
***
**
**/

const row = 5;

for (let i = row; i >= 1; i--) {
  let str = "";
  for (let j = i; j >= 1; j--) {
    str += "*";
  }
  console.log(str);
}
