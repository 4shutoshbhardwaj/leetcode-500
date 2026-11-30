/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function(nums) {
    let i=0;
    let j=nums.length-1;
    while(i<j){
        let mid=i+Math.floor((j-i)/2);
        if(nums[mid]>nums[j]){
            i=mid+1;
        }else{
            j=mid;
        }
    }
    // console.log(nums[i],nums[j],i,j,mid);
    return nums[i];
};