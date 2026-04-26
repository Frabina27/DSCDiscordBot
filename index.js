require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  PermissionFlagsBits,
} = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once("clientReady", () => {
  console.log(`Bot is online as ${client.user.tag}`);
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "announce") {
    if (!interaction.memberPermissions.has(PermissionFlagsBits.ManageMessages)) {
      return interaction.reply({
        content: "You do not have permission to use this command.",
        ephemeral: true,
      });
    }

    const message = interaction.options.getString("message").replace(/\\n/g, "\n");
    const channel = await client.channels.fetch(process.env.ANNOUNCEMENT_CHANNEL_ID);

    const embed = new EmbedBuilder()
      .setTitle("📢 DSC UTD Announcement")
      .setDescription(message)
      .setColor(0x5865f2)
      .setTimestamp();

    await channel.send({ embeds: [embed] });

    return interaction.reply({
      content: "Announcement sent successfully.",
      ephemeral: true,
    });
  }

  if (interaction.commandName === "announceurgent") {
    if (!interaction.memberPermissions.has(PermissionFlagsBits.ManageMessages)) {
      return interaction.reply({
        content: "You do not have permission to use this command.",
        ephemeral: true,
      });
    }

    const message = interaction.options.getString("message").replace(/\\n/g, "\n");
    const channel = await client.channels.fetch(process.env.ANNOUNCEMENT_CHANNEL_ID);

    const embed = new EmbedBuilder()
      .setTitle("🚨 Urgent DSC UTD Announcement")
      .setDescription(message)
      .setColor(0xff0000)
      .setTimestamp();

    await channel.send({
      content: "@everyone",
      embeds: [embed],
    });

    return interaction.reply({
      content: "Urgent announcement sent successfully.",
      ephemeral: true,
    });
  }

  if (interaction.commandName === "sendabout") {
    if (!interaction.memberPermissions.has(PermissionFlagsBits.ManageMessages)) {
      return interaction.reply({
        content: "You do not have permission to use this command.",
        ephemeral: true,
      });
    }

    const title = interaction.options.getString("title").replace(/\\n/g, "\n");
    const description = interaction.options.getString("description").replace(/\\n/g, "\n");
    const channel = await client.channels.fetch(process.env.ABOUT_US_CHANNEL_ID);

    const embed = new EmbedBuilder()
      .setTitle(title)
      .setDescription(description)
      .setColor(0x5865f2)
      .setTimestamp();

    await channel.send({ embeds: [embed] });

    return interaction.reply({
      content: "Message sent to about-us successfully.",
      ephemeral: true,
    });
  }

  if (interaction.commandName === "ask") {
    const question = interaction.options.getString("question").replace(/\\n/g, "\n");
    const channel = await client.channels.fetch(process.env.QUESTION_CHANNEL_ID);

    const embed = new EmbedBuilder()
      .setTitle("Anonymous Question")
      .setDescription(question)
      .setColor(0x2f3136)
      .setTimestamp();

    await channel.send({ embeds: [embed] });

    return interaction.reply({
      content: "Your anonymous question has been submitted.",
      ephemeral: true,
    });
  }
});

client.login(process.env.DISCORD_TOKEN);