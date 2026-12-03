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
var maxPathSum = function(root) {
    let max=-Infinity;
    function func(root){
        if(!root)return 0;
        let l=Math.max(0,func(root.left));
        let r=Math.max(0,func(root.right));
        max=Math.max(max,l+r+root.val);
        return Math.max(l,r)+root.val;
    }
    func(root);
    return max;
};