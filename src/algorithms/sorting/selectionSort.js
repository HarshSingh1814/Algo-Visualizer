// export function selectionSort(arr) {
//   const animations = [];
//   const a = [...arr];
//   for (let i = 0; i < a.length; i++) {
//     let minIdx = i;
//     for (let j = i + 1; j < a.length; j++) {
//       if (a[j] < a[minIdx]) {
//         minIdx = j;
//       }
//     }
//     if (minIdx !== i) {
//       [a[i], a[minIdx]] = [a[minIdx], a[i]];
//       animations.push([...a]);
//     }
//   }
//   return animations;
// }
export async function selectionSort(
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

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    arr[i].color = theme.comparing;

    for (let j = i + 1; j < n; j++) {
      setCurrentLine(21);
      comparisons++;
      arr[j].color = theme.comparing;
      setArray([...arr]);
      await delay(speed);

      if (arr[j].value < arr[minIdx].value) {
        setCurrentLine(28);
        minIdx = j;
      }

      arr[j].color = theme.primary;
    }

    if (minIdx !== i) {
      setCurrentLine(36);
      swaps++;
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }

    arr[i].color = theme.sorted;
  }

  arr[n - 1].color = theme.sorted;
  setArray([...arr]);
  setComparisons(comparisons);
  setSwaps(swaps);
  setCurrentLine(null);
}