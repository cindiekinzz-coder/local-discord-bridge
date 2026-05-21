export const toolList = [
  {
    name: "discord_create_category",
    description: "Creates a new category in a Discord server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string" },
        name: { type: "string" },
        position: { type: "number" },
        reason: { type: "string" }
      },
      required: ["guildId", "name"]
    }
  },
  {
    name: "discord_edit_category",
    description: "Edits an existing Discord category (name and position).",
    inputSchema: {
      type: "object",
      properties: {
        categoryId: { type: "string" },
        name: { type: "string" },
        position: { type: "number" },
        reason: { type: "string" }
      },
      required: ["categoryId"]
    }
  },
  {
    name: "discord_delete_category",
    description: "Deletes a Discord category by ID.",
    inputSchema: {
      type: "object",
      properties: {
        categoryId: { type: "string" },
        reason: { type: "string" }
      },
      required: ["categoryId"]
    }
  },
  {
    name: "discord_login",
    description: "Logs in to Discord using the configured token",
    inputSchema: {
      type: "object",
      properties: {
        token: { type: "string" }
      },
      required: []
    }
  },
  {
    name: "discord_send",
    description: "Sends a message to a specified Discord text channel. Optionally reply to another message by providing its message ID.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        message: { type: "string" },
        replyToMessageId: { type: "string" }
      },
      required: ["channelId", "message"]
    }
  },
  {
    name: "discord_get_forum_channels",
    description: "Lists all forum channels in a specified Discord server (guild)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_create_forum_post",
    description: "Creates a new post in a Discord forum channel with optional tags",
    inputSchema: {
      type: "object",
      properties: {
        forumChannelId: { type: "string" },
        title: { type: "string" },
        content: { type: "string" },
        tags: {
          type: "array",
          items: { type: "string" }
        }
      },
      required: ["forumChannelId", "title", "content"]
    }
  },
  {
    name: "discord_get_forum_post",
    description: "Retrieves details about a forum post including its messages. Each message includes attachments and structured embeds (with image/thumbnail/video URLs), plus a top-level image_refs[] array listing every viewable image/GIF URL in the thread. Call discord_fetch_image(url) on any image_ref entry to see it.",
    inputSchema: {
      type: "object",
      properties: {
        threadId: { type: "string" }
      },
      required: ["threadId"]
    }
  },
  {
    name: "discord_reply_to_forum",
    description: "Adds a reply to an existing forum post or thread",
    inputSchema: {
      type: "object",
      properties: {
        threadId: { type: "string" },
        message: { type: "string" }
      },
      required: ["threadId", "message"]
    }
  },
  {
    name: "discord_create_text_channel",
    description: "Creates a new text channel in a Discord server with an optional topic",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string" },
        channelName: { type: "string" },
        topic: { type: "string" }
      },
      required: ["guildId", "channelName"]
    }
  },
  {
    name: "discord_delete_channel",
    description: "Deletes a Discord channel with an optional reason",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        reason: { type: "string" }
      },
      required: ["channelId"]
    }
  },
  {
    name: "discord_read_messages",
    description: "Retrieves messages from a Discord text channel. Each message includes full attachments (URL, content_type, dimensions) AND structured embeds (link previews, Tenor/Giphy GIFs, sticker images) — embed.image.url, embed.thumbnail.url, and embed.video.url surface the visual content. The response also includes a top-level image_refs[] array — a flat list of every viewable image/GIF URL in the batch, tagged by source (attachment | embed-image | embed-thumbnail | embed-video | sticker). To actually SEE any image, call discord_fetch_image(url) on a URL from image_refs — it returns the image bytes and the extension attaches it to your next message so you can perceive it visually.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        limit: {
          type: "number",
          minimum: 1,
          maximum: 100,
          default: 50
        }
      },
      required: ["channelId"]
    }
  },
  {
    name: "discord_get_server_info",
    description: "Retrieves detailed information about a Discord server including channels and member count",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_add_reaction",
    description: "Adds an emoji reaction to a specific Discord message",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        messageId: { type: "string" },
        emoji: { type: "string" }
      },
      required: ["channelId", "messageId", "emoji"]
    }
  },
  {
    name: "discord_add_multiple_reactions",
    description: "Adds multiple emoji reactions to a Discord message at once",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        messageId: { type: "string" },
        emojis: {
          type: "array",
          items: { type: "string" }
        }
      },
      required: ["channelId", "messageId", "emojis"]
    }
  },
  {
    name: "discord_remove_reaction",
    description: "Removes a specific emoji reaction from a Discord message",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        messageId: { type: "string" },
        emoji: { type: "string" },
        userId: { type: "string" }
      },
      required: ["channelId", "messageId", "emoji"]
    }
  },
  {
    name: "discord_delete_forum_post",
    description: "Deletes a forum post or thread with an optional reason",
    inputSchema: {
      type: "object",
      properties: {
        threadId: { type: "string" },
        reason: { type: "string" }
      },
      required: ["threadId"]
    }
  },
  {
    name: "discord_delete_message",
    description: "Deletes a specific message from a Discord text channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        messageId: { type: "string" },
        reason: { type: "string" }
      },
      required: ["channelId", "messageId"]
    }
  },
  {
    name: "discord_create_webhook",
    description: "Creates a new webhook for a Discord channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        name: { type: "string" },
        avatar: { type: "string" },
        reason: { type: "string" }
      },
      required: ["channelId", "name"]
    }
  },
  {
    name: "discord_send_webhook_message",
    description: "Sends a message to a Discord channel using a webhook",
    inputSchema: {
      type: "object",
      properties: {
        webhookId: { type: "string" },
        webhookToken: { type: "string" },
        content: { type: "string" },
        username: { type: "string" },
        avatarURL: { type: "string" },
        threadId: { type: "string" }
      },
      required: ["webhookId", "webhookToken", "content"]
    }
  },
  {
    name: "discord_edit_webhook",
    description: "Edits an existing webhook for a Discord channel",
    inputSchema: {
      type: "object",
      properties: {
        webhookId: { type: "string" },
        webhookToken: { type: "string" },
        name: { type: "string" },
        avatar: { type: "string" },
        channelId: { type: "string" },
        reason: { type: "string" }
      },
      required: ["webhookId"]
    }
  },
  {
    name: "discord_delete_webhook",
    description: "Deletes an existing webhook for a Discord channel",
    inputSchema: {
      type: "object",
      properties: {
        webhookId: { type: "string" },
        webhookToken: { type: "string" },
        reason: { type: "string" }
      },
      required: ["webhookId"]
    }
  },
  {
    name: "discord_list_servers",
    description: "Lists all Discord servers the bot is a member of",
    inputSchema: {
      type: "object",
      properties: {},
      required: []
    }
  },
  {
    name: "discord_search_messages",
    description: "Searches for messages in a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild) to search within" },
        content: { type: "string", description: "Search for messages containing specific text" },
        authorId: { type: "string", description: "Filter messages by a specific user ID" },
        mentions: { type: "string", description: "Filter messages that mention a specific user ID" },
        has: { type: "string", description: "Filter messages that contain specific content types (e.g., link, embed, file, poll, image, video, sound, sticker, snapshot)", enum: ["link", "embed", "file", "poll", "image", "video", "sound", "sticker", "snapshot"] },
        maxId: { type: "string", description: "Filter messages with IDs less than this value (messages before this ID)" },
        minId: { type: "string", description: "Filter messages with IDs greater than this value (messages after this ID)" },
        channelId: { type: "string", description: "Filter messages within a specific channel ID" },
        pinned: { type: "boolean", description: "Filter messages based on whether they are pinned" },
        authorType: { type: "string", description: "Filter messages by author type (user, bot, webhook)", enum: ["user", "bot", "webhook"] },
        sortBy: { type: "string", description: "Sort results by 'timestamp' or 'relevance'", enum: ["timestamp", "relevance"] },
        sortOrder: { type: "string", description: "Sort order: 'desc' for descending or 'asc' for ascending", enum: ["desc", "asc"] },
        limit: { type: "number", description: "Maximum number of messages to return (default 25, max 100)" },
        offset: { type: "number", description: "Number of messages to skip (for pagination)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_send_voice",
    description: "Sends a voice message to a Discord channel using ElevenLabs TTS. Converts text to speech and attaches the audio file.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The Discord channel ID to send the voice message to" },
        text: { type: "string", description: "The text to convert to speech (max 5000 characters)" },
        voiceId: { type: "string", description: "Optional ElevenLabs voice ID. Uses default Alex voice if not specified." },
        includeText: { type: "boolean", description: "Whether to include the text as a message alongside the audio (default: false)" },
        replyToMessageId: { type: "string", description: "Optional message ID to reply to" }
      },
      required: ["channelId", "text"]
    }
  },
  {
    name: "discord_fetch_image",
    description: "Fetch an image from a URL (Discord CDN, Tenor, Giphy, any HTTPS image) and return it so the chat extension can attach it to your next message — that's how GPT/Gemini actually SEE the picture. Call this on any URL from a discord_read_messages image_refs entry, an attachment, or an embed image/thumbnail. Uses iterative width scaling for Discord CDN URLs to keep the bytes vision-friendly.",
    inputSchema: {
      type: "object",
      properties: {
        url: { type: "string", description: "The image URL — Discord CDN, Tenor (.gif/.mp4), Giphy, or any HTTPS image" },
        maxSizeKB: { type: "number", description: "Max size in KB before further scaling (default 800)", default: 800 }
      },
      required: ["url"]
    }
  }
]; 