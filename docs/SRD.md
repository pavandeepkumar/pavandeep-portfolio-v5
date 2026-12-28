# Engineering design

Use a trusted local MDX collection with a typed-by-validation JSON catalogue. Server components render prose, code highlighting, links and metadata. Only controls that require state, scroll or browser APIs hydrate. Dynamic article and taxonomy routes have static parameters. Derive search records from visible entries without sending entire articles to the browser.

Default production selection requires a published status and a publication date. Development shows drafts locally. A production-mode preview is opt-in for loopback QA. Every discovery path uses the same selection. Never serve an unauthenticated draft API. Compile only repository-owned MDX. MDX can execute JavaScript, so never pass reader input to its evaluator.

The portfolio frame owns global navigation. Isolate article typography in a scoped stylesheet. RSS uses XML escaping and absolute links. Schema output escapes less-than characters. Build checks cover references, unique identifiers, article structure and local navigation.
