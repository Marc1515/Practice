/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */

var reverseList = function (head) {
  let previous = null;
  let current = head;

  while (current !== null) {
    const nextNode = current.next;
    current.next = previous;
    previous = current;
    current = nextNode;
  }

  return previous;
};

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

/**
 * Explanation:
 * This solution reverses a singly linked list by modifying
 * the references between its existing nodes.
 *
 * It initializes previous to null and current to the head
 * of the original linked list.
 *
 * During each iteration, it preserves the next node before
 * modifying the current node's next reference.
 *
 * The current node is then connected to the previous node,
 * reversing the direction of the connection.
 *
 * Both previous and current are moved forward until all
 * nodes have been processed.
 *
 * Finally, previous is returned because it points to the
 * new head of the reversed linked list.
 *
 * Time Complexity: O(n)
 * Each node is visited exactly once, performing constant-time
 * operations during each iteration.
 *
 * Space Complexity: O(1)
 * Only a constant number of references are used.
 * No additional nodes or data structures are created.
 *
 * Note:
 * This solution reverses the linked list in place,
 * modifying the original connections between nodes.
 */
