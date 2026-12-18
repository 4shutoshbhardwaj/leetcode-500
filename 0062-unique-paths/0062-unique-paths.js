/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var uniquePaths = function(m, n) {
    let dp=Array(m+1).fill(null).map(()=>Array(n+1).fill(-1));
    function func(m,n){
        if(m==1&&n==1)return 1;
        if(dp[m][n]!=-1)return dp[m][n];
        let a=0,b=0;
        if(m>1){
            a=func(m-1,n);
        }
        if(n>1){
            b=func(m,n-1);
        }
        return dp[m][n]=a+b;
    }
    return func(m,n);
};