import assert from "node:assert/strict";
import { test } from "node:test";
import { renderShell } from "./meta.ts";

const SHELL = [
  "<title>Manhunt Game – Play Real-Life Hunters vs Runners | themanhunt.in</title>",
  '<meta name="description" content="Home description." />',
  '<link rel="canonical" href="https://themanhunt.in/" />',
  '<meta property="og:title" content="Home title" />',
  '<meta property="og:description" content="Home description." />',
  '<meta property="og:url" content="https://themanhunt.in/" />',
  '<meta name="twitter:title" content="Home title" />',
  '<meta name="twitter:description" content="Home description." />',
].join("\n");

test("guide route swaps in its own head tags", () => {
  const html = renderShell(SHELL, "/how-to-play");
  assert.match(html, /<title>How to Play Real Life Manhunt/);
  assert.match(html, /manhunt rules and how to play real life manhunt/);
  assert.match(html, /rel="canonical" href="https:\/\/themanhunt\.in\/how-to-play"/);
  assert.match(html, /og:url" content="https:\/\/themanhunt\.in\/how-to-play"/);
  assert.doesNotMatch(html, /Home description\./);
});

test("trailing slash still resolves the guide route", () => {
  assert.match(renderShell(SHELL, "/how-to-play/"), /How to Play Real Life Manhunt/);
});

test("other routes keep the built shell", () => {
  assert.equal(renderShell(SHELL, "/"), SHELL);
  assert.equal(renderShell(SHELL, "/join"), SHELL);
});
