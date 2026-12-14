const assert = require("node:assert");
const { describe, it } = require("node:test");
const { getNewRec } = require("../src/rectangle");

describe("NewRec", () => {
    it("should give correct for overlapping from left side", () => {
        assert.deepStrictEqual(
            getNewRec(
                { x: 100, y: 300, width: 100, height: 40 },
                { x: 150, y: 250, width: 100, height: 40 },
            ),
            { x: 150, y: 210, width: 50, height: 40 },
        );
    });

    it("should give correct for overlapping from right side", () => {
        assert.deepStrictEqual(
            getNewRec(
                { x: 50, y: 300, width: 100, height: 40 },
                { x: 100, y: 250, width: 100, height: 40 },
            ),
            { x: 100, y: 210, width: 50, height: 40 },
        );
    });

    it("should give correct for entire rec overlapping ", () => {
        assert.deepStrictEqual(
            getNewRec(
                { x: 100, y: 300, width: 100, height: 40 },
                { x: 100, y: 250, width: 100, height: 40 },
            ),
            { x: 100, y: 210, width: 100, height: 40 },
        );
    });
});
