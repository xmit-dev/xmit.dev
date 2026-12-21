const fs = require("node:fs");
const path = require("node:path");
const { zipSync } = require("fflate");

module.exports = function (cfg) {
  ["img", "xmit.toml", ".well-known"].forEach((p) => cfg.addPassthroughCopy(p));
  cfg.addPassthroughCopy({
    "_includes/examples/pine-hill": "examples/pine-hill",
  });
  cfg.on("eleventy.after", ({ directories, outputMode }) => {
    if (outputMode !== "fs") return;
    const output = path.join(directories.output, "examples");
    fs.mkdirSync(output, { recursive: true });

    // Package only the tutorial files, even after running a build in the starter.
    function archive(name, files) {
      const entries = {};
      for (const file of files) {
        entries[file] = fs.readFileSync(
          path.join("_includes/examples", name, file),
        );
      }
      // Keep identical downloads byte-for-byte stable between builds.
      const zip = zipSync(entries, { mtime: new Date(2026, 11, 21) });
      fs.writeFileSync(path.join(output, name + ".zip"), zip);
    }

    archive("pine-hill", [
      "index.html",
      "visit.html",
      "style.css",
      "night.svg",
    ]);
    archive("sky-log", ["index.html", "log.v1.js", "xmit.toml"]);
    archive("eleventy-blog", [
      "package.json",
      "index.md",
      "_includes/page.liquid",
      "posts/posts.json",
      "posts/moon.md",
      "posts/pleiades.md",
    ]);
  });
  cfg.addFilter("rfc3339", (date) => new Date(date).toISOString());
  cfg.addFilter("stringify", (v) => JSON.stringify(v));
  cfg.addFilter(
    "dateDisplay",
    (date) => new Date(date).toISOString().split("T")[0],
  );
  cfg.setNunjucksEnvironmentOptions({
    autoescape: false,
  });
  return {
    dir: {
      output: "dist",
    },
  };
};
