/**
 * @param {string} s
 * @return {number}
 */
var countSubstrings = function(s) {
    let count=0;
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
                count++;
            }
        }
    }
    return count;
};