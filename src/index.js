import { Tree } from "./tree.js"; 
import prettyPrint from "./prettyPrint.js";

const tree = new Tree([3,2,2,7,2,10,9,3,1,3]);
// const tree = new Tree([]);
prettyPrint(tree.root);

// console.log(tree.includes(10));
tree.deleteItem(3);
prettyPrint(tree.root);
