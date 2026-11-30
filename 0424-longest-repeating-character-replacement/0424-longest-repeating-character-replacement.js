/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function(s, k) {
    let obj={};
    let j=0;
    let i=0;
    let max=0;
    let res=0;
    while(j<s.length){
        if(obj[s[j]]==undefined){
            obj[s[j]]=1;
        }else{
            obj[s[j]]++;
        }
        if(obj[s[j]]>max){
            max=obj[s[j]];
        }
        if((((j-i)+1)-max)>k){
            while((((j-i)+1)-max)>k){
                obj[s[i]]--;
                i++;
            }
            for(let k in obj){
                if(max<obj[k]){
                    max=obj[k];
                }
            }
        }
        res=j-i+1;
        // console.log(obj,i,j,max,res);
        j++;
    }
    // console.log(res);
    return res;
};