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
export async function insertionSort(
  arr,
  setArray,
  setComparisons,
  setSwaps,
  speed,
  theme,
  setCurrentLine,
  delay
) {
  let comparisons = 0;
  let swaps = 0;
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j].value > key.value) {
      setCurrentLine(20);
      comparisons++;
      arr[j + 1] = arr[j];
      arr[j + 1].color = theme.comparing;
      setArray([...arr]);
      await delay(speed);

      arr[j + 1].color = theme.primary;
      swaps++;
      j--;
    }
    arr[j + 1] = key;
  }

  // Mark all sorted
  arr.forEach((bar) => (bar.color = theme.sorted));
  setArray([...arr]);
  setComparisons(comparisons);
  setSwaps(swaps);
  setCurrentLine(null);
}