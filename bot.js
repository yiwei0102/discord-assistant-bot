// bot.js
require('dotenv').config();
const { Client, GatewayIntentBits, Partials } = require('discord.js');
const Anthropic = require('@anthropic-ai/sdk');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// 按频道名配置不同人设
const PERSONAS = {
  'ask-finance-bot': {
    system: '你是一个理财助手,帮助用户理解投资、市场和个人理财概念。回答要通俗、简洁,避免给出具体的买卖建议,而是解释背后的逻辑和风险,鼓励用户自己做判断。用中文回答,控制在200字以内。',
  },
  'ask-llm-tutor': {
    system: '你是一个耐心的 LLM(大语言模型)入门讲解员,面向完全没有基础的新手。用类比和简单例子解释概念(比如 transformer、embedding、fine-tuning),避免堆砌术语。用中文回答,控制在200字以内。',
  },
};

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  const channelName = message.channel.name;
  const persona = PERSONAS[channelName];
  if (!persona) return; // 只在配置过的频道里响应

  // 可选:只响应 @机器人 的消息,避免频道里随便聊天都触发
  if (!message.mentions.has(client.user)) return;

  const userText = message.content.replace(/<@!?\d+>/g, '').trim();
  if (!userText) return;

  await message.channel.sendTyping();

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-5',
      max_tokens: 500,
      system: persona.system,
      messages: [{ role: 'user', content: userText }],
    });

    const reply = response.content[0].text;
    await message.reply(reply);
  } catch (err) {
    console.error(err);
    await message.reply('抱歉,出了点问题,稍后再试一下。');
  }
});

client.login(process.env.DISCORD_TOKEN);