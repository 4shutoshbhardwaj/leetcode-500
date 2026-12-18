/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canJump = function(nums) {
    let dp=Array(nums.length).fill(-1);
    function func(j){
        if(j>=nums.length-1)return true;
        if(dp[j]!=-1)return dp[j];
        let a=false;
        for(let i=1;i<=nums[j];i++){
            if(a)return dp[j]=a;
            a=(a||func(j+i));
        }
        return dp[j]=a;
    }
    return func(0);
};