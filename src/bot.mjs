import { Bot, InlineKeyboard } from 'grammy'
import { StatelessQuestion } from '@grammyjs/stateless-question'

export const {

    // Telegram bot token from t.me/BotFather
    TELEGRAM_BOT_TOKEN: token,

    // Secret token to validate incoming updates
    TELEGRAM_SECRET_TOKEN: secretToken = String(token).split(':').pop(),

} = process.env

// Default grammY bot instance
export const bot = new Bot(token)

// Create a stateless question for editing messages
const editQuestion = new StatelessQuestion('edit', async (ctx, additionalState) => {
    // Parse the additional state (contains inline_message_id)
    const inlineMessageId = additionalState
    const newText = ctx.message?.text
    
    if (!newText) {
        await ctx.reply('Please provide text to update the message.')
        return
    }
    
    try {
        // Edit the inline message with the new text
        const keyboard = new InlineKeyboard().url(
            'Edit',
            `https://t.me/${ctx.me.username}?start=edit_${inlineMessageId}`
        )
        
        await ctx.api.editMessageText(
            newText,
            {
                inline_message_id: inlineMessageId,
                reply_markup: keyboard
            }
        )
        
        await ctx.reply('✅ Message updated successfully!')
    } catch (error) {
        console.error('Error editing message:', error)
        await ctx.reply('❌ Failed to update the message. It may have been deleted.')
    }
})

// Register the middleware for stateless question
bot.use(editQuestion.middleware())

// Handle /start command with parameters
bot.command('start', async (ctx) => {
    const startParam = ctx.match
    
    if (startParam && startParam.startsWith('edit_')) {
        const inlineMessageId = startParam.substring(5)
        
        // Check if this is a pending message (before chosen_inline_result was received)
        if (inlineMessageId === 'pending') {
            await ctx.reply(
                '⏳ Please wait a moment and try clicking the Edit button again.\n\n' +
                'The message is still being processed.'
            )
            return
        }
        
        // Ask the user for new text using stateless question
        await editQuestion.replyWithMarkdown(
            ctx,
            '✏️ Please send the new text for your message:',
            inlineMessageId
        )
    } else {
        await ctx.reply(
            '👋 Welcome to the Inline Editor Bot!\n\n' +
            'Use me in inline mode to send messages that can be edited later.\n\n' +
            'Type @' + ctx.me.username + ' followed by your text in any chat.'
        )
    }
})

// Handle inline queries
bot.on('inline_query', async (ctx) => {
    const query = ctx.inlineQuery.query || 'Hello! Click Edit to change this message.'
    
    // Create a unique ID for this result using crypto
    const resultId = crypto.randomUUID()
    
    // Prepare the inline query result
    const result = {
        type: 'article',
        id: resultId,
        title: 'Send editable message',
        description: query,
        input_message_content: {
            message_text: query
        },
        reply_markup: new InlineKeyboard().url(
            'Edit',
            `https://t.me/${ctx.me.username}?start=edit_pending`
        )
    }
    
    await ctx.answerInlineQuery([result], {
        cache_time: 0
    })
})

// Handle chosen inline result to get the inline_message_id
bot.on('chosen_inline_result', async (ctx) => {
    const inlineMessageId = ctx.chosenInlineResult.inline_message_id
    
    // Update the inline keyboard with the actual inline_message_id
    if (inlineMessageId) {
        try {
            const keyboard = new InlineKeyboard().url(
                'Edit',
                `https://t.me/${ctx.me.username}?start=edit_${inlineMessageId}`
            )
            
            await ctx.api.editMessageReplyMarkup(
                {
                    inline_message_id: inlineMessageId,
                    reply_markup: keyboard
                }
            )
        } catch (error) {
            console.error('Error updating inline message keyboard:', error)
        }
    }
})
