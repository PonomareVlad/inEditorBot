# Inline Editor Bot for [Telegram](https://core.telegram.org/bots)

An inline mode Telegram bot that allows users to send editable messages in any chat. Users can update message content at any time via the bot's interface.

This bot is built on [grammY](https://grammy.dev) and supports deployment to [Vercel](https://vercel.com) with
both [Serverless (Node.js)](https://vercel.com/docs/functions/runtimes/node-js)
and [Edge Runtime](https://vercel.com/docs/functions/runtimes/edge-runtime).

## Features

- **Inline Mode**: Send messages with user-provided text in any chat using inline queries
- **Editable Messages**: Each message includes an "Edit" button to update its content
- **Stateless Operation**: Uses the stateless-question plugin for efficient message editing without session storage
- **Privacy-Friendly**: No need to store user conversations or maintain state

## How to use

### Using the Bot

1. **Start a conversation**: Send `/start` to the bot to see a welcome message
2. **Use inline mode**: In any chat, type `@yourbotname` followed by your message text
3. **Send the message**: Select the result to send an editable message to the chat
4. **Edit the message**: Click the "Edit" button on the sent message to update its content
5. **Provide new text**: Send your new text to the bot, and it will update the inline message

### Deployment Options

### A. Click the `Deploy` button ...

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FPonomareVlad%2FgrammYVercel&env=TELEGRAM_BOT_TOKEN&envDescription=Telegram%20Bot%20Token%20from%20%40BotFather&envLink=https%3A%2F%2Fcore.telegram.org%2Fbots%2Ftutorial%23obtain-your-bot-token&project-name=telegram-bot&repository-name=telegram-bot&redirect-url=https%3A%2F%2Fgrammy.dev&demo-title=grammY&demo-description=Documantation%20for%20grammY&demo-url=https%3A%2F%2Fgrammy.dev&demo-image=https%3A%2F%2Fgrammy.dev%2Fimages%2FgrammY.png)

... and follow the instructions on next page.

### B. Click the `Use this template` button ...

...
and [connect the repository to your project on Vercel](https://vercel.com/new).

### C. Clone the template to your host ...

... and [run the bot locally](#local-development).

## Workflow

### Local development

1. Install dependencies (`npm i`)
   and [link Vercel project](https://vercel.com/docs/cli/project-linking)
2. Pull
   [envs from Vercel](https://vercel.com/docs/projects/environment-variables/managing-environment-variables) (
   `npm run env`) or set them in a `.env` file
3. Run the bot
   in [polling mode](https://grammy.dev/guide/deployment-types.html#how-does-long-polling-work) (
   `npm start`) or [use the Vercel dev server](https://vercel.com/docs/cli/dev)

### Vercel deployment

Before deploying, make sure to:
1. Enable **Inline Mode** for your bot via [@BotFather](https://t.me/botfather) using the `/setinline` command
2. Enable **Inline Feedback** using `/setinlinefeedback` to receive chosen inline results (required for the edit button to work)

When
you [push a commit to a GitHub repository](https://vercel.com/docs/deployments/git/vercel-for-github#a-deployment-for-each-push),
Vercel runs [build script](scripts/build.mjs) and assigns
a [unique URL](https://vercel.com/docs/deployments/generated-urls) that will be
set as the URL for
incoming [webhooks](https://grammy.dev/guide/deployment-types.html#how-do-webhooks-work).

### Lifecycle

Until you [run the bot locally](#local-development), your code will [run on the
Vercel](https://vercel.com/docs/functions/concepts#functions-lifecycle) side,
where you can
view [runtime logs](https://vercel.com/docs/observability/runtime-logs)
and [usage](https://vercel.com/docs/pricing/manage-and-optimize-usage#viewing-usage).

## About this template

### How it Works

1. **Inline Query Handler**: When a user types `@botname text` in any chat, the bot responds with an inline result containing the user's text and an "Edit" button
2. **Chosen Inline Result**: When the user selects the result, the bot receives the `inline_message_id` and updates the button's URL with this ID
3. **Start Parameter**: The "Edit" button opens the bot with a start parameter containing the `inline_message_id`
4. **Stateless Question**: The bot uses the stateless-question plugin to ask for new text, encoding the `inline_message_id` in the question
5. **Message Edit**: When the user provides new text, the bot edits the original inline message using the stored `inline_message_id`

### Dependencies

- [grammY](https://grammy.dev) - Modern Telegram Bot Framework
- [@grammyjs/stateless-question](https://grammy.dev/plugins/stateless-question) - Plugin for asking questions without maintaining state

### Environment variables

#### Telegram bot token from [@BotFather](https://core.telegram.org/bots/tutorial#obtain-your-bot-token) (required)

```env
TELEGRAM_BOT_TOKEN = "..."
```

#### [Secret token](https://core.telegram.org/bots/api#:~:text=secret_token) for incoming requests (optional)

```env
TELEGRAM_SECRET_TOKEN = "..."
```

## Credits

Made with 🌚 by [Vladislav Ponomarev](https://github.com/PonomareVlad)
