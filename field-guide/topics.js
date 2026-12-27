// The catalog. Every page on the site is drawn from this file.
// README.md explains how to add a lesson, a volume, a subject or a path.

window.SITE = {
  name: 'Systems Field Guide'
};

// Subjects, in the groups shown on the home page.
window.SUBJECTS = [
  { group: 'Build', items: [
    { id: 'web', name: 'Web and networking', about: 'Addresses, HTTP and the trip a page takes' },
    { id: 'frontend', name: 'Frontend', about: 'Browsers, rendering and state' },
    { id: 'backend', name: 'Backend', about: 'Services, runtimes, jobs and APIs' }
  ]},
  { group: 'Design', items: [
    { id: 'architecture', name: 'Architecture', about: 'Boundaries, trade-offs and decisions' },
    { id: 'scalability', name: 'Scalability', about: 'Queues, load and growth' },
    { id: 'security', name: 'Security', about: 'Threats, identity and cryptography' }
  ]},
  { group: 'Run', items: [
    { id: 'cloud', name: 'Cloud and hosting', about: 'Containers, delivery and secrets' },
    { id: 'performance', name: 'Performance', about: 'Latency, caching and measurement' },
    { id: 'reliability', name: 'Reliability', about: 'Failure, recovery and what survives' }
  ]},
  { group: 'Data and AI', items: [
    { id: 'databases', name: 'Databases', about: 'Indexes, consistency and partitions' },
    { id: 'ai', name: 'AI engineering', about: 'Retrieval, agents and evaluation' },
    { id: 'ml', name: 'Machine learning', about: 'How models represent meaning' }
  ]}
];

// level: 1 beginner, 2 intermediate, 3 advanced.   find: extra words people might search for.
window.GUIDES = [
  { folder: 'how-the-web-works', title: 'How the web works', art: 'web',
    about: 'From typing an address to a finished page, with the encryption, cookies and caches in between.',
    lessons: [
      { at: 'w1', title: 'The journey of a page', about: 'Every exchange that happens between pressing Enter and seeing a page.', subjects: ['web'], level: 1, minutes: 6, find: 'request response overview' },
      { at: 'w2', title: 'Addresses and names', about: 'Take a URL apart and follow a name to its numeric address.', subjects: ['web'], level: 1, minutes: 8, find: 'dns domain ip url records' },
      { at: 'w3', title: 'Moving bytes across networks', about: 'How packets become a reliable connection, and why small pages wait on distance.', subjects: ['web', 'performance'], level: 1, minutes: 9, find: 'tcp latency bandwidth packets routing' },
      { at: 'w4', title: 'HTTP, the language of the web', about: 'Requests, methods, status codes and the three versions in use.', subjects: ['web', 'backend'], level: 1, minutes: 9, find: 'http2 http3 quic get post rest stateless 404' },
      { at: 'w5', title: 'Cryptography from first principles', about: 'Try hashing, shared keys and public keys in your own browser.', subjects: ['security'], level: 2, minutes: 9, find: 'encryption hash sha256 diffie hellman signatures' },
      { at: 'w6', title: 'HTTPS and certificates', about: 'How two strangers agree on a key, and what HTTPS leaves visible.', subjects: ['web', 'security'], level: 2, minutes: 9, find: 'tls ssl handshake certificate authority hsts' },
      { at: 'w7', title: 'Inside the browser', about: 'Watch HTML become pixels, and find what holds up the first paint.', subjects: ['frontend', 'performance'], level: 2, minutes: 8, find: 'dom css javascript render event loop main thread' },
      { at: 'w8', title: 'Cookies and state', about: 'How a site remembers you, and which requests carry a cookie.', subjects: ['web', 'frontend', 'security'], level: 1, minutes: 8, find: 'samesite httponly third-party privacy' },
      { at: 'w9', title: 'Sessions, passwords and signing in', about: 'Sessions and tokens, safe password storage, and signing in with another account.', subjects: ['security', 'backend'], level: 2, minutes: 9, find: 'jwt oauth sso login passkey bcrypt authentication' },
      { at: 'w10', title: 'From websites to web applications', about: 'Where a page is built, how it fetches data, and what stands behind one address.', subjects: ['frontend', 'backend', 'web'], level: 1, minutes: 7, find: 'spa ssr api rest load balancer server rendering' },
      { at: 'w11', title: 'Caching and content delivery', about: 'Keep copies close to readers without serving them old files.', subjects: ['web', 'performance', 'scalability', 'cloud'], level: 2, minutes: 8, find: 'cdn etag cache-control edge' },
      { at: 'w12', title: "The browser's security model", about: 'Origins, CORS, cross-site scripting and request forgery.', subjects: ['frontend', 'security'], level: 2, minutes: 9, find: 'xss csrf same-origin csp clickjacking' },
      { at: 'w13', title: 'Putting it all together', about: 'Trace one page load from start to finish, then explain it back.', subjects: ['web'], level: 1, minutes: 4, find: 'review recap' }
    ]},

  { folder: 'systems-field-guide', at: 'v1', title: 'Workers, memory and failure', art: 'workers',
    about: 'One failure, followed from inside a single process to the edge of a whole fleet.',
    lessons: [
      { at: 'c1', title: 'How the JVM uses memory', about: 'Follow objects through the heap, and see the different ways a process runs out.', subjects: ['backend', 'performance'], level: 2, minutes: 11, find: 'java heap garbage collection gc oom metaspace' },
      { at: 'c2', title: 'Errors, exceptions and thread death', about: 'Why a Java process can keep running after it has stopped doing its work.', subjects: ['backend', 'reliability'], level: 2, minutes: 7, find: 'java jvm throwable catch thread' },
      { at: 'c3', title: 'Life after an OutOfMemoryError', about: 'What you can no longer trust once memory runs out, and what the JVM offers.', subjects: ['backend', 'reliability'], level: 3, minutes: 8, find: 'java jvm oom exit crash' },
      { at: 'c4', title: 'How Kubernetes runs and restarts workers', about: 'Pods, exit codes, probes and restart backoff, compared across failures.', subjects: ['cloud', 'reliability'], level: 2, minutes: 9, find: 'k8s containers docker liveness readiness oomkilled' },
      { at: 'c5', title: 'Shutdown paths and graceful drain', about: 'Which code gets to run when a process ends, and how to finish in time.', subjects: ['cloud', 'backend'], level: 2, minutes: 6, find: 'sigterm sigkill grace period deploy hooks' },
      { at: 'c6', title: 'A job queue on a database', about: 'Let many workers claim jobs without two of them taking the same one.', subjects: ['backend', 'databases'], level: 2, minutes: 7, find: 'atomic claim at least once idempotent worker polling' },
      { at: 'c7', title: 'Leases and heartbeats', about: 'Decide when a silent worker is gone and its jobs can be handed on.', subjects: ['reliability', 'backend'], level: 3, minutes: 9, find: 'distributed systems timeout clock recovery' },
      { at: 'c8', title: 'Zombie workers and fencing tokens', about: 'Stop a paused worker from overwriting the work of its replacement.', subjects: ['reliability', 'architecture'], level: 3, minutes: 7, find: 'distributed lock lease split brain' },
      { at: 'c9', title: 'Poison jobs, retries and blast radius', about: 'Keep one bad job from taking down every worker that touches it.', subjects: ['reliability', 'scalability'], level: 2, minutes: 7, find: 'dead letter bulkhead attempts' },
      { at: 'c10', title: 'Parsing untrusted files', about: 'How a small upload can use up all of a worker’s memory, and how to refuse it first.', subjects: ['security', 'backend'], level: 2, minutes: 8, find: 'excel xlsx zip bomb streaming upload' },
      { at: 'c11', title: 'Case study: a recovery proposal', about: 'Assess a realistic incident fix claim by claim, and find what it leaves out.', subjects: ['reliability', 'architecture'], level: 3, minutes: 7, find: 'design review incident postmortem' },
      { at: 'c12', title: 'A review toolkit', about: 'Six questions that expose weak spots in any design that deals with failure.', subjects: ['architecture', 'reliability'], level: 2, minutes: 6, find: 'design review checklist questions' }
    ]},

  { folder: 'systems-field-guide', at: 'v2', title: 'Performance', art: 'latency',
    about: 'Why systems become slow, and how to reason about speed with numbers.',
    lessons: [
      { at: 'p1', title: 'Latency is a distribution', about: 'Why an average hides the slow requests, and how fan-out makes them common.', subjects: ['performance'], level: 1, minutes: 6, find: 'p95 p99 percentile tail response time' },
      { at: 'p2', title: 'Queues and utilization', about: 'See waiting time climb as a system gets busier.', subjects: ['performance', 'scalability'], level: 2, minutes: 6, find: "little's law throughput capacity planning" },
      { at: 'p3', title: 'Overload, retries and backpressure', about: 'How retries turn a slow moment into an outage, and how to shed load instead.', subjects: ['scalability', 'reliability'], level: 2, minutes: 6, find: 'rate limiting load shedding retry storm jitter' },
      { at: 'p4', title: 'Caching', about: 'Work out what a hit rate is worth, then deal with stale data and stampedes.', subjects: ['performance', 'scalability'], level: 2, minutes: 6, find: 'redis invalidation ttl thundering herd' },
      { at: 'p5', title: 'Databases and indexes', about: 'Indexes, the working set, the N plus one problem and pagination.', subjects: ['databases', 'performance'], level: 2, minutes: 7, find: 'sql query b-tree slow n+1 postgres mongodb' },
      { at: 'p6', title: 'The performance of AI features', about: 'Where the time goes in a retrieval pipeline, and what drives the cost.', subjects: ['ai', 'performance'], level: 2, minutes: 7, find: 'llm tokens rag inference streaming cost' },
      { at: 'p7', title: 'Measuring, SLOs and review', about: 'Load test honestly, choose a few health signals and agree on targets.', subjects: ['performance', 'reliability'], level: 2, minutes: 6, find: 'sla sli error budget monitoring observability' }
    ]},

  { folder: 'systems-field-guide', at: 'v3', title: 'Architecture', art: 'architecture',
    about: 'Where to draw boundaries, how the parts share data, and how the whole survives a failure.',
    lessons: [
      { at: 'a1', title: 'Architecture as trade-offs', about: 'Weigh designs by what each one costs, and record why you chose.', subjects: ['architecture'], level: 1, minutes: 6, find: 'system design adr decision record quality attributes one-way door' },
      { at: 'a2', title: 'Boundaries and availability', about: 'Where to split a system, and what each added dependency does to uptime.', subjects: ['architecture', 'reliability'], level: 2, minutes: 7, find: 'system design monolith microservices modular coupling cohesion' },
      { at: 'a3', title: 'Communication between services', about: 'Choose between calls and messages, and keep two systems in step.', subjects: ['architecture', 'backend'], level: 2, minutes: 6, find: 'system design events kafka outbox async dual write ordering' },
      { at: 'a4', title: 'Data, consistency and tenancy', about: 'Keep data correct across replicas, partitions and tenants.', subjects: ['databases', 'architecture', 'scalability'], level: 3, minutes: 7, find: 'system design sharding replication multi-tenant saas eventual' },
      { at: 'a5', title: 'Designing for partial failure', about: 'Contain a slow dependency with timeouts, circuit breakers and bulkheads.', subjects: ['reliability', 'architecture'], level: 2, minutes: 5, find: 'system design resilience fallback rate limit' },
      { at: 'a6', title: 'Architecture for AI systems', about: 'Retrieval, agents, evaluation and model routing as parts of one design.', subjects: ['ai', 'architecture'], level: 2, minutes: 7, find: 'system design rag llm agent evals observability' }
    ]},

  { folder: 'systems-field-guide', at: 'v4', title: 'Security', art: 'security',
    about: 'The habits of thought that security work depends on, from first threats to incident response.',
    lessons: [
      { at: 's1', title: 'Threat modeling', about: 'Mark a system’s trust boundaries and use STRIDE to find what could go wrong.', subjects: ['security', 'architecture'], level: 1, minutes: 5, find: 'attack risk data flow' },
      { at: 's2', title: 'Identity and access', about: 'Tell signing in from having permission, and find the check that gets forgotten.', subjects: ['security'], level: 2, minutes: 6, find: 'sso oauth saml rbac authorization authentication idor bola least privilege' },
      { at: 's3', title: 'Secrets and cryptography', about: 'How well-run systems manage keys and secrets, and prepare for quantum computers.', subjects: ['security', 'cloud'], level: 2, minutes: 7, find: 'kms envelope encryption at rest post-quantum pqc vault' },
      { at: 's4', title: 'Application security', about: 'How injection and server-side request forgery work, and what stops them.', subjects: ['security', 'backend'], level: 2, minutes: 6, find: 'owasp sql injection ssrf dependencies supply chain' },
      { at: 's5', title: 'Securing AI features', about: 'Prompt injection, leaks through retrieval, and limits on what an agent may do.', subjects: ['ai', 'security'], level: 2, minutes: 6, find: 'llm jailbreak rag agent permissions' },
      { at: 's6', title: 'Vulnerabilities, detection and response', about: 'Choose what to fix first, notice an attack and respond calmly.', subjects: ['security', 'reliability'], level: 2, minutes: 7, find: 'cve cvss incident response patch logging soc' }
    ]},

  // A guide without a "lessons" list is a single lesson.
  { folder: 'how-embeddings-work', title: 'How embeddings work', about: 'Train a tiny model and watch words turn into arrows that point the same way.', subjects: ['ml', 'ai'], level: 1, minutes: 7, find: 'vectors word2vec similarity cosine semantic' },
  { folder: 'what-embeddings-measure', title: 'What embeddings measure', about: 'Why hot scores close to cold, and what that does to search.', subjects: ['ml', 'ai'], level: 2, minutes: 13, find: 'vectors similarity cosine semantic search negation rag' },
  { folder: 'reranking', title: 'How a reranker works', about: 'What a second, slower reader can fix in search results, and what it never can.', subjects: ['ai', 'ml'], level: 2, minutes: 10, find: 'cross-encoder retrieval rag search ranking recall' }
];

// Each step is a folder, with # and the chapter where there is one.
window.PATHS = [
  { id: 'start', name: 'New to software', about: 'Follow one web page from the address bar to the screen.',
    steps: ['how-the-web-works#w1', 'how-the-web-works#w2', 'how-the-web-works#w4', 'how-the-web-works#w7', 'how-the-web-works#w8', 'how-the-web-works#w10'] },
  { id: 'frontend', name: 'Frontend engineer', about: 'What the browser does with your code, and what it refuses to do.',
    steps: ['how-the-web-works#w4', 'how-the-web-works#w7', 'how-the-web-works#w8', 'how-the-web-works#w10', 'how-the-web-works#w11', 'how-the-web-works#w12'] },
  { id: 'backend', name: 'Backend engineer', about: 'Services that stay correct when work piles up and parts fail.',
    steps: ['systems-field-guide#c6', 'systems-field-guide#p5', 'systems-field-guide#p2', 'systems-field-guide#a3', 'systems-field-guide#a5', 'systems-field-guide#s4'] },
  { id: 'ai', name: 'AI or ML engineer', about: 'From a single embedding to a retrieval system you can trust in production.',
    steps: ['how-embeddings-work', 'what-embeddings-measure', 'reranking', 'systems-field-guide#a6', 'systems-field-guide#p6', 'systems-field-guide#s5'] },
  { id: 'architect', name: 'Architect', about: 'The questions to ask before a design becomes expensive to change.',
    steps: ['systems-field-guide#a1', 'systems-field-guide#a2', 'systems-field-guide#a4', 'systems-field-guide#p3', 'systems-field-guide#s1', 'systems-field-guide#c12'] },
  { id: 'tpm', name: 'Technical product manager', about: 'Enough of the machinery to ask good questions and weigh the answers.',
    steps: ['how-the-web-works#w1', 'systems-field-guide#p1', 'systems-field-guide#a1', 'systems-field-guide#a6', 'systems-field-guide#p7', 'systems-field-guide#s1'] }
];
