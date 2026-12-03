/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function(preorder, inorder) {
    let primaryNode=new TreeNode(preorder[0]);
    function func(preorder,inorder,node){
        if(preorder.length==0)return;
        let mid;
        for(let i=0;i<inorder.length;i++){
            if(inorder[i]==preorder[0]){
                mid=i;
                break;
            }
        }
        let preorderLeft=preorder.slice(1,mid+1);
        let preorderRight=preorder.slice(mid+1);
        let inorderLeft=inorder.slice(0,mid);
        let inorderRight=inorder.slice(mid+1);
        // console.log(preorderLeft,inorderLeft,preorderRight,inorderRight,node,mid);
        if(preorderLeft.length>0){
            node.left=new TreeNode(preorderLeft[0]);
            func(preorderLeft,inorderLeft,node.left);
        }
        if(preorderRight.length>0){
            node.right=new TreeNode(preorderRight[0]);
            func(preorderRight,inorderRight,node.right);
        }
    }
    func(preorder,inorder,primaryNode);
    return primaryNode;
};