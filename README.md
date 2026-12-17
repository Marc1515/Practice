# Programming Practice

A personal learning repository focused on strengthening problem-solving skills, software development fundamentals, and practical JavaScript and TypeScript knowledge through hands-on exercises.

## What I practice

- JavaScript: core logic, array and string methods, data transformation, algorithmic patterns, promises, async/await and HTTP requests.
- TypeScript: type safety, generics, interfaces, utility types, narrowing and asynchronous APIs.
- React: components, props, local state, controlled forms, effects, custom hooks, refs, memoization, reducers and Context API.
- Testing: unit testing fundamentals with Vitest.
- Data structures and algorithms: LeetCode problems with JavaScript and TypeScript implementations.

## Repository structure

| Directory | Contents |
|---|---|
| [Javascript](Javascript/) | Language fundamentals, data transformation and asynchronous programming |
| [TypeScript](TypeScript/) | Type system and practical modeling exercises |
| [React](React/) | React and TypeScript exercises in a Vite laboratory |
| [Testing](Testing/) | Unit testing exercises using Vitest |
| [Leetcode](Leetcode/) | Algorithm problems and complexity explanations |
| [Codewars](Codewars/) | Additional coding challenge notes |

## Algorithm practice

As of December 17, 2026, the repository contains JavaScript and TypeScript solutions for **35 LeetCode problems**: 27 Easy and 8 Medium.

Patterns explored include hash maps, frequency counting, sets, stacks, binary search, two pointers, fixed-size and variable-size sliding windows, linked lists, recursion and memoization.

Selected examples:

| Problem | Approach |
|---|---|
| [Two Sum](Leetcode/01-easy/001-two-sum/) | Hash Map |
| [Reverse Linked List](Leetcode/01-easy/206-reverse-linked-list/) | Iterative pointer manipulation |
| [Longest Substring Without Repeating Characters](Leetcode/02-medium/003-longest-substring-without-repeating-characters/) | Sliding Window + Set |
| [Minimum Size Subarray Sum](Leetcode/02-medium/209-minimum-size-subarray-sum/) | Variable-size Sliding Window |
| [Fruit Into Baskets](Leetcode/02-medium/904-fruit-into-baskets/) | Sliding Window + frequency Map |

The aim is to understand why each approach works, consider edge cases, and document time and space complexity. Some exercises preserve alternative approaches for comparison.

## Running exercises

Install the root development dependencies:

```bash
npm ci
```

Run individual JavaScript and TypeScript exercises:

```bash
node Leetcode/01-easy/001-two-sum/solution.js
npx tsx Leetcode/01-easy/001-two-sum/solution.ts
```

Run the unit tests:

```bash
npm run test:run
```

To explore the React laboratory:

```bash
cd React/laboratorio-react
npm ci
npm run dev
```

This is an evolving practice repository rather than a production application. The presence of a solution does not imply exhaustive testing or verified acceptance on an external coding platform.

## Learning notes

The detailed learning records and roadmap are maintained in Spanish:

- [Overall progress](PROGRESO_PRACTICE.md)
- [Full-stack roadmap](ROADMAP_FULLSTACK.md)
- [Algorithm practice log](Leetcode/README.md)
