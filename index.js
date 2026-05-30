require('dotenv').config();
const {
  Client,
  GatewayIntentBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Events
} = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// 🔴 GANTI INI
const TOKEN = process.env.TOKEN;
const ROLE_IN = process.env.ROLE_IN;
const LOG_CHANNEL = process.env.LOG_CHANNEL;
const PANEL_CHANNEL = process.env.PANEL_CHANNEL;

client.once(Events.ClientReady, async () => {
  console.log(`Bot online sebagai ${client.user.tag}`);

  // kirim panel tombol
  const channel = await client.channels.fetch(PANEL_CHANNEL);

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('btn_in')
      .setLabel('IN 🟢')
      .setStyle(ButtonStyle.Success),

    new ButtonBuilder()
      .setCustomId('btn_out')
      .setLabel('OUT 🔴')
      .setStyle(ButtonStyle.Danger)
  );

  channel.send({
    content: "**KOTA IN / OUT**\nKlik tombol di bawah:",
    components: [row]
  });
});

// tombol handler
client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isButton()) return;

  const member = await interaction.guild.members.fetch(interaction.user.id);
  const role = interaction.guild.roles.cache.get(ROLE_IN);
  const logChannel = interaction.guild.channels.cache.get(LOG_CHANNEL);

  if (interaction.customId === 'btn_in') {
    await member.roles.add(role);

    await interaction.reply({
      content: 'Kamu sudah IN 🟢',
      ephemeral: true
    });

    if (logChannel) {
      logChannel.send(`🟢 ${interaction.user.tag} klik IN`);
    }
  }

  if (interaction.customId === 'btn_out') {
    await member.roles.remove(role);

    await interaction.reply({
      content: 'Kamu sudah OUT 🔴',
      ephemeral: true
    });

    if (logChannel) {
      logChannel.send(`🔴 ${interaction.user.tag} klik OUT`);
    }
  }
});

client.login(TOKEN);