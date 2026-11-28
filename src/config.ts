import dotenv from "dotenv";

dotenv.config();

const { DISCORD_TOKEN, DISCORD_CLIENT_ID, BAN_CHANNEL, NOTIFICATION_CHANNEL } = process.env;

if (!DISCORD_TOKEN || !DISCORD_CLIENT_ID || !BAN_CHANNEL ||  !NOTIFICATION_CHANNEL) {
    throw new Error("Missing environment variables");
}

if (BAN_CHANNEL === NOTIFICATION_CHANNEL) throw new Error("BAN_CHANNEL and NOTIFICATION_CHANNEL must be different");

export const config = {
    DISCORD_TOKEN,
    DISCORD_CLIENT_ID,
    BAN_CHANNEL,
    NOTIFICATION_CHANNEL
};
