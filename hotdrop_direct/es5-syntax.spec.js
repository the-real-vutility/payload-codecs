const fs = require("fs");
const path = require("path");
const acorn = require("acorn");

// These codecs are pasted into ES5-only engines such as otto (ChirpStack v3), where a single
// let/const stops the whole file from loading. Jest runs them on V8, which accepts it silently.
const es5Codecs = ["index-es5.js", "chirpstack-v3/index.js"];

describe("ES5 syntax", () => {
  es5Codecs.forEach((file) => {
    it(file + " parses as ECMAScript 5", () => {
      const source = fs.readFileSync(path.join(__dirname, file), "utf8");
      expect(() => acorn.parse(source, { ecmaVersion: 5 })).not.toThrow();
    });
  });
});
