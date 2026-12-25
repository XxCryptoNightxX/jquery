# Delegated event counter learning branch

Only fork-local example/test files change; jQuery core remains intact. The exercise covers delegated `.on()` events, a private event namespace, idempotent mounting and cleanup. It loads this checkout's AMD `src/` implementation, not a CDN or a different release.

Serve the repository root on loopback, then open `fork-examples/index.html` and `test/fork-event-counter.html`. With Python already installed, one option is `python -m http.server 4188 --bind 127.0.0.1`. Stop the server when finished. No package installation or full legacy build is required: the focused page reuses the vendored QUnit and RequireJS files in `external/`.

The regression page must report three tests and zero failures. It covers one increment per click, repeat mounting, new descendants, teardown, unrelated handlers and independent roots. The native demo button also supports keyboard activation. These focused checks are separate from the full upstream browser suite.
