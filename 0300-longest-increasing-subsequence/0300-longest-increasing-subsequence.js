/**
 * @param {number[]} nums
 * @return {number}
 */
var lengthOfLIS = function(nums) {
    let dp=Array(nums.length+1).fill(null).map(()=>Array(nums.length+1).fill(-1));
    function func(i,prevI){
        if(i==nums.length)return 0;
        if(dp[i][prevI+1]!=-1)return dp[i][prevI+1];
        let len=func(i+1,prevI);
        if(prevI==-1||nums[i]>nums[prevI]){
            len=Math.max(len,1+func(i+1,i));
        }
        return dp[i][prevI+1]=len;
    }
    return func(0,-1);
};