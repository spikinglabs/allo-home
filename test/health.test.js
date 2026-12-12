import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

test("health answers ok", async () => {
  const res = await worker.fetch(new Request("https://home.allo.land/health"), {});
  assert.deepEqual(await res.json(), { ok: true, service: "allo-home" });
});
