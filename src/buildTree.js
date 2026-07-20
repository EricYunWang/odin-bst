import { Node } from "./node.js";

export function buildTree(array){
    array.sort((a, b) => a - b);
    array = [...new Set(array)];
    return sortedArrayToBSTRecur(array, 0, array.length - 1);
}

function sortedArrayToBSTRecur(arr, start, end) {
    if (start > end) return null;

    let mid = start + Math.floor((end - start) / 2);
    let root = new Node(arr[mid]);

    // Divide from middle element
    root.setLeft(sortedArrayToBSTRecur(arr, start, mid - 1));
    root.setRight(sortedArrayToBSTRecur(arr, mid + 1, end));

    return root;
}