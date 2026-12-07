
class Hope{
	constructor(compare){
		this.arr=[];
		this.compare=compare;
	}

	push(num){
		this.arr.push(num);
		let i=this.arr.length-1;

		while(i>0){
			let p=Math.floor((i-1)/2);

			if(this.compare(this.arr[p],this.arr[i]))break;

			[this.arr[p],this.arr[i]]=[this.arr[i],this.arr[p]];
			i=p;
		}
	}

	pop(){
		if(this.arr.length===0)return null;
		if(this.arr.length===1)return this.arr.pop();

		let top=this.arr[0];
		this.arr[0]=this.arr.pop();

		let i=0;

		while(true){
			let l=2*i+1;
			let r=2*i+2;
			let best=i;

			if(l<this.arr.length&&this.compare(this.arr[l],this.arr[best])){
				best=l;
			}

			if(r<this.arr.length&&this.compare(this.arr[r],this.arr[best])){
				best=r;
			}

			if(best===i)break;

			[this.arr[i],this.arr[best]]=[this.arr[best],this.arr[i]];
			i=best;
		}

		return top;
	}

	peek(){
		return this.arr[0];
	}

	size(){
		return this.arr.length;
	}
}

var MedianFinder=function(){
	this.small=new Hope((a,b)=>a>=b);
	this.large=new Hope((a,b)=>a<=b);
};

MedianFinder.prototype.addNum=function(num){
	if(this.small.size()===0||num<=this.small.peek()){
		this.small.push(num);
	}else{
		this.large.push(num);
	}

	if(this.small.size()>this.large.size()+1){
		this.large.push(this.small.pop());
	}else if(this.large.size()>this.small.size()){
		this.small.push(this.large.pop());
	}
};

MedianFinder.prototype.findMedian=function(){
	if(this.small.size()>this.large.size()){
		return this.small.peek();
	}

	return (this.small.peek()+this.large.peek())/2;
};
