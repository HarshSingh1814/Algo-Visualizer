// export function insertionSort(arr) {
//   const animations = [];
//   const a = [...arr]; // Clone to avoid modifying original array

//   for (let i = 1; i < a.length; i++) {
//     let key = a[i];
//     let j = i - 1;

//     // Move elements of a[0..i-1] that are greater than key to one position ahead
//     while (j >= 0 && a[j] > key) {
//       a[j + 1] = a[j];
//       j = j - 1;

//       // Optionally record animation step
//       animations.push([...a]);
//     }

//     a[j + 1] = key;
//     animations.push([...a]);
//   }

//   return animations;
// }
export function insertionSort(arr) {
  const animations = [];
  const a = [...arr];
  for (let i = 1; i < a.length; i++) {
    let key = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
      animations.push([...a]);
    }
    a[j + 1] = key;
    animations.push([...a]);
  }
  return animations;
}