/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

interface ListNode {
  val: number;
  next: ListNode | null;
}

function hasCycle(head: ListNode | null): boolean {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow?.next ?? null;
    fast = fast.next.next;

    if (slow === fast) return true;
  }

  return false;
}

const node1: ListNode = { val: 3, next: null };
const node2: ListNode = { val: 2, next: null };
const node3: ListNode = { val: 0, next: null };
const node4: ListNode = { val: -4, next: null };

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

export {};

/**
 * Explanation:
 * This solution uses Floyd's Cycle Detection algorithm
 * to determine whether a singly linked list contains a cycle.
 *
 * A recursive ListNode interface defines the structure
 * of each node and ensures type safety.
 *
 * Both pointers are initially set to the head of the list.
 * During each iteration, the slow pointer advances one
 * node, while the fast pointer advances two nodes.
 *
 * The loop condition ensures that fast and fast.next
 * are not null before accessing their properties.
 *
 * Optional chaining and nullish coalescing ensure
 * that the slow pointer safely handles nullable references.
 *
 * Strict equality compares the references of both pointers.
 * If they point to the same object after advancing,
 * a cycle has been detected and the function returns true.
 *
 * If the loop terminates without detecting a cycle,
 * the function returns false.
 *
 * Time Complexity: O(n)
 * The pointers detect a cycle or reach the end of
 * the linked list within a linear number of steps.
 *
 * Space Complexity: O(1)
 * Only a constant number of references are used,
 * regardless of the linked list size.
 *
 * Note:
 * The original linked list is not modified.
 */
