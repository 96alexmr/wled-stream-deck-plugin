import commonjs from "@rollup/plugin-commonjs";
import nodeResolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";

export default {
  input: "src/plugin.ts",
  output: {
    file: "me.alexmr.wled-controller.sdPlugin/app.js",
    format: "esm",
    sourcemap: false,
  },
  // Keep Node.js built-in modules external so they aren't bundled
  external: (id) => id.startsWith("node:") || ["fs", "path", "os", "crypto", "http", "https", "net", "events", "stream", "util", "buffer", "url", "zlib"].includes(id),
  plugins: [
    nodeResolve({ browser: false, preferBuiltins: true }),
    commonjs(),
    typescript({ sourceMap: false }),
  ],
};
