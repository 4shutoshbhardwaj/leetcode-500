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
 * @return {number[][]}
 */
var levelOrder = function(root) {
    if(!root)return [];
    let q=[root];
    let ans=[];
    while(q.length>0){
        let arr=[];
        let n=q.length;
        ans.push([]);
        for(let i=0;i<q.length;i++){
            if(q[i].left){
                arr.push(q[i].left);
            }
            if(q[i].right){
                arr.push(q[i].right);
            }
            ans[ans.length-1].push(q[i].val);
        }
        q=arr;
    }
    // console.log(ans);
    return ans;
};