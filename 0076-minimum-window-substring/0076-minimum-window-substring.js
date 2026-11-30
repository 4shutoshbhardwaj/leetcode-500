/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
var minWindow = function(s, t) {
    let obj={};
    let i=0;;
    let j=0;
    let sIdx=-1;
    for(let k=0;k<t.length;k++){
        if(obj[t[k]]==undefined){
            obj[t[k]]=1;
        }else{
            obj[t[k]]++;
        }
    }
    let count=0;
    let maxLen=Infinity;
    while(j<s.length){
        if(obj[s[j]]>0){
            obj[s[j]]--;
            count++;
        }else if(obj[s[j]]==undefined){
            obj[s[j]]=-1;
        }else{
            obj[s[j]]--;
        }
        if(count==t.length){
            while(count==t.length){
                // console.log(obj,i,j,count,maxLen);
                if(obj[s[i]]==0){
                    if(maxLen>(j-i+1)){
                        maxLen=j-i+1;
                        sIdx=i;
                    }
                    obj[s[i]]++;
                    count--;
                }else{
                    if(maxLen>(j-i+1)){
                        maxLen=j-i+1;
                        sIdx=i;
                    }
                    obj[s[i]]++; 
                }
                i++;
            }
        }
        j++;
    }
    // console.log(maxLen,sIdx);
    if(sIdx==-1)return "";
    return s.slice(sIdx,sIdx+maxLen);
};