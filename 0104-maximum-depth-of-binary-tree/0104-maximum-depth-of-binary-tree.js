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
 * @return {number}
 */
var maxDepth = function(root) {
    function func(root){
        if(!root)return 0;
        let l=1+func(root.left);
        let r=1+func(root.right);
        return Math.max(l,r);
    }
    return func(root);
};