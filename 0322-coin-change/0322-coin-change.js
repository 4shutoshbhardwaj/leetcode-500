/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function(coins, amount) {
    let arr=Array(amount+1).fill(-1);
    function func(n){
        if(n==0)return 0;
        if(n<0)return Infinity;
        if(arr[n]!=-1)return arr[n];
        let min=Infinity;
        for(let i=0;i<coins.length;i++){
            let temp=1+func(n-coins[i]);
            min=Math.min(temp,min);
        }
        arr[n]=min;
        return arr[n];
    }
    let ans=func(amount);
    return ans==Infinity?-1:ans;
};