import * as path from "path";
import Mocha from "mocha";
import { glob } from "glob";

function ensureError(error: unknown): Error {
  return error instanceof Error ? error : new Error(String(error));
}

export async function run(): Promise<void> {
  // Create the mocha test
  const mocha = new Mocha({
    ui: "tdd",
    color: true,
  });

  const testsRoot = path.resolve(__dirname, "..");

  const testFiles = await glob("**/**.test.js", { cwd: testsRoot });
  for (const file of testFiles) {
    mocha.addFile(path.resolve(testsRoot, file));
  }

  await new Promise<void>((resolve, reject) => {
    try {
      mocha.run((failures) => {
        if (failures > 0) {
          reject(new Error(`${failures} tests failed.`));
        } else {
          resolve();
        }
      });
    } catch (err) {
      console.error(err);
      reject(ensureError(err));
    }
  });
}
