#!/usr/bin/env node
// Shopify / ecommerce product URL -> price, currency, variants, stock, facts.
import { pluckPreview, print, arg } from "../lib/pluck.mjs";

const url = arg(2, "url");
print(await pluckPreview("shopify-extract", { url }));
