const { test, describe } = require("node:test");
const assert = require("node:assert");
const {add, greet} = require("../src/index.js");

describe("math helpers", () => {
    test("add", () => {
        assert.strictEqual(add(2,3), 5);
    })

    test("greet", () => {
        assert.strictEqual(greet("Github"), "Hello, Github")
    });
});