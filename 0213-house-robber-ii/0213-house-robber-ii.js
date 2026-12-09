/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function(nums) {
    let max=0;
    let arr=Array(nums.length+1);
    function func(start,end){
        if(start>end)return 0;
        if(arr[start]!=undefined)return arr[start];
        let a=nums[start]+func(start+2,end);
        let b=func(start+1,end);
        max=Math.max(a,b);
        arr[start]=max;
        return arr[start];
    }
    let a=nums[0]+func(2,nums.length-2);
    arr=Array(nums.length+1);
    let b=func(1,nums.length-1);
    max=Math.max(a,b);
    return max;
};