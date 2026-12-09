/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function(s) {
    let ans="";
    let arr=Array.from({length:s.length},()=>Array(s.length).fill(-1));
    function func(i,j){
        if(i>=j)return true;
        if(arr[i][j]!=-1)return arr[i][j];
        if(s[i]!=s[j]){
            arr[i][j]=false;
            return false;
        }
        arr[i][j]=func(i+1,j-1);
        return arr[i][j]; 
    }
    for(let i=0;i<s.length;i++){
        for(let j=i;j<s.length;j++){
            if(func(i,j)){
                if(ans.length<j-i+1){
                    ans=s.substring(i,j+1);
                }
            }
        }
    }
    return ans;
};