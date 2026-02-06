var longestCommonPrefix = function (strs = ['flower', 'flow', 'flight']) {
  let s = strs[0];
  strs = strs.sort();

  let opt = '';
  if (strs.length === 1) return s;
  for (let i = 0; i < s.length; i++) {
    if (strs.slice(1).every((e) => e[i] === s[i])) {
      opt = opt + s[i];
    } else {
      break;
    }
  }
  return opt;
};
////////////////////////////////////////////////////////
// var longestCommonPrefix = function (strs) {
//   let valueOfPrefix = '';
//   if (strs.length === 1) return strs[0];

//   for (let charIndex = 0; charIndex < strs[0].length; charIndex++) {
//     if (strs.some((str) => str[charIndex] !== strs[0][charIndex])) {
//       return valueOfPrefix;
//     }
//     valueOfPrefix += strs[0][charIndex];
//   }
//   return valueOfPrefix;
// };
// ////////////////////////////////////////////////////////////////////////////
// var longestCommonPrefix = function (strs) {
//   if (strs.length === 0) return '';
//   else if (strs.length === 1) return strs[0];
//   let pre = '';
//   let index = 1;
//   for (let i = 0; i < strs[0].length; i++) {
//     while (true) {
//       if (strs[index][i] !== strs[0][i]) {
//         return pre;
//       }
//       if (index === strs.length - 1) {
//         index = 1;
//         break;
//       }
//       index++;
//     }
//     pre += strs[0][i];
//   }
//   return pre;
// };
// console.log(
//   'second solution ' + longestCommonPrefix(['flower', 'flow', 'flight']),
// );
// ////////////////////////////////////////////////////////////////////////
// var longestCommonPrefix = function (strs) {
//   let valueOfPrefix = '';
//   if (strs.length === 1) return strs[0];
//   for (let index = 0; index < strs[0].length; index++) {
//     for (let i = 1; i < strs.length; i++) {
//       if (strs[i][index] !== strs[0][index]) {
//         return valueOfPrefix;
//       }
//     }
//     valueOfPrefix += strs[0][index];
//   }
//   return valueOfPrefix;
// };
// console.log(
//   'second solution ' + longestCommonPrefix(['flower', 'flow', 'flight']),
// );