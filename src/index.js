import { Tree } from "./tree.js"; 
import prettyPrint from "./prettyPrint.js";

const tree = new Tree([3,2,2,7,2,10,9,3,1,3,4,5,6]);
// const tree = new Tree([]);
prettyPrint(tree.root);
console.log(tree.depth(5));
tree.insert(8)
tree.insert(11)
console.log(tree.IsBalanced());
prettyPrint(tree.root);


// console.log(tree.includes(10));
// tree.deleteItem(3);
// prettyPrint(tree.root);
// tree.levelOrderForEach((value) => {
//   console.log(value);
// });
tree.inOrderForEach((value) => {
  console.log(value);
});
tree.rebalance();
prettyPrint(tree.root);
console.log(tree.IsBalanced());
// tree.preOrderForEach((value) => {
//   console.log(value);
// });
// tree.postOrderForEach((value) => {
//   console.log(value);
// });
