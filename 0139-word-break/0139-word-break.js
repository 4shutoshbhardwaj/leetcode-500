/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function(s, wordDict) {
    let obj={};
    for(let i=0;i<wordDict.length;i++){
        if(obj[wordDict[i]]==undefined){
            obj[wordDict[i]]=1;
        }
    }
    let t=false;
    let dp={};
    function func(j){
        if(j==s.length){
            return true;
        }
        if(dp[j]!=undefined)return dp[j];
        let str="";
        for(let i=j;i<s.length;i++){
            str+=s[i];
            if(obj[str]!=undefined){
                if(func(i+1,""))return dp[j]=true;
            }
        }
        return dp[j]=false;
    }
    return func(0);
};