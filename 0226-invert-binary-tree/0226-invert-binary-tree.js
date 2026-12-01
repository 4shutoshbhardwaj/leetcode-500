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
 * @return {TreeNode}
 */
var invertTree = function(root) {
    if(!root)return null;
    // function func(left,right){
    //     if(!left&&!right)return;
    //     let temp=right.val;
    //     right.val=left.val;
    //     left.val=temp;
    //     func(left.left,right.right);
    //     func(left.right,right.left);
    // }

    function func(root){
        if(!root)return;
        let temp=root.left;
        root.left=root.right;
        root.right=temp;
        func(root.left);
        func(root.right);
    }
    // console.log(root);
    // func(root.left,root.right);
    func(root);
    return root;
};