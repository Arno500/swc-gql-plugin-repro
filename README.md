This is an reproduction for a bug with the `@swc-contrib/plugin-graphql-codegen-client-preset` SWC plugin.

Note that you will need to visit a page (`/` is enough) to trigger the bug, but it will trigger basically on the first ECMAScript compiled file, including middlewares. Of course, the problem disappear when you remove the plugin from the config.