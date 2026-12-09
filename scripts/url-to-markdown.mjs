#!/usr/bin/env node
// Any public URL -> clean Markdown, headings, price and JSON-LD.
import { pluckPreview, print, arg } from "../lib/pluck.mjs";

const url = arg(2, "url");
print(await pluckPreview("url-markdown", { url }));
