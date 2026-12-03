/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isValidBST = function(root) {
    let arr=[];
    function func(root){
        if(!root)return;
        func(root.left);
        arr.push(root.val);
        func(root.right);
    }
    func(root);
    for(let i=0;i<arr.length-1;i++){
        if(arr[i]>=arr[i+1])return false;
    }
    return true;
};