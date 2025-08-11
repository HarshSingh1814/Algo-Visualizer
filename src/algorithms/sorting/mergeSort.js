export function mergeSort(arr) {
  const animations = [];
  if (arr.length <= 1) return [arr];
  const aux = [...arr];
  mergeSortHelper(arr, 0, arr.length - 1, aux, animations);
  return animations;
}

function mergeSortHelper(main, start, end, aux, animations) {
  if (start >= end) return;
  const mid = Math.floor((start + end) / 2);
  mergeSortHelper(aux, start, mid, main, animations);
  mergeSortHelper(aux, mid + 1, end, main, animations);
  merge(main, start, mid, end, aux, animations);
}

function merge(main, start, mid, end, aux, animations) {
  let i = start, j = mid + 1, k = start;
  while (i <= mid && j <= end) {
    if (aux[i] <= aux[j]) {
      main[k++] = aux[i++];
    } else {
      main[k++] = aux[j++];
    }
    animations.push([...main]);
  }
  while (i <= mid) {
    main[k++] = aux[i++];
    animations.push([...main]);
  }
  while (j <= end) {
    main[k++] = aux[j++];
    animations.push([...main]);
  }
}