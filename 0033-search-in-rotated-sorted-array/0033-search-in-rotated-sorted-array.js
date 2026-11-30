/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function(nums, target) {
    let i=0;
    let j=nums.length-1;
    while(i<=j){
        let m=i+Math.floor((j-i)/2);
        if(nums[m]==target)return m;
        if(nums[m]>=nums[i]){
            if(nums[i]<=target&&nums[m]>target){
                j=m-1;
            }else{
                i=m+1;
            }
        }else{
            if(nums[j]>=target&&nums[m]<target){
                i=m+1;
            }else{
                j=m-1;
            }
        }
    }
    // console.log(i,j)
    return -1;
};