# pi-treat

Give your [pi](https://pi.dev) agent a little break after a long job. This is just a funny little joke of an extension that came from some conversations with coworkers.

```text
/matcha for catching that race condition
/smoke That migration took ten years off both our lives.
```

Both commands work without a note. If the agent is busy, the treat waits until it finishes its work. Each treat starts a short model turn.

- 🍵 `/matcha` picks a random latte and keeps your running total in `~/.pi/agent/matcha-count.json`.
- 🚬 `/smoke` sends the agent somewhere fictional to decompress for a sentence or two. No timer, no actual pause.

## Install

```sh
pi install git:github.com/poffdeluxe/pi-treat
```

Or install from a local checkout:

```sh
pi install /absolute/path/to/pi-treat
```

Run `/reload` in an open pi session.
