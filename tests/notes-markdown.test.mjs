import assert from "node:assert/strict";
import test from "node:test";
import { markdown } from "../scripts/notes.mjs";

test("a sentence that wraps onto a number stays in its paragraph", () => {
  assert.equal(markdown("the API answers\n404. The rest"), "<p>the API answers 404. The rest</p>");
  assert.equal(markdown("Steps:\n1. one\n2. two"), "<p>Steps:</p>\n<ol><li>one</li><li>two</li></ol>");
});

test("single asterisks are emphasis, a lone or spaced one is not", () => {
  assert.equal(markdown("it was *required* here"), "<p>it was <i>required</i> here</p>");
  assert.equal(markdown("2 * 3 * 4 and `a*b*c`"), "<p>2 * 3 * 4 and <code>a*b*c</code></p>");
  assert.equal(markdown("**bold** stays"), "<p><b>bold</b> stays</p>");
});
