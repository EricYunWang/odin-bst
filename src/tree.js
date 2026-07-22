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

    levelOrderForEach(callback){
        this.levelOrderForEachHelper(this.root, callback);
    }
    levelOrderForEachHelper(root, callback){
        if(typeof callback !== 'function'){
            throw new TypeError('callback is not a function');
            
        }
        if (root === null){
            return;
        }
        const queue = [root];
        while(queue.length > 0){
            const current = queue.shift();
            callback(current.data);
        
            if(current.left != null){
                queue.push(current.left);
            }
            if(current.right != null){
                queue.push(current.right);
            }
        }
    }
    inOrderForEach(callback){
        if(typeof callback !== 'function'){
            throw new TypeError('callback is not a function');
        }
        this.inOrderForEachHelper(this.root, callback);
    }
    inOrderForEachHelper(root, callback){
        if(root!= null){
            this.inOrderForEachHelper(root.left, callback);
            callback(root.data);
            this.inOrderForEachHelper(root.right, callback);
        }
    }
    preOrderForEach(callback){
        if(typeof callback !== 'function'){
            throw new TypeError('callback is not a function');
        }
        this.preOrderForEachHelper(this.root, callback);
    }
    preOrderForEachHelper(root, callback){
        if(root!= null){
            callback(root.data);
            this.preOrderForEachHelper(root.left, callback);
            this.preOrderForEachHelper(root.right, callback);
        }
    }
    postOrderForEach(callback){
        if(typeof callback !== 'function'){
            throw new TypeError('callback is not a function');
        }
        this.postOrderForEachHelper(this.root, callback);
    }
    postOrderForEachHelper(root, callback){
        if(root!= null){
            this.postOrderForEachHelper(root.left, callback);
            this.postOrderForEachHelper(root.right, callback);
            callback(root.data);
        }
    }

    depth(value){
        let current = this.root;
        let depth = 0;
        while(current != null){
            if(current.data === value){
                return depth;
            }
            else if(value < current.data){
                current = current.left;
                depth++;
            }
            else {
                current = current.right;
                depth++;
            }
        }
        return undefined;
    }

    findNode(value){
        let current = this.root;
        while(current != null){
            if(current.data === value){
                return current;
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
    findHeight(node){
        if(!node){
            return -1;
        }
        const left = this.findHeight(node.left);
        const right = this.findHeight(node.right);
        return Math.max(left, right) + 1;
    }
    height(value){
        if(!this.findNode(value)){
            return undefined;
        }
        let targetNode = this.findNode(value);
        return this.findHeight(targetNode);
    }
    
    IsBalanced(){
        return this.checkHeight(this.root) !== -1;
    }
    checkHeight(node){
        if(node === null){
            return 0;
        }
        const left = this.checkHeight(node.left);
        if(left === -1) return -1;
        const right = this.checkHeight(node.right);
        if(right === -1) return -1;
        if (Math.abs(left - right) > 1){
            return -1;
        }
        return Math.max(left, right) +1;
    }
    rebalance(){
        let newArray = [];
        this.inOrderForEach((value) => {
            newArray.push(value);
            this.root = buildTree(newArray);
        });
    }


}