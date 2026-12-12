import * as fs from "node:fs";

const line =
  "2 stars. Dave locks the bathroom door as if I haven't watched him pee behind the shed 400 times; still, he warms my blanket in the dryer at 6:12, so I renew the lease nightly.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
