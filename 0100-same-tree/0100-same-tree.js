/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {boolean}
 */
var isSameTree = function(p, q) {
    function func(q,p){
        if(!q&&!p)return true;
        if(!q&&p)return false;
        if(q&&!p)return false;
        if(q.val!=p.val)return false;
        let a=func(q.left,p.left);
        let b=func(q.right,p.right);
        return a&&b;
    }
    return func(q,p);
};