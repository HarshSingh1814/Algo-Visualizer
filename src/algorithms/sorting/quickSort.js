export async function quickSort(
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

  async function partition(low, high) {
    let pivot = arr[high];
    pivot.color = theme.comparing;
    let i = low - 1;

    for (let j = low; j < high; j++) {
      setCurrentLine(20);
      comparisons++;
      arr[j].color = theme.comparing;
      setArray([...arr]);
      await delay(speed);

      if (arr[j].value < pivot.value) {
        setCurrentLine(27);
        i++;
        swaps++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      arr[j].color = theme.primary;
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    swaps++;
    return i + 1;
  }

  async function quick(low, high) {
    if (low < high) {
      setCurrentLine(43);
      let pi = await partition(low, high);
      await quick(low, pi - 1);
      await quick(pi + 1, high);
    }
  }

  await quick(0, arr.length - 1);

  arr.forEach((bar) => (bar.color = theme.sorted));
  setArray([...arr]);
  setComparisons(comparisons);
  setSwaps(swaps);
  setCurrentLine(null);
}