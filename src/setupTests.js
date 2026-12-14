import "@testing-library/jest-dom";
import { TextEncoder, TextDecoder } from "node:util";

// Polyfill TextEncoder/TextDecoder in jsdom for react-router-dom v7
if (!globalThis.TextEncoder) {
  globalThis.TextEncoder = TextEncoder;
}
if (!globalThis.TextDecoder) {
  globalThis.TextDecoder = TextDecoder;
}
