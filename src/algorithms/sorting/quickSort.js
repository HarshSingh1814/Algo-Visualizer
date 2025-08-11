export function quickSort(arr) {
  const animations = [];
  const a = [...arr];
  quickSortHelper(a, 0, a.length - 1, animations);
  return animations;
}

function quickSortHelper(a, low, high, animations) {
  if (low < high) {
    const pivotIdx = partition(a, low, high, animations);
    quickSortHelper(a, low, pivotIdx - 1, animations);
    quickSortHelper(a, pivotIdx + 1, high, animations);
  }
}

function partition(a, low, high, animations) {
  const pivot = a[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (a[j] < pivot) {
      i++;
      [a[i], a[j]] = [a[j], a[i]];
      animations.push([...a]);
    }
  }
  [a[i + 1], a[high]] = [a[high], a[i + 1]];
  animations.push([...a]);
  return i + 1;
}