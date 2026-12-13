interface ListNode {
  val: number;
  next: ListNode | null;
}

function middleNode(head: ListNode | null): ListNode | null {
  let slow: ListNode | null = head;
  let fast: ListNode | null = head;

  while (fast !== null && fast.next !== null) {
    slow = slow?.next ?? null;
    fast = fast.next.next;
  }

  return slow;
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

console.log(JSON.stringify(middleNode(head), null, 2));
export {};

/**
 * Explanation:
 * This solution uses the Fast and Slow Pointers pattern
 * to find the middle node of a singly linked list.
 *
 * Both references are initialized to the head of the list.
 *
 * During each iteration, the slow pointer advances one
 * node, while the fast pointer advances two nodes.
 *
 * The loop condition ensures that both fast and fast.next
 * are not null before advancing.
 *
 * When the loop terminates, the slow pointer references
 * the middle node of the linked list.
 *
 * If the list contains an even number of nodes,
 * the second middle node is returned.
 *
 * Time Complexity: O(n)
 * The loop performs approximately n / 2 iterations,
 * with constant-time operations during each iteration.
 *
 * Space Complexity: O(1)
 * Only a constant number of references are used,
 * regardless of the linked list size.
 *
 * Note:
 * The original linked list is not modified.
 */
