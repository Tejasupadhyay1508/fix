import jsonfile from "jsonfile";
import moment from "moment";
import simpleGit from "simple-git";
import random from "random";

const path = "./data.json";

const makeCommits = (n) => {
  if (n === 0) return simpleGit().push();

  // Generate random week (0-54) and day (0-6)
  const x = random.int(0, 54);
  const y = random.int(0, 6);

  // Calculate the potential commit date
  const commitDate = moment()
    .subtract(1, "y")
    .add(1, "d")
    .add(x, "w")
    .add(y, "d");

  // --- SAFETY CHECK ---
  // If the generated date is after "right now" (Jan 3, 2026), 
  // we skip this commit and try again without decreasing 'n'.
  if (commitDate.isAfter(moment())) {
    return makeCommits(n); 
  }

  const formattedDate = commitDate.format();
  const data = {
    date: formattedDate,
  };

  console.log(`Committing for date: ${formattedDate}`);

  jsonfile.writeFile(path, data, () => {
    simpleGit()
      .add([path])
      .commit(formattedDate, { "--date": formattedDate }, (err) => {
        if (err) {
          console.error("Git commit error:", err);
          return;
        }
        makeCommits(n - 1);
      });
  });
};

makeCommits(100);