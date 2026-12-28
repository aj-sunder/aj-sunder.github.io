// The catalog. Every page on the site is drawn from this file.
// README.md explains how to add a lesson, a volume, a subject or a path.

window.SITE = {
  name: 'Cutaway'
};

// Subjects, in the groups shown on the home page.
window.SUBJECTS = [
  { group: 'Build', color: '#8fd3ff', items: [
    { id: 'web', name: 'Web and networking', about: 'Addresses, HTTP and how a page loads' },
    { id: 'frontend', name: 'Frontend', about: 'Browsers, rendering and state' },
    { id: 'backend', name: 'Backend', about: 'Services, runtimes, jobs and APIs' }
  ]},
  { group: 'Design', color: '#7fe0b0', items: [
    { id: 'architecture', name: 'Architecture', about: 'Boundaries, trade-offs and decisions' },
    { id: 'scalability', name: 'Scalability', about: 'Queues, load and growth' },
    { id: 'security', name: 'Security', about: 'Threats, identity and cryptography' }
  ]},
  { group: 'Run', color: '#ff5c8a', items: [
    { id: 'cloud', name: 'Cloud and hosting', about: 'Containers, delivery and secrets' },
    { id: 'performance', name: 'Performance', about: 'Latency, caching and measurement' },
    { id: 'reliability', name: 'Reliability', about: 'Failure, recovery and retries' }
  ]},
  { group: 'Data and AI', color: '#b7a2ff', items: [
    { id: 'databases', name: 'Databases', about: 'Indexes, consistency and partitions' },
    { id: 'ai', name: 'AI engineering', about: 'Retrieval, agents and evaluation' },
    { id: 'ml', name: 'Machine learning', about: 'How models represent meaning' }
  ]}
];

// level: 1 beginner, 2 intermediate, 3 advanced.   find: extra words people might search for.
window.GUIDES = [
  { folder: 'how-the-web-works', title: 'How the web works', art: 'web',
    about: 'How a browser finds a server and displays a page, including encryption, cookies and caching.',
    lessons: [
      { at: 'w1', title: 'How a page loads', about: 'The steps between pressing Enter and seeing a page, and the error each one produces when it fails.', subjects: ['web'], level: 1, minutes: 10, find: 'request response overview network tab waterfall connection refused timed out 404' },
      { at: 'w2', title: 'Addresses and names', about: 'The parts of a URL, and how DNS turns a name into a numeric address.', subjects: ['web'], level: 1, minutes: 11, find: 'dns domain ip url records tld subdomain resolver cache ttl lookup table' },
      { at: 'w3', title: 'How data crosses a network', about: 'Packets, TCP connections, latency and bandwidth.', subjects: ['web', 'performance'], level: 1, minutes: 12, find: 'tcp latency bandwidth packets routing router routing table retransmit' },
      { at: 'w4', title: 'HTTP', about: 'Requests, methods, status codes and the three versions in use.', subjects: ['web', 'backend'], level: 1, minutes: 9, find: 'http2 http3 quic get post rest stateless 404' },
      { at: 'w5', title: 'Cryptography basics', about: 'Hashing, shared keys and public keys, with examples that run in your browser.', subjects: ['security'], level: 2, minutes: 9, find: 'encryption hash sha256 diffie hellman signatures' },
      { at: 'w6', title: 'HTTPS and certificates', about: 'How a browser and a server agree on a key, and what HTTPS leaves visible.', subjects: ['web', 'security'], level: 2, minutes: 9, find: 'tls ssl handshake certificate authority hsts' },
      { at: 'w7', title: 'How browsers render pages', about: 'How HTML and CSS become a page on screen, and what delays it.', subjects: ['frontend', 'performance'], level: 2, minutes: 8, find: 'dom css javascript render event loop main thread' },
      { at: 'w8', title: 'Cookies and state', about: 'How cookies keep you signed in, and which requests carry them.', subjects: ['web', 'frontend', 'security'], level: 1, minutes: 8, find: 'samesite httponly third-party privacy' },
      { at: 'w9', title: 'Sessions, passwords and signing in', about: 'Sessions and tokens, safe password storage, and signing in with another account.', subjects: ['security', 'backend'], level: 2, minutes: 9, find: 'jwt oauth sso login passkey bcrypt authentication' },
      { at: 'w10', title: 'How web applications are built', about: 'Where a page is built, how it fetches data, and the servers it depends on.', subjects: ['frontend', 'backend', 'web'], level: 1, minutes: 7, find: 'spa ssr api rest load balancer server rendering' },
      { at: 'w11', title: 'Caching and content delivery', about: 'How browsers and CDNs store copies of files, and how to keep the copies up to date.', subjects: ['web', 'performance', 'scalability', 'cloud'], level: 2, minutes: 8, find: 'cdn etag cache-control edge' },
      { at: 'w12', title: "The browser's security model", about: 'Origins, CORS, cross-site scripting and request forgery.', subjects: ['frontend', 'security'], level: 2, minutes: 9, find: 'xss csrf same-origin csp clickjacking' },
      { at: 'w13', title: 'Summary and review', about: 'Trace one page load from start to finish, answer the interview question in your own words, then review.', subjects: ['web'], level: 1, minutes: 8, find: 'review recap interview what happens when you type a url' }
    ]},

  { folder: 'systems', at: 'v1', title: 'Workers, memory and failure', art: 'workers',
    about: 'What happens when a worker process runs out of memory, and how a system recovers its jobs.',
    lessons: [
      { at: 'c1', title: 'How the JVM uses memory', about: 'How the heap and garbage collection work, and the ways a process can run out of memory.', subjects: ['backend', 'performance'], level: 2, minutes: 11, find: 'java heap garbage collection gc oom metaspace' },
      { at: 'c2', title: 'Errors, exceptions and thread death', about: 'Why a Java process can keep running after it has stopped doing useful work.', subjects: ['backend', 'reliability'], level: 2, minutes: 7, find: 'java jvm throwable catch thread' },
      { at: 'c3', title: 'Handling an OutOfMemoryError', about: 'What can fail once memory runs out, and the options the JVM provides.', subjects: ['backend', 'reliability'], level: 3, minutes: 8, find: 'java jvm oom exit crash' },
      { at: 'c4', title: 'How Kubernetes runs and restarts workers', about: 'Pods, exit codes, probes and restart backoff, compared across failures.', subjects: ['cloud', 'reliability'], level: 2, minutes: 9, find: 'k8s containers docker liveness readiness oomkilled' },
      { at: 'c5', title: 'Shutdown paths and graceful drain', about: 'Which code runs when a process ends, and how to finish within the time limit.', subjects: ['cloud', 'backend'], level: 2, minutes: 6, find: 'sigterm sigkill grace period deploy hooks' },
      { at: 'c6', title: 'A job queue on a database', about: 'How many workers can claim jobs without two of them taking the same one.', subjects: ['backend', 'databases'], level: 2, minutes: 7, find: 'atomic claim at least once idempotent worker polling' },
      { at: 'c7', title: 'Leases and heartbeats', about: 'How to decide that a worker has failed and give its jobs to another.', subjects: ['reliability', 'backend'], level: 3, minutes: 9, find: 'distributed systems timeout clock recovery' },
      { at: 'c8', title: 'Zombie workers and fencing tokens', about: 'How to stop a paused worker from overwriting the work of its replacement.', subjects: ['reliability', 'architecture'], level: 3, minutes: 7, find: 'distributed lock lease split brain' },
      { at: 'c9', title: 'Poison jobs, retries and blast radius', about: 'How to stop one failing job from crashing every worker that runs it.', subjects: ['reliability', 'scalability'], level: 2, minutes: 7, find: 'dead letter bulkhead attempts' },
      { at: 'c10', title: 'Parsing untrusted files', about: 'How a small upload can use up all of a worker’s memory, and how to reject it before parsing.', subjects: ['security', 'backend'], level: 2, minutes: 8, find: 'excel xlsx zip bomb streaming upload' },
      { at: 'c11', title: 'Case study: a recovery proposal', about: 'Assess a proposed fix for an incident, and find what it leaves out.', subjects: ['reliability', 'architecture'], level: 3, minutes: 7, find: 'design review incident postmortem' },
      { at: 'c12', title: 'Design review checklist', about: 'Six questions to ask about any design that deals with failure.', subjects: ['architecture', 'reliability'], level: 2, minutes: 6, find: 'design review checklist questions' }
    ]},

  { folder: 'systems', at: 'v2', title: 'Performance', art: 'latency',
    about: 'Why systems become slow, and how to measure and calculate their speed.',
    lessons: [
      { at: 'p1', title: 'Latency and percentiles', about: 'Why averages hide slow requests, and how fan-out makes slow requests more common.', subjects: ['performance'], level: 1, minutes: 6, find: 'p95 p99 percentile tail response time' },
      { at: 'p2', title: 'Queues and utilization', about: 'How waiting time increases as a system gets busier.', subjects: ['performance', 'scalability'], level: 2, minutes: 6, find: "little's law throughput capacity planning" },
      { at: 'p3', title: 'Overload, retries and backpressure', about: 'How retries can turn a brief slowdown into an outage, and how to limit load.', subjects: ['scalability', 'reliability'], level: 2, minutes: 6, find: 'rate limiting load shedding retry storm jitter' },
      { at: 'p4', title: 'Caching', about: 'How hit rate affects latency, and how to handle stale data and stampedes.', subjects: ['performance', 'scalability'], level: 2, minutes: 6, find: 'redis invalidation ttl thundering herd' },
      { at: 'p5', title: 'Databases and indexes', about: 'Indexes, the working set, the N plus one problem and pagination.', subjects: ['databases', 'performance'], level: 2, minutes: 7, find: 'sql query b-tree slow n+1 postgres mongodb' },
      { at: 'p6', title: 'The performance of AI features', about: 'How long each step of a retrieval pipeline takes, and what determines its cost.', subjects: ['ai', 'performance'], level: 2, minutes: 7, find: 'llm tokens rag inference streaming cost' },
      { at: 'p7', title: 'Measuring, SLOs and review', about: 'How to run accurate load tests, choose health metrics and set targets.', subjects: ['performance', 'reliability'], level: 2, minutes: 6, find: 'sla sli error budget monitoring observability' }
    ]},

  { folder: 'systems', at: 'v3', title: 'Architecture', art: 'architecture',
    about: 'How to divide a system into parts, share data between them and handle partial failure.',
    lessons: [
      { at: 'a1', title: 'Trade-offs in architecture', about: 'How to compare designs and record the reasons for a decision.', subjects: ['architecture'], level: 1, minutes: 6, find: 'system design adr decision record quality attributes one-way door' },
      { at: 'a2', title: 'Boundaries and availability', about: 'Where to split a system, and how each added dependency affects availability.', subjects: ['architecture', 'reliability'], level: 2, minutes: 7, find: 'system design monolith microservices modular coupling cohesion' },
      { at: 'a3', title: 'Communication between services', about: 'When to use calls or messages, and how to keep two systems consistent.', subjects: ['architecture', 'backend'], level: 2, minutes: 6, find: 'system design events kafka outbox async dual write ordering' },
      { at: 'a4', title: 'Data, consistency and tenancy', about: 'How to keep data correct across replicas, partitions and tenants.', subjects: ['databases', 'architecture', 'scalability'], level: 3, minutes: 7, find: 'system design sharding replication multi-tenant saas eventual' },
      { at: 'a5', title: 'Designing for partial failure', about: 'How timeouts, circuit breakers and bulkheads limit the effect of a slow dependency.', subjects: ['reliability', 'architecture'], level: 2, minutes: 5, find: 'system design resilience fallback rate limit' },
      { at: 'a6', title: 'Architecture for AI systems', about: 'How to design for retrieval, agents, evaluation and model routing.', subjects: ['ai', 'architecture'], level: 2, minutes: 7, find: 'system design rag llm agent evals observability' }
    ]},

  { folder: 'systems', at: 'v4', title: 'Security', art: 'security',
    about: 'Threat modeling, identity, cryptography, application security and incident response.',
    lessons: [
      { at: 's1', title: 'Threat modeling', about: 'How to find threats using data flow diagrams, trust boundaries and STRIDE.', subjects: ['security', 'architecture'], level: 1, minutes: 5, find: 'attack risk data flow' },
      { at: 's2', title: 'Identity and access', about: 'The difference between authentication and authorization, and a check that is often missed.', subjects: ['security'], level: 2, minutes: 6, find: 'sso oauth saml rbac authorization authentication idor bola least privilege' },
      { at: 's3', title: 'Secrets and cryptography', about: 'How to manage encryption keys, passwords and secrets, and prepare for quantum computers.', subjects: ['security', 'cloud'], level: 2, minutes: 7, find: 'kms envelope encryption at rest post-quantum pqc vault' },
      { at: 's4', title: 'Application security', about: 'How injection and server-side request forgery work, and how to prevent them.', subjects: ['security', 'backend'], level: 2, minutes: 6, find: 'owasp sql injection ssrf dependencies supply chain' },
      { at: 's5', title: 'Securing AI features', about: 'Prompt injection, data leaks through retrieval, and limits on agents.', subjects: ['ai', 'security'], level: 2, minutes: 6, find: 'llm jailbreak rag agent permissions' },
      { at: 's6', title: 'Vulnerabilities, detection and response', about: 'How to prioritize vulnerabilities, detect attacks and respond to incidents.', subjects: ['security', 'reliability'], level: 2, minutes: 7, find: 'cve cvss incident response patch logging soc' }
    ]},

  { folder: 'authentication', title: 'How authentication works', art: 'signin',
    about: 'How a web application decides who is making a request, from passwords to passkeys, single sign-on and sessions.',
    lessons: [
      { at: 'au1', title: 'What a sign-in proves', about: 'The three stages of every sign-in, and the three places an attacker can copy a secret from.', subjects: ['security'], level: 2, minutes: 10, find: 'authentication authenticator verifier factors enrollment credential login identity phishing overview' },
      { at: 'au2', title: 'Passwords', about: 'How a site checks a password without storing it, and how long a stolen database protects each kind of password.', subjects: ['security', 'backend'], level: 2, minutes: 14, find: 'password hashing salt pepper argon2 bcrypt scrypt pbkdf2 work factor cracking credential stuffing brute force nist login' },
      { at: 'au3', title: 'One-time codes', about: 'How an authenticator app calculates a code, what the server accepts, and why texted codes are weaker.', subjects: ['security'], level: 3, minutes: 12, find: 'otp totp hotp authenticator app sms code hmac seed 2fa magic link sim swap email verification' },
      { at: 'au4', title: 'Multi-factor authentication and phishing', about: 'What a second factor stops, how a fake site relays codes in real time, and why recovery sets the strength of an account.', subjects: ['security'], level: 3, minutes: 12, find: 'mfa 2fa two-factor phishing relay adversary in the middle push fatigue account recovery reset biometrics' },
      { at: 'au5', title: 'Passkeys and WebAuthn', about: 'How a key pair replaces the shared secret, and which checks a site must make on every passkey response.', subjects: ['security', 'frontend'], level: 3, minutes: 14, find: 'passkey webauthn fido2 fido public key challenge origin relying party rp id signature security key passwordless' },
      { at: 'au6', title: 'OAuth 2.0 and delegated access', about: 'How an application gets limited access to an API for a user, and why an access token is not a sign-in.', subjects: ['security', 'backend'], level: 3, minutes: 11, find: 'oauth oauth2 pkce authorization code access token refresh token scope bearer redirect uri state dpop authorization' },
      { at: 'au7', title: 'Single sign-on with OIDC and SAML', about: 'How an application relies on a signed statement from an identity provider, and which checks protect it.', subjects: ['security', 'architecture'], level: 3, minutes: 13, find: 'sso openid connect saml id token jwt identity provider idp federation assertion nonce audience enterprise login' },
      { at: 'au8', title: 'Sessions after sign-in', about: 'Why a copied session cookie works after the strongest sign-in, and what limits the time it stays useful.', subjects: ['security', 'web'], level: 2, minutes: 10, find: 'session cookie theft hijacking timeout logout sign out bearer token revocation reauthentication step-up' },
      { at: 'au9', title: 'Comparing the mechanisms', about: 'Each way of signing in set against five attacks, seven questions for any design, and a review quiz.', subjects: ['security', 'architecture'], level: 2, minutes: 7, find: 'authentication review comparison checklist which mfa passkey vs password summary' }
    ]},

  // A guide without a "lessons" list is a single lesson.
  { folder: 'how-embeddings-work', title: 'How embeddings work', about: 'Train a small model and see how words used in similar ways get similar numbers.', subjects: ['ml', 'ai'], level: 1, minutes: 7, find: 'vectors word2vec similarity cosine semantic' },
  { folder: 'what-embeddings-measure', title: 'What embeddings measure', about: 'Why opposites such as hot and cold have similar embeddings, and how that affects search.', subjects: ['ml', 'ai'], level: 2, minutes: 13, find: 'vectors similarity cosine semantic search negation rag' },
  { folder: 'reranking', title: 'How a reranker works', about: 'How a second model reorders search results, and which errors it cannot correct.', subjects: ['ai', 'ml'], level: 2, minutes: 10, find: 'cross-encoder retrieval rag search ranking recall' }
];

// Each step is a folder, with # and the chapter where there is one.
window.PATHS = [
  { id: 'start', name: 'New to software', about: 'Follow one web page from the address bar to the screen.',
    steps: ['how-the-web-works#w1', 'how-the-web-works#w2', 'how-the-web-works#w4', 'how-the-web-works#w7', 'how-the-web-works#w8', 'how-the-web-works#w10'] },
  { id: 'frontend', name: 'Frontend engineer', about: 'How the browser runs your code, and the security rules it applies.',
    steps: ['how-the-web-works#w4', 'how-the-web-works#w7', 'how-the-web-works#w8', 'how-the-web-works#w10', 'how-the-web-works#w11', 'how-the-web-works#w12'] },
  { id: 'backend', name: 'Backend engineer', about: 'How to build services that handle heavy load and partial failure.',
    steps: ['systems#c6', 'systems#p5', 'systems#p2', 'systems#a3', 'systems#a5', 'systems#s4'] },
  { id: 'ai', name: 'AI or ML engineer', about: 'Embeddings, reranking, and the design and security of retrieval systems.',
    steps: ['how-embeddings-work', 'what-embeddings-measure', 'reranking', 'systems#a6', 'systems#p6', 'systems#s5'] },
  { id: 'architect', name: 'Architect', about: 'How to compare designs, choose boundaries and review a system for weaknesses.',
    steps: ['systems#a1', 'systems#a2', 'systems#a4', 'systems#p3', 'systems#s1', 'systems#c12'] },
  { id: 'tpm', name: 'Technical product manager', about: 'The technical background needed to discuss designs and priorities with engineers.',
    steps: ['how-the-web-works#w1', 'systems#p1', 'systems#a1', 'systems#a6', 'systems#p7', 'systems#s1'] }
];
