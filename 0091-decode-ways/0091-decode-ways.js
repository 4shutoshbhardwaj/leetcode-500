/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function(s) {
    let arr=Array(s.length).fill(-1);
    function func(n){
        if(n>s.length||s[n]==="0")return 0;
        if(n==s.length)return 1;
        if(arr[n]!=-1)return arr[n];
        let a=0;
        let b=0;
        let temp=(s[n]+s[n+1]);
        if(temp<=26){
            a=func(n+2);
        }
        if(+s[n]>0){
            b=func(n+1);
        }
        arr[n]=a+b;
        return arr[n];
    }
    return func(0);
};