# Engineering publication plan

The first series explores seat contention, catalogue reads and payment holds. Follow with service boundaries, database coordination, event processing and interface state. The outline index below is organized by editorial order.

Further subjects grounded in the project notes include preserving vehicle fitment across feed updates, recomputing order status after a partial rejection, validating bulk freight manifests against manual entry rules, and rendering structured hotel suggestions when a listing changes. Verify project-specific claims before publication.


## 1. Prevent double booking with PostgreSQL transactions

- **SEO title** — Prevent double booking with PostgreSQL transactions | Pavandeep Kumar
- **Canonical path** — /blog/prevent-double-booking-postgresql/
- **Primary keyword** — prevent double booking PostgreSQL
- **Secondary keywords** — PostgreSQL, Concurrency, Passenger A, Last seat, Passenger B
- **Reader intent** — Reserve a final seat safely
- **Context** — mitgo · Database Engineering
- **Description** — Run two bookings against the last seat. See how a conditional update, a transaction and a unique request ID keep the seat count consistent.
- **Outline** — The last seat is a write problem → Model the invariant → Claim capacity in one statement → What the waiting passenger sees → Test the failure boundary → Frequently asked questions
- **Internal links** — /blog/concurrent-postgresql-updates/, /blog/appointment-booking-system/, /projects/mitgo/
- **Reference** — [Technical documentation](https://www.postgresql.org/docs/current/transaction-iso.html)

## 2. Faster PostgreSQL reads with denormalization and Redis

- **SEO title** — Faster PostgreSQL reads with denormalization and Redis | Pavandeep Kumar
- **Canonical path** — /blog/postgresql-denormalization-redis/
- **Primary keyword** — PostgreSQL query optimization
- **Secondary keywords** — PostgreSQL, Redis, Catalogue API, Redis, PostgreSQL
- **Reader intent** — Diagnose a slow catalogue
- **Context** — netparts · Database Engineering
- **Description** — Trace a parts search from a normalized join to a read model and a Redis cache. Compare work per request and test a stale price.
- **Outline** — What a parts listing really needs → Measure a useful baseline → Build a read model when the join dominates → Put a boundary around the cache → Verify stale reads and outages → Frequently asked questions
- **Internal links** — /blog/redis-cache-invalidation/, /blog/postgresql-indexing-explain-analyze/, /projects/netparts/
- **Reference** — [Technical documentation](https://www.postgresql.org/docs/current/using-explain.html)

## 3. Stripe authorization vs capture for a delayed order

- **SEO title** — Stripe authorization vs capture for a delayed order | Pavandeep Kumar
- **Canonical path** — /blog/stripe-authorization-vs-capture/
- **Primary keyword** — Stripe authorization vs capture
- **Secondary keywords** — Stripe, Payments, Checkout, Card hold, Capture
- **Reader intent** — Choose when to charge
- **Context** — Standalone educational example · Payment Engineering
- **Description** — Follow a manual-capture PaymentIntent through authorization, confirmation and cancellation. Explore a hold that expires before fulfillment.
- **Outline** — A customer agrees before the seller does → Create a payment attempt → Make one decision per hold → When a decision arrives late → Test the timeline → Frequently asked questions
- **Internal links** — /blog/stripe-connect-marketplace/, /blog/distributed-payment-failures/
- **Reference** — [Technical documentation](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method)

## 4. NestJS microservices with gRPC and Redis

- **SEO title** — NestJS microservices with gRPC and Redis | Pavandeep Kumar
- **Canonical path** — /blog/nestjs-grpc-redis/
- **Primary keyword** — NestJS gRPC microservices
- **Secondary keywords** — NestJS, gRPC, Redis, Gateway, Ride service, Redis
- **Reader intent** — Design a service contract
- **Context** — mitgo · Microservices
- **Description** — Separate a ride lookup from a reservation. Define a gRPC contract and decide when a cached Redis response is safe to use.
- **Outline** — Separate the read from the command. Define a protobuf message with a ride ID and an explicit revision. Bind the query to a NestJS handler. Send reservations to a separate command that checks current capacity in a transaction. Test with the scenario “Use a stale summary”.
- **Internal links** — /blog/grpc-vs-rest-microservices/, /blog/ride-sharing-system-design/, /projects/mitgo/
- **Reference** — [Technical documentation](https://docs.nestjs.com/microservices/grpc)

## 5. Real-time GPS tracking with Socket.IO

- **SEO title** — Real-time GPS tracking with Socket.IO | Pavandeep Kumar
- **Canonical path** — /blog/socket-io-gps-tracking/
- **Primary keyword** — Socket.IO GPS tracking
- **Secondary keywords** — Socket.IO, Realtime, GPS device, Socket.IO, Live map
- **Reader intent** — Recover missing map updates
- **Context** — dtep · Real-Time Systems
- **Description** — Keep a live map from jumping backwards. Pair position sequence numbers with a snapshot when a tracking client reconnects.
- **Outline** — Give each position a durable order. Assign a sequence number per tracked journey on the server. Join a room after checking access. Render the latest accepted position. Test with the scenario “Skip a position”.
- **Internal links** — /blog/ride-sharing-system-design/, /blog/stream-ai-responses-sse/, /projects/dtep/
- **Reference** — [Technical documentation](https://socket.io/docs/v4/delivery-guarantees/)

## 6. Idempotent webhooks in NestJS

- **SEO title** — Idempotent webhooks in NestJS | Pavandeep Kumar
- **Canonical path** — /blog/idempotent-nestjs-webhooks/
- **Primary keyword** — idempotent webhooks NestJS
- **Secondary keywords** — NestJS, Webhooks, PostgreSQL, Provider, NestJS, Ledger
- **Reader intent** — Handle duplicate delivery
- **Context** — aunest · Backend Engineering
- **Description** — Compare event deduplication with payment deduplication. Use one database transaction to make retries safe after a lost response.
- **Outline** — Use two identities for two different jobs. Verify the provider signature on the original bytes before interpreting the payload. Add a unique receipt key for the provider account and event ID. Make the balance update depend on a row returned by the insert. Test with the scenario “Repeat delivery”.
- **Internal links** — /blog/razorpay-webhook-verification/, /blog/distributed-payment-failures/, /projects/aunest/
- **Reference** — [Technical documentation](https://docs.stripe.com/webhooks)

## 7. Role-based access control in NestJS

- **SEO title** — Role-based access control in NestJS | Pavandeep Kumar
- **Canonical path** — /blog/nestjs-role-based-access-control/
- **Primary keyword** — NestJS role based access control
- **Secondary keywords** — NestJS, Authorization, Operator, Role guard, Order scope
- **Reader intent** — Enforce access by role and resource
- **Context** — dtep · Backend Engineering
- **Description** — Protect a dispatch endpoint with a role guard and an ownership check. Test the gap between holding a role and accessing a specific order.
- **Outline** — Place a guard at each boundary. Authenticate first. Resolve the terminal from the principal and bind it to the update. Record the actor, decision and order identifier in an access-controlled audit trail. Test with the scenario “Switch terminal”.
- **Internal links** — /blog/multi-tenant-saas-postgresql/, /blog/order-state-machine/, /projects/dtep/
- **Reference** — [Technical documentation](https://docs.nestjs.com/security/authorization)

## 8. Building an AI agent with Google ADK tools

- **SEO title** — Building an AI agent with Google ADK tools | Pavandeep Kumar
- **Canonical path** — /blog/google-adk-tool-calling/
- **Primary keyword** — Google ADK function tools
- **Secondary keywords** — Google ADK, AI, Question, ADK tool, Room records
- **Reader intent** — Connect an agent to trusted data
- **Context** — travel-buddy · AI Engineering
- **Description** — Design a room lookup tool for an AI concierge. Constrain its inputs and handle unavailable inventory without inventing prices.
- **Outline** — Make the tool answer a narrow question. Expose one lookup with typed dates and a listing identifier. Return an explicit status and a price in minor units with its currency and quote ID. Validate tool output before building the room card. Test with the scenario “Remove inventory”.
- **Internal links** — /blog/stream-ai-responses-sse/, /blog/postgresql-geolocation-search/, /projects/travel-buddy/
- **Reference** — [Technical documentation](https://google.github.io/adk-docs/tools-custom/function-tools/)

## 9. Stream large JSON files in Node.js

- **SEO title** — Stream large JSON files in Node.js | Pavandeep Kumar
- **Canonical path** — /blog/nodejs-large-json-streams/
- **Primary keyword** — Node.js stream large JSON
- **Secondary keywords** — Node.js, Streams, Feed, Line reader, Batch write
- **Reader intent** — Import a large supplier file
- **Context** — netparts · Backend Engineering
- **Description** — Read NDJSON incrementally, limit outstanding writes and recover from malformed catalogue rows without skipping valid data.
- **Outline** — Choose a record boundary first. Agree on NDJSON, where each nonempty line contains a JSON value. Use a line reader with a fixed batch limit. Commit each batch with a checkpoint keyed by feed revision and row identity. Test with the scenario “Add one record”.
- **Internal links** — /blog/nestjs-bullmq-background-jobs/, /blog/postgresql-indexing-explain-analyze/, /projects/netparts/
- **Reference** — [Technical documentation](https://nodejs.org/api/stream.html)

## 10. Reliable order state machines in PostgreSQL

- **SEO title** — Reliable order state machines in PostgreSQL | Pavandeep Kumar
- **Canonical path** — /blog/order-state-machine/
- **Primary keyword** — order state machine design
- **Secondary keywords** — PostgreSQL, Workflows, Request, State guard, Audit log
- **Reader intent** — Prevent invalid order transitions
- **Context** — dtep · System Design
- **Description** — Model a dispatch decision as a conditional transition. Resolve racing cancellation requests and record who changed an order.
- **Outline** — Turn a command into a guarded transition. Write a small transition table. Check the role and scope, then update only an order still in the expected state. Append transition history and a pending notification in the same transaction. Test with the scenario “Cancel concurrently”.
- **Internal links** — /blog/concurrent-postgresql-updates/, /blog/transactional-outbox-notifications/, /projects/dtep/
- **Reference** — [Technical documentation](https://www.postgresql.org/docs/current/sql-update.html)

## 11. Multi-tenant SaaS with PostgreSQL row security

- **SEO title** — Multi-tenant SaaS with PostgreSQL row security | Pavandeep Kumar
- **Canonical path** — /blog/multi-tenant-saas-postgresql/
- **Primary keyword** — multi tenant SaaS architecture
- **Secondary keywords** — PostgreSQL, Authorization, Salon user, Tenant scope, Appointments
- **Reader intent** — Isolate tenant data
- **Context** — naibeau · System Design
- **Description** — Scope salon records by tenant across queries, pooled connections and cache keys. Test isolation under connection reuse.
- **Outline** — Make tenant scope unavoidable. Resolve the active salon from a verified membership. Set a transaction-local tenant parameter on the same database connection used for the queries. Use the same scope in object storage paths, queued jobs and Redis keys. Test with the scenario “Change account”.
- **Internal links** — /blog/nestjs-role-based-access-control/, /blog/appointment-booking-system/, /projects/naibeau/
- **Reference** — [Technical documentation](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)

## 12. Stripe Connect destination charges for marketplaces

- **SEO title** — Stripe Connect destination charges for marketplaces | Pavandeep Kumar
- **Canonical path** — /blog/stripe-connect-marketplace/
- **Primary keyword** — Stripe Connect marketplace payments
- **Secondary keywords** — Stripe, Payments, Customer, Platform, Seller
- **Reader intent** — Choose how to route funds
- **Context** — Standalone educational example · Payment Engineering
- **Description** — Trace a destination charge through a platform, a seller and a refund. Work out which transfers and fees must be reconciled.
- **Outline** — Draw the money movement. Use destination charges when the platform creates the charge for one connected account and that flow fits the business arrangement. Create the PaymentIntent on the platform with a destination and an optional application fee. On a refund, decide explicitly whether to reverse the transfer and refund the application fee. Test with the scenario “Reverse transfer”.
- **Internal links** — /blog/stripe-authorization-vs-capture/, /blog/distributed-payment-failures/
- **Reference** — [Technical documentation](https://docs.stripe.com/connect/destination-charges)

## 13. Redis cache invalidation and stale refills

- **SEO title** — Redis cache invalidation and stale refills | Pavandeep Kumar
- **Canonical path** — /blog/redis-cache-invalidation/
- **Primary keyword** — Redis cache invalidation strategies
- **Secondary keywords** — Redis, Cache, Old reader, Price update, Cache refill
- **Reader intent** — Prevent a stale cache refill
- **Context** — netparts · Database Engineering
- **Description** — Reproduce a reader overwriting a newer catalogue entry and compare delete-after-write with immutable versioned keys.
- **Outline** — Separate data generations. Reproduce the race with a paused reader before choosing an invalidation policy. Use a monotonically increasing revision committed with the price. Expire old generations so abandoned keys cannot accumulate forever. Test with the scenario “Publish a new price”.
- **Internal links** — /blog/postgresql-denormalization-redis/, /blog/concurrent-postgresql-updates/, /projects/netparts/
- **Reference** — [Technical documentation](https://redis.io/docs/latest/develop/use-cases/cache-aside/)

## 14. BullMQ background jobs in NestJS

- **SEO title** — BullMQ background jobs in NestJS | Pavandeep Kumar
- **Canonical path** — /blog/nestjs-bullmq-background-jobs/
- **Primary keyword** — BullMQ NestJS background jobs
- **Secondary keywords** — BullMQ, NestJS, Redis, NestJS API, BullMQ, Worker
- **Reader intent** — Retry jobs without duplicate effects
- **Context** — dtep · Backend Engineering
- **Description** — Queue a dispatch notice, inspect retries and handle a worker crash between provider acceptance and job completion.
- **Outline** — Give the effect a stable identity. Create an outbox row alongside the dispatch change. Inject the queue through NestJS and configure bounded retries for transient failures. Have the worker send a provider idempotency key if supported and record a receipt. Test with the scenario “Crash after send”.
- **Internal links** — /blog/idempotent-nestjs-webhooks/, /blog/transactional-outbox-notifications/, /projects/dtep/
- **Reference** — [Technical documentation](https://docs.bullmq.io/patterns/idempotent-jobs)

## 15. gRPC vs REST for microservices

- **SEO title** — gRPC vs REST for microservices | Pavandeep Kumar
- **Canonical path** — /blog/grpc-vs-rest-microservices/
- **Primary keyword** — gRPC vs REST
- **Secondary keywords** — gRPC, API design, Web client, REST edge, gRPC call
- **Reader intent** — Choose an API boundary
- **Context** — mitgo · Microservices
- **Description** — Compare a public ride lookup and an internal availability check using the same deadline, failure budget and compatibility test.
- **Outline** — Compare the same operation. Define equivalent fields and missing-resource semantics. Choose an explicit deadline for the internal call. Compare representative payloads on warm connections with the same concurrency and authentication. Test with the scenario “Delay the service”.
- **Internal links** — /blog/nestjs-grpc-redis/, /blog/nginx-grpc-api-gateway/, /projects/mitgo/
- **Reference** — [Technical documentation](https://grpc.io/docs/guides/deadlines/)

## 16. Concurrent database updates without lost writes

- **SEO title** — Concurrent database updates without lost writes | Pavandeep Kumar
- **Canonical path** — /blog/concurrent-postgresql-updates/
- **Primary keyword** — concurrent database updates
- **Secondary keywords** — PostgreSQL, Concurrency, Planner A, Capacity row, Planner B
- **Reader intent** — Fix lost increments
- **Context** — dtep · Database Engineering
- **Description** — Replay two simultaneous capacity changes. Compare a read followed by an absolute write with an atomic SQL expression.
- **Outline** — Apply the change where the value lives. Represent the action as a positive quantity with an allocation ID. Issue an atomic increment with the capacity check in its predicate. Insert the allocation record in the same transaction. Test with the scenario “Reduce spare capacity”.
- **Internal links** — /blog/prevent-double-booking-postgresql/, /blog/optimistic-vs-pessimistic-locking/, /projects/dtep/
- **Reference** — [Technical documentation](https://www.postgresql.org/docs/current/sql-insert.html)

## 17. TypeORM transactions across repositories

- **SEO title** — TypeORM transactions across repositories | Pavandeep Kumar
- **Canonical path** — /blog/typeorm-transactions/
- **Primary keyword** — TypeORM transactions
- **Secondary keywords** — TypeORM, PostgreSQL, Service, Entity manager, Two tables
- **Reader intent** — Keep multiple writes atomic
- **Context** — aunest · Database Engineering
- **Description** — Follow two repository writes on the same connection and test the rollback when the second operation fails.
- **Outline** — Follow the manager through every call. Validate the request and create a stable operation ID. Pass the transaction manager into helpers or obtain every repository from it. Return the committed identifier to the caller. Test with the scenario “Fail the second insert”.
- **Internal links** — /blog/idempotent-nestjs-webhooks/, /blog/optimistic-vs-pessimistic-locking/, /projects/aunest/
- **Reference** — [Technical documentation](https://typeorm.io/docs/advanced-topics/transactions/)

## 18. Optimistic vs pessimistic locking in PostgreSQL

- **SEO title** — Optimistic vs pessimistic locking in PostgreSQL | Pavandeep Kumar
- **Canonical path** — /blog/optimistic-vs-pessimistic-locking/
- **Primary keyword** — optimistic vs pessimistic locking
- **Secondary keywords** — Concurrency, PostgreSQL, Editor, Version check, Commit
- **Reader intent** — Choose a conflict strategy
- **Context** — mitgo · Database Engineering
- **Description** — Use version checks for long edits and row locks for short critical sections. Compare how each handles a stale reservation.
- **Outline** — Decide who pays for contention. Return a revision with the editable fields. For a short decision that must inspect the latest data, begin a transaction and select the row FOR UPDATE. Set a lock wait policy and retry only when the command remains valid. Test with the scenario “Edit in another tab”.
- **Internal links** — /blog/prevent-double-booking-postgresql/, /blog/concurrent-postgresql-updates/, /projects/mitgo/
- **Reference** — [Technical documentation](https://www.postgresql.org/docs/current/explicit-locking.html)

## 19. Designing a ride-sharing dispatch system

- **SEO title** — Designing a ride-sharing dispatch system | Pavandeep Kumar
- **Canonical path** — /blog/ride-sharing-system-design/
- **Primary keyword** — ride sharing system design
- **Secondary keywords** — System design, Redis, Realtime, Redis GEO, Offer, Assignment
- **Reader intent** — Trace a dispatch decision
- **Context** — mitgo · Engineering Case Studies
- **Description** — Separate proximity search from a durable assignment. Follow two ride requests as they compete for one available driver.
- **Outline** — Separate discovery from assignment. Filter active drivers by region and proximity. Issue a short-lived offer scoped to a ride and a driver. Publish the result after commit. Test with the scenario “Add another rider”.
- **Internal links** — /blog/socket-io-gps-tracking/, /blog/prevent-double-booking-postgresql/, /projects/mitgo/
- **Reference** — [Technical documentation](https://redis.io/docs/latest/commands/geosearch/)

## 20. Payment failures in distributed systems

- **SEO title** — Payment failures in distributed systems | Pavandeep Kumar
- **Canonical path** — /blog/distributed-payment-failures/
- **Primary keyword** — distributed payment failures
- **Secondary keywords** — Payments, Workflows, Checkout, Provider, Reconciliation
- **Reader intent** — Reconcile an unknown payment
- **Context** — aunest · Payment Engineering
- **Description** — A timeout leaves the payment outcome uncertain. Model a pending operation, safe retries and a reconciliation path.
- **Outline** — Keep unknown outcomes visible. Create an attempt linked to the authorized order and immutable amount. Record an uncertain state on timeout. Make every completion channel use the same guarded transition. Test with the scenario “Lose the response”.
- **Internal links** — /blog/stripe-authorization-vs-capture/, /blog/idempotent-nestjs-webhooks/, /projects/aunest/
- **Reference** — [Technical documentation](https://docs.stripe.com/api/idempotent_requests)

## 21. Verify Razorpay webhooks in NestJS

- **SEO title** — Verify Razorpay webhooks in NestJS | Pavandeep Kumar
- **Canonical path** — /blog/razorpay-webhook-verification/
- **Primary keyword** — Razorpay webhook verification
- **Secondary keywords** — Webhooks, NestJS, Payments, Raw body, SDK verification, Order check
- **Reader intent** — Validate incoming payment events
- **Context** — aunest · Payment Engineering
- **Description** — Preserve the signed bytes in NestJS, verify a Razorpay delivery with the SDK and check its order before applying any credit.
- **Outline** — Verify before applying a business effect. Enable raw body capture on the Nest application. Use the official Node SDK utility with the raw body, configured webhook secret and supplied signature. After verification validate the event type, merchant account, provider order, amount and currency. Test with the scenario “Modify signed bytes”.
- **Internal links** — /blog/idempotent-nestjs-webhooks/, /blog/distributed-payment-failures/, /projects/aunest/
- **Reference** — [Technical documentation](https://razorpay.com/docs/webhooks/validate-test/)

## 22. Persistent multi-step React forms

- **SEO title** — Persistent multi-step React forms | Pavandeep Kumar
- **Canonical path** — /blog/persistent-react-forms/
- **Primary keyword** — persistent multi step React form
- **Secondary keywords** — React, Zustand, Form, Draft storage, Resume
- **Reader intent** — Resume interrupted onboarding
- **Context** — travel-buddy · Frontend Engineering
- **Description** — Restore a listing draft after a refresh. Version stored fields and resolve conflicts when another tab edits the same record.
- **Outline** — Persist only what can be resumed. Choose a stable identifier for the account and draft. Hydrate after the component mounts. Debounce edits and flush at explicit step boundaries. Test with the scenario “Edit in a second tab”.
- **Internal links** — /blog/zustand-vs-tanstack-query/, /blog/multi-tenant-saas-postgresql/, /projects/travel-buddy/
- **Reference** — [Technical documentation](https://zustand.docs.pmnd.rs/reference/middlewares/persist.html)

## 23. Stream AI responses with server-sent events

- **SEO title** — Stream AI responses with server-sent events | Pavandeep Kumar
- **Canonical path** — /blog/stream-ai-responses-sse/
- **Primary keyword** — stream AI responses SSE
- **Secondary keywords** — AI, Streams, Realtime, Agent, SSE stream, React UI
- **Reader intent** — Build a resumable response
- **Context** — travel-buddy · AI Engineering
- **Description** — Deliver text and structured results over SSE. Recover a disconnected stream with event IDs and a terminal message.
- **Outline** — Keep one event stream per generation. Create an authenticated generation resource before opening EventSource. Serve text/event-stream with complete events separated by a blank line. On reconnect use Last-Event-ID to replay subsequent events from a bounded history. Test with the scenario “Disconnect after card”.
- **Internal links** — /blog/google-adk-tool-calling/, /blog/socket-io-gps-tracking/, /projects/travel-buddy/
- **Reference** — [Technical documentation](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)

## 24. Geolocation search with PostgreSQL and PostGIS

- **SEO title** — Geolocation search with PostgreSQL and PostGIS | Pavandeep Kumar
- **Canonical path** — /blog/postgresql-geolocation-search/
- **Primary keyword** — PostgreSQL geolocation search
- **Secondary keywords** — PostgreSQL, PostGIS, Coordinates, Radius filter, Ranked places
- **Reader intent** — Build a nearby search
- **Context** — travel-buddy · Database Engineering
- **Description** — Filter places by distance in meters, order the matches and check the geography index with a real execution plan.
- **Outline** — Filter by radius before ranking. Use a geography point column in SRID 4326 and build a GiST index. Use ST_DWithin on geography values with a radius in meters. Order the reduced candidate set by distance and a deterministic identifier for ties. Test with the scenario “Narrow the radius”.
- **Internal links** — /blog/postgresql-indexing-explain-analyze/, /blog/ride-sharing-system-design/, /projects/travel-buddy/
- **Reference** — [Technical documentation](https://postgis.net/docs/ST_DWithin.html)

## 25. Deploy NestJS services with Docker and Amazon ECS

- **SEO title** — Deploy NestJS services with Docker and Amazon ECS | Pavandeep Kumar
- **Canonical path** — /blog/deploy-nestjs-docker-ecs/
- **Primary keyword** — deploy NestJS Docker AWS
- **Secondary keywords** — Docker, AWS, NestJS, Container, ECS tasks, Load balancer
- **Reader intent** — Roll out a service safely
- **Context** — Standalone educational example · DevOps and Cloud
- **Description** — Build a reproducible container, test readiness and plan a reversible deployment when new tasks cannot serve traffic.
- **Outline** — Make a release reversible. Build a pinned application artifact from a lockfile. Register the immutable image digest in a task definition. For an ECS rolling deployment configure the deployment circuit breaker with rollback and retain a completed deployment. Test with the scenario “Fail readiness”.
- **Internal links** — /blog/nginx-grpc-api-gateway/, /blog/nestjs-grpc-redis/
- **Reference** — [Technical documentation](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html)

## 26. NGINX as a gRPC API gateway

- **SEO title** — NGINX as a gRPC API gateway | Pavandeep Kumar
- **Canonical path** — /blog/nginx-grpc-api-gateway/
- **Primary keyword** — NGINX gRPC gateway
- **Secondary keywords** — NGINX, gRPC, RPC client, NGINX, Upstream
- **Reader intent** — Route an RPC through a gateway
- **Context** — Standalone educational example · DevOps and Cloud
- **Description** — Route a unary RPC through NGINX without changing its method path. Check upstream protocol, deadlines and error visibility.
- **Outline** — Preserve the method path. Check the fully qualified service name in the proto file. Use grpc_pass for gRPC and configure the upstream transport appropriately. Align idle timeouts with the expected RPC behavior. Test with the scenario “Delay the upstream”.
- **Internal links** — /blog/nestjs-grpc-redis/, /blog/grpc-vs-rest-microservices/
- **Reference** — [Technical documentation](https://nginx.org/en/docs/http/ngx_http_grpc_module.html)

## 27. Appointment booking with PostgreSQL ranges

- **SEO title** — Appointment booking with PostgreSQL ranges | Pavandeep Kumar
- **Canonical path** — /blog/appointment-booking-system/
- **Primary keyword** — appointment booking system design
- **Secondary keywords** — PostgreSQL, Concurrency, Calendar, Time range, Staff schedule
- **Reader intent** — Stop overlapping appointments
- **Context** — naibeau · System Design
- **Description** — Use half-open time ranges to allow back-to-back bookings while excluding overlapping appointments for the same staff member.
- **Outline** — Represent occupancy as an interval. Choose the salon time zone for interpreting local input and resolve ambiguous daylight-saving times. Use an exclusion constraint combining staff equality with range overlap. Insert in a transaction and handle an exclusion violation as a conflict. Test with the scenario “Start at 10.45”.
- **Internal links** — /blog/prevent-double-booking-postgresql/, /blog/multi-tenant-saas-postgresql/, /projects/naibeau/
- **Reference** — [Technical documentation](https://www.postgresql.org/docs/current/rangetypes.html)

## 28. Zustand vs TanStack Query for shared state

- **SEO title** — Zustand vs TanStack Query for shared state | Pavandeep Kumar
- **Canonical path** — /blog/zustand-vs-tanstack-query/
- **Primary keyword** — Zustand vs TanStack Query
- **Secondary keywords** — React, Zustand, Local cart, Query cache, Server
- **Reader intent** — Separate draft and server state
- **Context** — dtep · Frontend Engineering
- **Description** — Decide where to store selected container IDs and current availability. Handle a refetch that removes a selected item.
- **Outline** — Separate user intent from server facts. Store the selected IDs and local filters in a small Zustand store. Use a TanStack Query key that includes every relevant scope and filter. Show missing or unavailable selections explicitly. Test with the scenario “Assign one elsewhere”.
- **Internal links** — /blog/persistent-react-forms/, /blog/redis-cache-invalidation/, /projects/dtep/
- **Reference** — [Technical documentation](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)

## 29. PostgreSQL indexing with EXPLAIN ANALYZE

- **SEO title** — PostgreSQL indexing with EXPLAIN ANALYZE | Pavandeep Kumar
- **Canonical path** — /blog/postgresql-indexing-explain-analyze/
- **Primary keyword** — PostgreSQL EXPLAIN ANALYZE
- **Secondary keywords** — PostgreSQL, Indexes, Predicate, Index scan, Top results
- **Reader intent** — Evaluate a query plan
- **Context** — netparts · Database Engineering
- **Description** — Match a composite index to a filtered catalogue query. Inspect row estimates, sorting and buffer use before keeping it.
- **Outline** — Read the plan from the inside out. Run the exact query with representative values on a safe database. Try a B-tree with the equality column first and the order columns next. Compare buffers, loops, sort memory and elapsed time across repeated runs. Test with the scenario “Add ordered index”.
- **Internal links** — /blog/postgresql-denormalization-redis/, /blog/postgresql-geolocation-search/, /projects/netparts/
- **Reference** — [Technical documentation](https://www.postgresql.org/docs/current/indexes-multicolumn.html)

## 30. Reliable notifications with a transactional outbox

- **SEO title** — Reliable notifications with a transactional outbox | Pavandeep Kumar
- **Canonical path** — /blog/transactional-outbox-notifications/
- **Primary keyword** — reliable notification system
- **Secondary keywords** — Workflows, BullMQ, Order write, Outbox, Delivery
- **Reader intent** — Close the gap between commit and send
- **Context** — dtep · System Design
- **Description** — Commit an order change and its notification together, then relay the event with retries and a stable deduplication key.
- **Outline** — Commit the intent alongside the change. Give the event a stable ID and save a minimal payload in an outbox within the order transaction. A relay claims a bounded set of pending rows and records a lease. Mark the event sent using its lease identity. Test with the scenario “Stop the relay”.
- **Internal links** — /blog/nestjs-bullmq-background-jobs/, /blog/order-state-machine/, /projects/dtep/
- **Reference** — [Technical documentation](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)