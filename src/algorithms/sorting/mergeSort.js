export async function mergeSort(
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

  async function merge(start, mid, end) {
    let left = arr.slice(start, mid + 1);
    let right = arr.slice(mid + 1, end + 1);

    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
      setCurrentLine(20);
      comparisons++;
      left[i].color = right[j].color = theme.comparing;
      setArray([...arr]);
      await delay(speed);

      if (left[i].value <= right[j].value) {
        setCurrentLine(27);
        arr[k++] = left[i++];
      } else {
        arr[k++] = right[j++];
        swaps++;
      }
      setArray([...arr]);
    }

    while (i < left.length) arr[k++] = left[i++];
    while (j < right.length) arr[k++] = right[j++];
  }

  async function divide(start, end) {
    if (start >= end) return;
    setCurrentLine(45);
    let mid = Math.floor((start + end) / 2);
    await divide(start, mid);
    await divide(mid + 1, end);
    await merge(start, mid, end);
  }

  await divide(0, arr.length - 1);

  arr.forEach((bar) => (bar.color = theme.sorted));
  setArray([...arr]);
  setComparisons(comparisons);
  setSwaps(swaps);
  setCurrentLine(null);
}