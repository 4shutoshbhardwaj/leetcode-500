/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */
var reorderList = function(head) {
    let s=head;
    let f=head;
    let count=0;
    let prevS;
    while(s&&s.next&&f&&f.next){
        prevS=s;
        s=s.next;
        count++;
        f=f.next.next;
    }
    let temp=s;
    while(temp){
        temp=temp.next;
        count++;
    }
    if(count>1){
        if(count%2==0){
            prevS.next=null;
        }else{
            prevS=s;
            s=prevS.next;
            prevS.next=null;
        }
        let curr=s;
        let next=s.next;
        let prev=null;
        while(next){
            curr.next=prev;
            prev=curr;
            curr=next;
            next=next.next;
        }
        curr.next=prev;
        let h=head;
        temp=h.next;
        // console.log(curr,h,prev);
        while(temp){
            h.next=curr;
            curr=curr.next;
            h=h.next;
            h.next=temp;
            h=h.next
            temp=temp.next;
        // console.log(curr,h);
        }
        if(curr)h.next=curr;
    }
};