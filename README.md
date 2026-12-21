# bloombug-examples

Runnable examples for the `@bloombug` libraries, installed from npm exactly as users get them:

- `@bloombug/liquidlite`: [npm](https://www.npmjs.com/package/@bloombug/liquidlite), [GitHub](https://github.com/rymacs/liquidlite)
- `@bloombug/money`: [npm](https://www.npmjs.com/package/@bloombug/money), [GitHub](https://github.com/rymacs/bloombug-money)
- `@bloombug/react-money`: [npm](https://www.npmjs.com/package/@bloombug/react-money), [GitHub](https://github.com/rymacs/bloombug-react-money)

| Example                      | Shows                                                                      | Live                                                                 |
| ---------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [`storefront/`](storefront/) | A Shopify-style product page and cart: Liquid sections and React money UI. | [demo](https://rymacs.github.io/bloombug-examples/storefront/) |

Each example is a standalone package with its own `package.json`, lockfile and `.npmrc`, so you can copy one folder on its own:

```sh
cd storefront
npm install
npm run dev
```

## License

[MIT](LICENSE)
