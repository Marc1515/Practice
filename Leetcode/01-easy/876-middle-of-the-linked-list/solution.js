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
/* var middleNode = function (head) {
  let current = head;
  let count = 0;

  while (current !== null) {
    count++;
    current = current.next;
  }

  const middle = Math.floor(count / 2);

  current = head;

  for (let i = 0; i < middle; i++) {
    current = current.next;
  }

  return current;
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

console.log(JSON.stringify(middleNode(head), null, 2)); */

/**
 * Explanation:
 * This solution finds the middle node of a singly linked
 * list using two traversals.
 *
 * The first traversal counts the total number of nodes.
 *
 * The middle position is calculated by dividing the
 * count by two and rounding down using Math.floor().
 *
 * The current reference is reset to the original head.
 * A second traversal advances to the middle position.
 *
 * Finally, the reference to the middle node is returned.
 * If the list contains an even number of nodes, the
 * second middle node is returned.
 *
 * Time Complexity: O(n)
 * The first traversal visits n nodes, and the second
 * traversal advances approximately n / 2 positions.
 *
 * Space Complexity: O(1)
 * Only a constant number of variables are used.
 * No additional nodes or data structures are created.
 *
 * Note:
 * The original linked list is not modified.
 */

var middleNode = function (head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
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

console.log(JSON.stringify(middleNode(head), null, 2));

/**
 * Explanation:
 * This solution uses the Fast and Slow Pointers pattern
 * to find the middle node of a singly linked list.
 *
 * Both pointers are initially set to the head of the list.
 *
 * During each iteration, the slow pointer advances one
 * node, while the fast pointer advances two nodes.
 *
 * The loop continues while both fast and fast.next
 * are not null, preventing invalid property access.
 *
 * When the loop terminates, the slow pointer is at
 * the middle node because it has travelled half as
 * many positions as the fast pointer.
 *
 * If the list contains an even number of nodes,
 * the second middle node is returned.
 *
 * Time Complexity: O(n)
 * The loop performs approximately n / 2 iterations,
 * with constant-time operations during each iteration.
 *
 * Space Complexity: O(1)
 * Only two references are used, regardless of the
 * number of nodes in the linked list.
 *
 * Note:
 * The original linked list is not modified.
 */
