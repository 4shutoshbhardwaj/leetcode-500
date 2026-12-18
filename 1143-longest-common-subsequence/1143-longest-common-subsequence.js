/**
 * @param {string} text1
 * @param {string} text2
 * @return {number}
 */
var longestCommonSubsequence = function(text1, text2) {
    let dp=Array(text1.length+1).fill(null).map(()=>Array(text2.length+1).fill(-1));
    function func(i,j){
        if(i==text1.length||j==text2.length)return 0;
        if(dp[i][j]!=-1)return dp[i][j];
        if(text1[i]!=text2[j]){
            return dp[i][j]=Math.max(func(i+1,j),func(i,j+1));
        }else{
            return dp[i][j]=1+(func(i+1,j+1));
        }
    }
    return func(0,0);
};