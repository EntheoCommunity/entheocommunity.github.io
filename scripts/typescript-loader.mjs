/* Turns one TypeScript file into JavaScript for scripts/build-corner.mjs. The types are checked by `next build`. */
import ts from "typescript";

export default function typescriptLoader(source) {
  return ts.transpileModule(source, {
    fileName: this.resourcePath,
    compilerOptions: { target: "ES2022", module: "ESNext", jsx: "react-jsx" },
  }).outputText;
}
