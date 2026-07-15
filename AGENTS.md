<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project Rules (learned from FE-12 workflow drill)

1. Forms must use react-hook-form + zod for validation. Never rely on
   native HTML validation (e.g. type="email") as the only check —
   it looks like validation but isn't real application logic.

2. Every form input needs a <label htmlFor> tied to its input id.
   Placeholder text alone is not an accessible label.

3. Any non-trivial feature (forms, data mutations, anything with
   validation logic) must ship with tests that are actually run,
   not just written — write it, then write tests and run them.