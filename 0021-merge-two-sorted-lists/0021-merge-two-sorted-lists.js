/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
var mergeTwoLists = function(list1, list2) {
    let head=new ListNode(-0);
    let h1=list1;
    let h2=list2;
    let h=head;
    while(h1&&h2){
        if(h1.val>h2.val){
            head.next=new ListNode(h2.val);
            h2=h2.next;
            head=head.next;
        }else{
            head.next=new ListNode(h1.val);
            h1=h1.next;
            head=head.next;
        }
    }
    while(h1){
        head.next=new ListNode(h1.val);
        h1=h1.next;
        head=head.next;
    }
    while(h2){
        head.next=new ListNode(h2.val);
        h2=h2.next;
        head=head.next;
    }
    // console.log(h);
    return h.next;
};