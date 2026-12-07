# web: test mistakes and page responses fail as ENGINE_FAILURE

```sh
npm install
npx e2e run
```

Each test asserts that the failure is not `ENGINE_FAILURE` (infrastructure, exit 3). All five fail on e2e 0.26.1 / @e2e-dev/web 0.17.2.
