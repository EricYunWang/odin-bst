import { Node } from "./node.js";
import { buildTree } from "./buildTree.js";


export class Tree{
    constructor(array){
        this.root = buildTree(array);
    }
    getData(){
        return this.root.getData();
    }

}