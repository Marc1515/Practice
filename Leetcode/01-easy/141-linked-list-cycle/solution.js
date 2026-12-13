/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function (head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) return true;
  }

  return false;
};

const node1 = { val: 3, next: null };
const node2 = { val: 2, next: null };
const node3 = { val: 0, next: null };
const node4 = { val: -4, next: null };

node1.next = node2;
node2.next = node3;
node3.next = node4;
node4.next = node2;

const head = {
  val: 1,
  next: {
    val: 2,
    next: {
      val: 3,
      next: {
        val: 4,
        next: null,
      },
    },
  },
};

console.log(hasCycle(head)); // false

console.log(hasCycle(node1)); // true
