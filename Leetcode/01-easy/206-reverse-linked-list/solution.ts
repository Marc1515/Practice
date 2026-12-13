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

function reverseList(head: ListNode | null): ListNode | null {
  let current = head;
  let previous: ListNode | null = null;

  while (current !== null) {
    const nextNode = current.next;
    current.next = previous;
    previous = current;
    current = nextNode;
  }

  return previous;
}

const head = {
  val: 1,
  next: {
    val: 2,
    next: {
      val: 3,
      next: {
        val: 4,
        next: {
          val: 5,
          next: null,
        },
      },
    },
  },
};

console.log(JSON.stringify(reverseList(head), null, 2));

export {};

/**
 * Explanation:
 * This solution reverses a singly linked list by modifying
 * the references between its existing nodes.
 *
 * A recursive ListNode interface defines the structure
 * of each node and ensures type safety.
 *
 * During each iteration, the next node is temporarily
 * stored to prevent losing access to the remaining nodes.
 *
 * The current node's next reference is changed to point
 * to the previous node, reversing the connection.
 *
 * Both references are then moved forward until all
 * nodes have been processed.
 *
 * Finally, previous is returned because it points to
 * the new head of the reversed linked list.
 *
 * Time Complexity: O(n)
 * Each node is visited exactly once, performing
 * constant-time operations during each iteration.
 *
 * Space Complexity: O(1)
 * Only a constant number of references are used.
 * No additional nodes or data structures are created.
 *
 * Note:
 * This solution modifies the original linked list
 * by reversing its existing connections.
 */
