require("dotenv").config();

const {
  REST,
  Routes,
  SlashCommandBuilder,
  PermissionFlagsBits,
} = require("discord.js");

const commands = [
  new SlashCommandBuilder()
    .setName("announce")
    .setDescription("Send a professional announcement.")
    .addStringOption(option =>
      option
        .setName("message")
        .setDescription("The announcement message.")
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  new SlashCommandBuilder()
    .setName("announceurgent")
    .setDescription("Send an urgent announcement with @everyone.")
    .addStringOption(option =>
      option
        .setName("message")
        .setDescription("The urgent announcement message.")
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  new SlashCommandBuilder()
    .setName("sendabout")
    .setDescription("Send a custom embed message to the about-us channel.")
    .addStringOption(option =>
      option
        .setName("title")
        .setDescription("The title of the about-us message.")
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("description")
        .setDescription("The body text of the about-us message.")
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  new SlashCommandBuilder()
    .setName("ask")
    .setDescription("Submit an anonymous question.")
    .addStringOption(option =>
      option
        .setName("question")
        .setDescription("Your anonymous question.")
        .setRequired(true)
    ),
].map(command => command.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

async function main() {
  try {
    console.log("Registering slash commands...");

    await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
      { body: commands }
    );

    console.log("Slash commands registered successfully.");
  } catch (error) {
    console.error(error);
  }
}

main();