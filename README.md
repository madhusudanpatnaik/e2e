# getByPlaceholder skips whitespace normalization on web

```sh
npm install
npx e2e run
```

`getByLabel('Fi rst')` finds the field labelled `Fi  rst`, but `getByPlaceholder('Search products')` misses `placeholder="Search  products"` and `getByPlaceholder('Email')` misses `placeholder="Email "`.
