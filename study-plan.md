# Interview Study Plan — NYC Senior / Lead SWE

**Window:** 10 weeks, Mon Dec 1 2026 → Sun Feb 8 2027, then maintenance while interviewing.
**Budget:** about 9 hrs/week alongside the full-time job. Weeknights: 4 × 1 hr. Weekend: one 4–5 hr block.
**Target level:** senior / lead / staff IC. At this level system design and behavioral rounds usually decide the level and the offer. Coding gets you through the screen. So the plan starts with coding and moves toward design.
**Interview language:** Java. You write it every day, and finance firms probe Java depth anyway. Pick one language and stick to it.

**Applying alongside:** start sending applications in **week 6 (mid-Jan)**. Screens would then land in late Jan and onsites in Feb–Mar, around the move. Apply to lower-priority companies first and save the top picks for weeks 8–10.

---

## Weekly time split

| Phase | Weeks | Coding | System design | Fundamentals / depth | Behavioral | Mocks |
|---|---|---|---|---|---|---|
| 1. Foundations | 1–4 | 5 h | 2 h | 1.5 h | 0.5 h | — |
| 2. Design-heavy | 5–8 | 3.5 h | 3.5 h | 1 h | 0.5 h | 0.5–1 h |
| 3. Simulate | 9–10 | 2.5 h | 2.5 h | 0.5 h | 1.5 h | 2 h |

---

## 1. Coding (DS&A)

**Route (checked on neetcode.io, Nov 28 2026):**
- Use the **NeetCode Roadmap** (neetcode.io/roadmap). It's a tree of 18 topics in learning order, and each topic opens its problem list.
- Set the list selector to **NeetCode 150** (28 easy, 101 medium, 21 hard). The other options are Blind 75, NeetCode 250 and NeetCode All.
- In each topic, **do the Blind 75 problems first**, then the rest of that topic's 150 problems if the week allows. At about 9 hrs/week you'll likely get through all of Blind 75 and roughly two-thirds of the 150. That's enough for senior loops. Don't try to finish the 250.
- Watch NeetCode's explanation video (free on YouTube) only after a real attempt.
- **Core Skills** list (Practice tab): 20 "implement it yourself" problems, such as a hash table, heap, union-find, merge/quick sort, Dijkstra, Prim, Kruskal and knapsack. Only 4 are free. These are good preparation for practical rounds.
- Weeks 9–10: switch to company-tagged problems for your actual targets.

**Free vs Pro:** the roadmap, the 150 list and the videos are free. Pro adds the in-browser editor with solutions in 8 languages including Java, company-tagged problems for 100+ companies, the Core Skills list and courses. The listed price was $95.20 for one year (normally $199) or $207.90 lifetime, in a Black Friday sale ending around Nov 30. It's optional: the free tier plus LeetCode covers this plan. Company tags are the most useful Pro feature, and only for weeks 9–10.

**Goal by week 10:** solve a medium in about 25 minutes, talking through it, with a clean first pass and your own test cases. Hards are optional: only big tech and trading firms ask them regularly.

**How to do each problem**
1. Set a 25-minute timer. Say the approach out loud before writing code.
2. If you're stuck at 25 minutes, read the solution, then close it and write it again from memory.
3. Log every problem: one line on the pattern and the trick. Re-solve anything you missed after 3 days and again after 7.
4. Always state time and space complexity, and name the edge cases you'd test.

Weekly topics follow the roadmap order:

| Week | Roadmap topics | Target |
|---|---|---|
| 1 | Arrays & hashing, two pointers, stack | 12–15 problems |
| 2 | Binary search, sliding window, linked list | 12–15 |
| 3 | Trees, tries | 12–15 |
| 4 | Heap / priority queue, backtracking | 12 |
| 5 | Graphs | 10–12 |
| 6 | 1-D DP, intervals, greedy | 12 |
| 7 | Advanced graphs, 2-D DP | 10 |
| 8 | Bit manipulation, math & geometry (light), plus mixed timed sets: 2 unseen problems in 50 min | 8 |
| 9–10 | Company-tagged problems, re-solve missed ones | 6–8/wk |

### Algorithm concepts to review

Each topic lists what to know cold before doing that week's problems. Check a topic off when you can explain each item and write its template from memory.

**Foundations (week 1, then keep using):**
- [ ] Big-O for common operations. Amortized cost (dynamic array growth). Recursion stack space.
- [ ] Java toolkit:
  - `HashMap.getOrDefault` / `merge`
  - `ArrayDeque` as both stack and queue (not `Stack`)
  - `PriorityQueue` with a comparator
  - `TreeMap` `floorKey` / `ceilingKey`
  - `Arrays.sort` with a lambda, `StringBuilder`, `char[]` counting arrays (`c - 'a'`)
- [ ] Java pitfalls:
  - `int` overflow: use `long`, and compute midpoints as `lo + (hi - lo) / 2`
  - Comparing `Integer` objects with `==`
  - `>>>` vs `>>`

| Topic | Concepts |
|---|---|
| Arrays & hashing | [ ] Frequency counting with a map or `int[26]` · [ ] Prefix sums and prefix products · [ ] Bucket sort for top-K frequent · [ ] Set-based O(n) tricks (longest consecutive sequence) |
| Two pointers | [ ] Opposite ends on sorted input · [ ] Skipping duplicates (3Sum) · [ ] Container / trapping-water reasoning |
| Stack | [ ] Bracket matching · [ ] Monotonic stack for next greater / smaller (daily temperatures, largest rectangle) · [ ] Min stack · [ ] Expression evaluation |
| Binary search | [ ] Loop invariants and off-by-one (`lo <= hi` vs `lo < hi`) · [ ] Lower and upper bound · [ ] Rotated sorted array · [ ] Binary search on the answer (Koko eating bananas, ship capacity) |
| Sliding window | [ ] Fixed vs variable window · [ ] The expand-right / shrink-left invariant · [ ] Counts map with a "matches" counter · [ ] Monotonic deque for the window maximum |
| Linked list | [ ] Dummy head · [ ] In-place reversal (whole list and in k-groups) · [ ] Fast/slow pointers (cycle, middle) · [ ] Merging lists · [ ] LRU cache = hash map + doubly linked list |
| Trees | [ ] DFS that returns values up vs passes state down · [ ] BFS level order with a queue · [ ] BST property and in-order traversal · [ ] Lowest common ancestor · [ ] Diameter / max path sum pattern · [ ] Serialize / deserialize · [ ] Build a tree from traversals |
| Tries | [ ] Insert, search and prefix search with a node array or map · [ ] Trie + backtracking (Word Search II) |
| Heap | [ ] Top-K with a size-K heap · [ ] Two heaps for a running median · [ ] K-way merge · [ ] Scheduling with heap + queue (task scheduler) |
| Backtracking | [ ] Choose, explore, unchoose template · [ ] Subsets, permutations, combinations · [ ] Sort, then skip duplicates · [ ] Pruning · [ ] Grid search with in-place visited marks |
| Graphs | [ ] Build an adjacency list from edges · [ ] DFS/BFS on grids (islands) · [ ] Multi-source BFS (rotting oranges) · [ ] Topological sort with Kahn's algorithm, plus cycle detection · [ ] Union-find with path compression and union by rank · [ ] Clone graph |
| Advanced graphs | [ ] Dijkstra with a priority queue · [ ] Bellman-Ford / BFS with a step limit (cheapest flights within K stops) · [ ] MST with Prim and Kruskal · [ ] Eulerian path awareness (reconstruct itinerary) |
| 1-D DP | [ ] Define state → recurrence → base case · [ ] Top-down memo → bottom-up → O(1) space · [ ] Climbing stairs / house robber · [ ] Coin change · [ ] Longest increasing subsequence (O(n²), and know O(n log n) exists) · [ ] Word break · [ ] Palindromic substrings (expand around center) |
| Intervals | [ ] Sort by start, then merge · [ ] Insert interval · [ ] Meeting rooms with a heap or sweep line · [ ] Minimum removals to stop overlaps (sort by end) |
| Greedy | [ ] When greedy is valid (exchange argument) · [ ] Kadane's maximum subarray · [ ] Jump game · [ ] Gas station · [ ] Partition labels |
| 2-D DP | [ ] Grid paths · [ ] LCS and edit distance tables · [ ] 0/1 vs unbounded knapsack · [ ] Recognize interval DP (burst balloons) and skip it unless targeting big tech or trading firms |
| Bit manipulation | [ ] XOR to cancel pairs · [ ] `n & (n - 1)` · [ ] Counting bits · [ ] Masks and shifts · [ ] Sum without `+` (Java masking) |
| Math & geometry | [ ] Rotate matrix / spiral order · [ ] Set-matrix-zeroes in O(1) space · [ ] Fast power · [ ] Overflow-safe arithmetic · [ ] Multiplying digit strings |
| Sorting (Core Skills) | [ ] Write merge sort and quicksort from scratch · [ ] Know which sorts are stable · [ ] Quickselect for the k-th element |

**Practical / startup-style coding** (from week 5, about 1 hr every other week): build a small, working thing in 60–90 minutes, such as an LRU cache, a rate limiter, an in-memory key-value store with TTL, a JSON-ish parser, or a REST endpoint with pagination plus tests. Startups and media/adtech firms ask for this more than LeetCode.

---

## 2. System design

**At senior level the interviewer is checking that you:** drive the conversation, work out requirements and scale, make trade-offs out loud, go deep on one or two parts, and talk about failure modes and operations.

**Framework to rehearse (45 min):**
- Requirements, functional and non-functional (5 min)
- Rough numbers: QPS, storage, read/write ratio (3 min)
- API and data model (7 min)
- High-level diagram (10 min)
- Deep dives on the hard parts (15 min)
- Bottlenecks, failure modes and monitoring (5 min)

**Core concepts (weeks 1–4, about 2 hrs/week of reading)**
- Weeks 1–2: scaling basics. Load balancers, caching (cache-aside, write-through, invalidation), CDNs, replication, sharding / consistent hashing, SQL vs NoSQL.
- Week 3: consistency. CAP and PACELC, quorum, leader election, idempotency, exactly-once vs at-least-once delivery.
- Week 4: async and streaming. Queues vs logs, Kafka partitions and consumer groups, backpressure, outbox / CDC, sagas.

**Practice problems (weeks 5–10, 2 per week).** Draw each one on paper or Excalidraw against a timer, then compare with a reference answer.

| Week | Problem built on your own work | Classic problem |
|---|---|---|
| 5 | Search over a large media catalog (indexing, relevance, nested docs) | URL shortener (warm-up), rate limiter |
| 6 | Event-driven index refresh / CDC pipeline | News feed / timeline |
| 7 | Federated GraphQL API gateway | Chat / real-time messaging (you have a WebSocket project to point to) |
| 8 | Auth: SSO, token exchange, service-to-service credentials | Notification system |
| 9 | Zero-downtime data migration | Ad-click aggregation or a metrics pipeline (common at NYC adtech and media firms) |
| 10 | Whatever your target companies build | Top-K / leaderboard, or a payment ledger (fintech) |

The "your own work" column is your edge: you can answer follow-up questions from real experience. Keep internal system names out of it and describe systems by what they do.

**Resources:** *System Design Interview* Vol. 1 and 2 (Alex Xu); Hello Interview's free write-ups; *Designing Data-Intensive Applications* chapters 3, 5, 6, 7 and 11 for depth.

---

## 3. Technical depth and fundamentals

Senior loops often include a round on a past project ("walk me through something you built") plus questions on your main stack. Finance firms push harder on this.

**Project deep dives (weeks 1–3, before anything else in this section).** For each of these, be able to draw the architecture from memory and answer "why this and not X", "what broke" and "what would you change":
- The inventory search platform (4 source systems, GraphQL, OpenSearch)
- Outbox → Kafka incremental indexing, and the about 2.5M-row backfill
- The three-phase split/join index migration
- The MCP server: OIDC token exchange, group-based tool authorization, credential forwarding
- Horse Race: Durable Objects per room, server-side rules, hidden-information design

**Stack topics (weeks 4–8, about 1 hr/week, one topic per week):**
- Java concurrency: the memory model, `synchronized` vs locks, `volatile`, `ConcurrentHashMap`, executors, `CompletableFuture`, virtual threads. Be ready to write a thread-safe bounded queue or producer/consumer.
- JVM: heap and garbage collection basics, common causes of memory leaks, what you'd look at in a latency spike.
- Databases: indexes (B-tree vs LSM), transaction isolation levels, query plans, N+1 queries. Also how OpenSearch inverted indexes and scoring work.
- Kafka: ordering guarantees, partition keys, consumer rebalancing, delivery semantics, handling poison messages.
- Spring / web: dependency injection, transaction boundaries, how a request flows through Spring. HTTP caching, REST vs GraphQL trade-offs.
- Kubernetes and operations: deployments, probes, autoscaling, how you'd debug a pod in CrashLoopBackOff.

**Trading firms only** (if any end up on the list): probability and expected value (*Heard on the Street*, *Fifty Challenging Problems in Probability*), plus bit manipulation and low-latency basics.

---

## 4. Behavioral

**Weeks 1–8:** draft one STAR story per week, 30 min each. Keep each to about 2 minutes spoken, and use exact numbers.

| # | Story | Covers |
|---|---|---|
| 1 | Leading the 10-person team across 3 projects as tech lead | Leadership without authority, prioritization |
| 2 | Three-phase zero-downtime index migration | Planning, risk, careful execution |
| 3 | Building the search platform from scratch | Ownership, ambiguity |
| 4 | Outbox → Kafka per-asset updates replacing full reindexing | Technical trade-offs, impact |
| 5 | Taking the credentialing service to production | Shipping end to end |
| 6 | Spring Boot upgrade, test gates and CVE fixes | Raising the bar, influence |
| 7 | A disagreement or conflict (pick a real one) | Conflict, communication |
| 8 | A mistake or failure | Self-awareness, what you learned |

Stories 7 and 8 have nothing in `profile.md` to build on yet. Tell me about real situations and I'll write them up.

**Weeks 9–10:** record yourself answering the stories, and practice these short answers:
- "Tell me about yourself" in 90 seconds: *"I've spent the last three years on Apple's Media & Entertainment Services engineering team, working through Fincons…"*
- "Why NYC / why now": the March 2027 move.
- "Why this company"
- "What do you want in your next role": senior or lead IC, hands-on.

---

## 5. Mock interviews

- **From week 5:** one mock every week or two. Alternate coding and system design.
- **Weeks 9–10:** two or three full mocks per week, including at least one done as a full back-to-back loop.
- **Options:** interviewing.io (paid, includes senior system design interviewers), Pramp / Exponent peer mocks (free), or a friend or colleague who interviews people.
- After each mock, write down the one thing you'd fix, and practice it before the next mock.

---

## 6. When a real interview is scheduled

Switch to the company-specific track and run `interview-prep.md` in that application's folder:
- **Big tech:** more LeetCode company-tagged problems; standard system design.
- **Finance / fintech:** Java and concurrency depth, CS fundamentals, maybe probability.
- **Media / adtech / e-commerce:** pipeline and API design. Lead with the search and Kafka work.
- **Startups:** take-homes and pair programming, product sense, breadth. Practice the "build a small thing" exercises.

---

## Checklist

- [ ] Wk 1 — arrays/hashing, two pointers, stack (12–15) · scaling basics · deep dive: search platform · story 1
- [ ] Wk 2 — binary search, sliding window, linked list (12–15) · caching & sharding · deep dive: outbox/Kafka + backfill · story 2
- [ ] Wk 3 — trees, tries (12–15) · consistency · deep dives: migration, MCP auth, Horse Race · story 3
- [ ] Wk 4 — heap, backtracking (12) · async/streaming · Java concurrency · story 4
- [ ] Wk 5 — graphs (10–12) · design: media search + rate limiter · JVM · first mock · story 5
- [ ] Wk 6 — 1-D DP, intervals, greedy (12) · design: CDC pipeline + news feed · databases · **start applying** · story 6
- [ ] Wk 7 — advanced graphs, 2-D DP (10) · design: GraphQL gateway + chat · Kafka · mock · story 7
- [ ] Wk 8 — bit manipulation, math, mixed timed sets (8) · design: auth + notifications · Spring/K8s · story 8
- [ ] Wk 9 — company-tagged problems · design: migration + ad-click · 2–3 mocks · record stories
- [ ] Wk 10 — company-tagged problems · design: target-company problems · 2–3 mocks · polish short answers
