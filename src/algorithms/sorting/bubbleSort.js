// export function bubbleSort(arr) {
//   const animations = [];
//   const a = [...arr];
//   for (let i = 0; i < a.length - 1; i++) {
//     for (let j = 0; j < a.length - i - 1; j++) {
//       if (a[j] > a[j + 1]) {
//         [a[j], a[j + 1]] = [a[j + 1], a[j]];
//         animations.push([...a]);
//       }
//     }
//   }
//   return animations;
// }



export async function bubbleSort(
  arr,
  setArray,
  setComparisons,
  setSwaps,
  speed,
  theme,
  setCurrentLine,
  delay
) {
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      setCurrentLine(18);
      comparisons++;

      // Highlight comparing
      arr[j].color = theme.comparing;
      arr[j + 1].color = theme.comparing;
      setArray([...arr]);
      await delay(speed);

      if (arr[j].value > arr[j + 1].value) {
        setCurrentLine(28);
        swaps++;
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }

      // Reset colors
      arr[j].color = theme.primary;
      arr[j + 1].color = theme.primary;
      setArray([...arr]);
    }

    // Mark sorted
    arr[n - i - 1].color = theme.sorted;
  }

  // Final element also sorted
  arr[0].color = theme.sorted;
  setArray([...arr]);
  setComparisons(comparisons);
  setSwaps(swaps);
  setCurrentLine(null);
}
