import { Node } from "./node.js";
import { buildTree } from "./buildTree.js";


export class Tree{
    constructor(array){
        this.root = buildTree(array);
    }

    getData(){
        return this.root.getData();
    }

    includes(value){
        let current = this.root;
        while(current != null){
            if(current.data === value){
                return true;
            }
            else if(value < current.data){
                current = current.left;
            }
            else {
                current = current.right;
            }
        }
        return false;
    }

    insert(value){
        let newNode = new Node(value);

        if(this.root === null){
            this.root = newNode;
            return;
        }
        let current = this.root;
        while(true){
            if(value === current.data){
                return;
            }
            if(value < current.data){
                if(current.left === null){
                    current.left = newNode;
                    return;
                }
                current = current.left;
            }
            else {
                if(current.right === null){
                    current.right = newNode;
                    return;
                }
                current = current.right;
            }
        }
    }

    getSuccessor(curr){
        curr = curr.right;
        while(curr !== null && curr.left !== null){
            curr = curr.left;
        }
        return curr;
    }

    deleteItem(value){
        this.root = this.deleteHelper(this.root, value);
    }
    deleteHelper(root, value){
        if(root === null){
            return root;
        }
        if(root.data > value){
            root.left = this.deleteHelper(root.left, value);
        }
        else if(root.data < value){
            root.right = this.deleteHelper(root.right, value);
        }
        else {
            if(root.left === null){
                return root.right;
            }
            if(root.right === null){
                return root.left;
            }
            const succ = this.getSuccessor(root);
            root.data = succ.data;
            root.right = this.deleteHelper(root.right, succ.data);
        }
        return root;
    }

}