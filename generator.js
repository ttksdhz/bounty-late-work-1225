// generator.js — deterministic generator for the one-line excuse.
// It always emits the same single line, byte for byte, on every run.
// No randomness, no time, no environment input: the output is fixed.

const ENTRY =
  "My coffee machine staged a rebellion and locked me in the break room until I negotiated a ceasefire.";

process.stdout.write(ENTRY + "\n");
