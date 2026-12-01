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
 * @param {TreeNode} subRoot
 * @return {boolean}
 */
var isSubtree = function(root, subRoot) {
    let ans=false;
    function func(root){
        if(!root)return;
        if(root.val==subRoot.val&&!ans){
            ans=check(root,subRoot);
        }
        if(ans)return;
        func(root.left);
        func(root.right);
    }
    function check(q,p){
        if(!q&&!p)return true;
        if(!q&&p)return false;
        if(q&&!p)return false;
        if(q.val!=p.val)return false;
        let a=check(q.left,p.left);
        let b=check(q.right,p.right);
        return a&&b;
    }
    func(root);
    return ans;
};