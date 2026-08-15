# Discord Assistant Bot

A lightweight Discord bot that runs two distinct AI personas in a single process — a **finance assistant** and an **LLM beginner tutor** — each scoped to its own channel and powered by the Claude API.

## How it works

The bot listens for `@mentions` in two designated channels and routes each message to a different system prompt depending on where it was sent:

| Channel | Persona |
|---|---|
| `#ask-finance-bot` | Explains investing and personal finance concepts in plain language, without giving specific buy/sell advice |
| `#ask-llm-tutor` | Explains LLM concepts (transformers, embeddings, fine-tuning, etc.) to complete beginners using simple analogies |

Instead of running two separate bot processes, one bot handles both personas by branching on `message.channel.name` — a simple way to keep the codebase small while still giving each use case a distinct voice.

## Tech stack

- [discord.js](https://discord.js.org/) — Discord Gateway/API client
- [@anthropic-ai/sdk](https://www.npmjs.com/package/@anthropic-ai/sdk) — Claude API client
- Node.js

## Setup

1. Clone the repo and install dependencies:
```bash
   npm install
```
2. Create a `.env` file in the project root:
3. In the [Discord Developer Portal](https://discord.com/developers/applications), enable **Message Content Intent** under your app's Bot page (Privileged Gateway Intents).
4. Invite the bot to your server with the `bot` scope and `Send Messages`, `Read Message History`, `View Channels` permissions.
5. Create two text channels in your server named exactly `ask-finance-bot` and `ask-llm-tutor`.
6. Run the bot:
```bash
   node bot.js
```
7. In either channel, mention the bot with a question.
e.g. @艾小可（my bot name) give me some suggestions about stock price.


## Notes

- The bot is stateless — each message is a single-turn request with no conversation memory, which keeps token usage (and cost) low.
- `.env` is gitignored; never commit API keys or bot tokens.
- Requires an Anthropic API key with available credit balance.

## Possible extensions

- Add conversation memory per user/channel
- Add a third persona or channel
- Slash commands instead of `@mention`
- Rate limiting per user
