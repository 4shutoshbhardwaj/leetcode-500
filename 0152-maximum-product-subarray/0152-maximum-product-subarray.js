/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let arr=Array(nums.length).fill(Array(2).fill(null));
    function func(n){
        if(n==nums.length)return [1,1];
        if(arr[n][0]!==null)return arr[n];
        let [maxi,mini]=func(n+1);
        maxi=nums[n]*maxi;
        mini=nums[n]*mini;
        arr[n]=[
            Math.max(nums[n],maxi,mini),
            Math.min(nums[n],maxi,mini)
        ]
        return arr[n]; 
    }
    let max=-Infinity;
    for(let i=0;i<nums.length;i++){
        max=Math.max(max,func(i)[0]);
    }
    return max;
};