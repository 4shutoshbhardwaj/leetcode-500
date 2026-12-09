/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function(nums) {
    let max=0;
    let arr=Array(nums.length);
    function func(n){
        if(n>=nums.length)return 0;
        if(arr[n]!=undefined)return arr[n];
        let a=nums[n]+func(n+2);
        let b=func(n+1);
        max=Math.max(a,b);
        arr[n]=max;
        return arr[n];
    }
    func(0);
    return max;
};