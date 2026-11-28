/**
 * This module contains all methods specified in the Bot API.
 *
 * @module
 */

import type { ApiMethod } from './format.ts'

const getUpdates: ApiMethod = {
  name: 'getUpdates',
  description: {
    markdown: 'Use this method to receive incoming updates using long polling ([wiki](https://en.wikipedia.org/wiki/Push_technology#Long_polling)). Returns an Array of [Update](https://core.telegram.org/bots/api#update) objects.\n\n> **Notes**\n> \n> **1.** This method will not work if an outgoing webhook is set up.\n> \n> **2.** In order to avoid getting duplicate updates, recalculate _offset_ after each server response.',
  },
  parameters: [
    {
      name: 'offset',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the first update to be returned. Must be greater by one than the highest among the identifiers of previously received updates. By default, updates starting with the earliest unconfirmed update are returned. An update is considered confirmed as soon as [getUpdates](https://core.telegram.org/bots/api#getupdates) is called with an _offset_ higher than its _update\\_id_. The negative offset can be specified to retrieve updates starting from _\\-offset_ update from the end of the updates queue. All previous updates will be forgotten.',
      },
      required: false,
    },
    {
      name: 'limit',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Limits the number of updates to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
      },
      required: false,
    },
    {
      name: 'timeout',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Timeout in seconds for long polling. Defaults to 0, i.e. usual short polling. Should be positive; short polling should be used for testing purposes only.',
      },
      required: false,
    },
    {
      name: 'allowed_updates',
      type: {
        type: 'array',
        of: {
          type: 'str',
        },
      },
      description: {
        markdown: 'An array of the update types you want your bot to receive. For example, specify `["message", "edited_channel_post", "callback_query"]` to only receive updates of these types. See [Update](https://core.telegram.org/bots/api#update) for a complete list of available update types. Specify an empty list to receive all update types except _chat\\_member_, _message\\_reaction_, and _message\\_reaction\\_count_ (default). If not specified, the previous setting will be used.\n\nPlease note that this parameter doesn\'t affect updates created before the call to getUpdates, so unwanted updates may be received for a short period of time.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'array',
    of: {
      type: 'api-type',
      name: 'Update',
    },
  },
}

const setWebhook: ApiMethod = {
  name: 'setWebhook',
  description: {
    markdown: 'Use this method to specify a URL and receive incoming updates via an outgoing webhook. Whenever there is an update for the bot, we will send an HTTPS POST request to the specified URL, containing a JSON-serialized [Update](https://core.telegram.org/bots/api#update). In case of an unsuccessful request (a request with response [HTTP status code](https://en.wikipedia.org/wiki/List_of_HTTP_status_codes) different from `2XY`), we will repeat the request and give up after a reasonable number of attempts. Returns _True_ on success.\n\nIf you\'d like to make sure that the webhook was set by you, you can specify secret data in the parameter _secret\\_token_. If specified, the request will contain a header “X-Telegram-Bot-Api-Secret-Token” with the secret token as content.\n\n> **Notes**\n> \n> **1.** You will not be able to receive updates using [getUpdates](https://core.telegram.org/bots/api#getupdates) for as long as an outgoing webhook is set up.\n> \n> **2.** To use a self-signed certificate, you need to upload your [public key certificate](https://core.telegram.org/bots/self-signed) using the _certificate_ parameter. Please upload it as InputFile; sending a String will not work.\n> \n> **3.** Ports currently supported _for webhooks_: **443, 80, 88, 8443**.\n> \n> If you\'re having any trouble setting up webhooks, please check out this [amazing guide to webhooks](https://core.telegram.org/bots/webhooks).',
  },
  parameters: [
    {
      name: 'url',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'HTTPS URL to send updates to. Use an empty string to remove webhook integration.',
      },
      required: true,
    },
    {
      name: 'certificate',
      type: {
        type: 'input-file',
      },
      description: {
        markdown: 'Upload your public key certificate so that the root certificate in use can be checked. See our [self-signed guide](https://core.telegram.org/bots/self-signed) for details.',
      },
      required: false,
    },
    {
      name: 'ip_address',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'The fixed IP address which will be used to send webhook requests instead of the IP address resolved through DNS',
      },
      required: false,
    },
    {
      name: 'max_connections',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery, 1-100. Defaults to _40_. Use lower values to limit the load on your bot\'s server, and higher values to increase your bot\'s throughput.',
      },
      required: false,
    },
    {
      name: 'allowed_updates',
      type: {
        type: 'array',
        of: {
          type: 'str',
        },
      },
      description: {
        markdown: 'An array of the update types you want your bot to receive. For example, specify `["message", "edited_channel_post", "callback_query"]` to only receive updates of these types. See [Update](https://core.telegram.org/bots/api#update) for a complete list of available update types. Specify an empty list to receive all update types except _chat\\_member_, _message\\_reaction_, and _message\\_reaction\\_count_ (default). If not specified, the previous setting will be used.\n\nPlease note that this parameter doesn\'t affect updates created before the call to setWebhook, so unwanted updates may be received for a short period of time.',
      },
      required: false,
    },
    {
      name: 'drop_pending_updates',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to drop all pending updates',
      },
      required: false,
    },
    {
      name: 'secret_token',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'A secret token to be sent in a header “X-Telegram-Bot-Api-Secret-Token” in every webhook request, 1-256 characters. Only characters `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed. The header is useful to ensure that the request comes from a webhook set by you.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteWebhook: ApiMethod = {
  name: 'deleteWebhook',
  description: {
    markdown: 'Use this method to remove webhook integration if you decide to switch back to [getUpdates](https://core.telegram.org/bots/api#getupdates). Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'drop_pending_updates',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to drop all pending updates',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getWebhookInfo: ApiMethod = {
  name: 'getWebhookInfo',
  description: {
    markdown: 'Use this method to get the current webhook status. Requires no parameters. On success, returns a [WebhookInfo](https://core.telegram.org/bots/api#webhookinfo) object. If the bot is using [getUpdates](https://core.telegram.org/bots/api#getupdates), it will return an object with the _url_ field empty.',
  },
  parameters: [],
  returnType: {
    type: 'api-type',
    name: 'WebhookInfo',
  },
}

const getMe: ApiMethod = {
  name: 'getMe',
  description: {
    markdown: 'A simple method for testing your bot\'s authentication token. Requires no parameters. Returns information about the bot in the form of a [BotFullInfo](https://core.telegram.org/bots/api#botfullinfo) object.',
  },
  parameters: [],
  returnType: {
    type: 'api-type',
    name: 'BotFullInfo',
  },
}

const logOut: ApiMethod = {
  name: 'logOut',
  description: {
    markdown: 'Use this method to log out from the cloud Bot API server before launching the bot locally. You **must** log out the bot before running it locally; otherwise, there is no guarantee that the bot will receive updates. After a successful call, you can immediately log in on a local server, but will not be able to log back in to the cloud Bot API server for 10 minutes. Returns _True_ on success. Requires no parameters.',
  },
  parameters: [],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const close: ApiMethod = {
  name: 'close',
  description: {
    markdown: 'Use this method to close the bot instance before moving it from one local server to another. You need to delete the webhook before calling this method to ensure that the bot isn\'t launched again after server restart. The method will return error 429 in the first 10 minutes after the bot is launched. Returns _True_ on success. Requires no parameters.',
  },
  parameters: [],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const sendMessage: ApiMethod = {
  name: 'sendMessage',
  description: {
    markdown: 'Use this method to send text messages. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'text',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Text of the message to be sent, 1-4096 characters after entities parsing',
      },
      required: true,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in message text, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'link_preview_options',
      type: {
        type: 'api-type',
        name: 'LinkPreviewOptions',
      },
      description: {
        markdown: 'Link preview generation options for the message',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const forwardMessage: ApiMethod = {
  name: 'forwardMessage',
  description: {
    markdown: 'Use this method to forward messages of any kind. Service messages and messages with protected content can\'t be forwarded. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be forwarded; required if the message is forwarded to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'from_chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the chat where the original message was sent (or username of the target bot, supergroup, or channel in the format `@username`)',
      },
      required: true,
    },
    {
      name: 'video_start_timestamp',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'New start timestamp for the forwarded video in the message',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the forwarded message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; only available when forwarding to private chats',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only',
      },
      required: false,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Message identifier in the chat specified in _from\\_chat\\_id_',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const forwardMessages: ApiMethod = {
  name: 'forwardMessages',
  description: {
    markdown: 'Use this method to forward multiple messages of any kind. If some of the specified messages can\'t be found or forwarded, they are skipped. Service messages and messages with protected content can\'t be forwarded. Album grouping is kept for forwarded messages. On success, an Array of [MessageId](https://core.telegram.org/bots/api#messageid) of the sent messages is returned.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the messages will be forwarded; required if the messages are forwarded to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'from_chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the chat where the original messages were sent (or username of the target bot, supergroup, or channel in the format `@username`)',
      },
      required: true,
    },
    {
      name: 'message_ids',
      type: {
        type: 'array',
        of: {
          type: 'int32',
        },
      },
      description: {
        markdown: 'An array of 1-100 identifiers of messages in the chat _from\\_chat\\_id_ to forward. The identifiers must be specified in a strictly increasing order.',
      },
      required: true,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the messages [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the forwarded messages from forwarding and saving',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'array',
    of: {
      type: 'api-type',
      name: 'MessageId',
    },
  },
}

const copyMessage: ApiMethod = {
  name: 'copyMessage',
  description: {
    markdown: 'Use this method to copy messages of any kind. Service messages, paid media messages, giveaway messages, giveaway winners messages, invoice messages, and widget messages can\'t be copied. A quiz [poll](https://core.telegram.org/bots/api#poll) can be copied only if the value of the field _correct\\_option\\_ids_ is known to the bot. The method is analogous to the method [forwardMessage](https://core.telegram.org/bots/api#forwardmessage), but the copied message doesn\'t have a link to the original message. Returns the [MessageId](https://core.telegram.org/bots/api#messageid) of the sent message on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'from_chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the chat where the original message was sent (or username of the target bot, supergroup, or channel in the format `@username`)',
      },
      required: true,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Message identifier in the chat specified in _from\\_chat\\_id_',
      },
      required: true,
    },
    {
      name: 'video_start_timestamp',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'New start timestamp for the copied video in the message',
      },
      required: false,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New caption for media, 0-1024 characters after entities parsing. If not specified, the original caption is kept.',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the new caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the new caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'show_caption_above_media',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the caption must be shown above the message media. Ignored if a new caption isn\'t specified.',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; only available when copying to private chats',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'MessageId',
  },
}

const copyMessages: ApiMethod = {
  name: 'copyMessages',
  description: {
    markdown: 'Use this method to copy messages of any kind. If some of the specified messages can\'t be found or copied, they are skipped. Service messages, paid media messages, giveaway messages, giveaway winners messages, invoice messages, and widget messages can\'t be copied. A quiz [poll](https://core.telegram.org/bots/api#poll) can be copied only if the value of the field _correct\\_option\\_ids_ is known to the bot. The method is analogous to the method [forwardMessages](https://core.telegram.org/bots/api#forwardmessages), but the copied messages don\'t have a link to the original message. Album grouping is kept for copied messages. On success, an Array of [MessageId](https://core.telegram.org/bots/api#messageid) of the sent messages is returned.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the messages will be sent; required if the messages are sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'from_chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the chat where the original messages were sent (or username of the target bot, supergroup, or channel in the format `@username`)',
      },
      required: true,
    },
    {
      name: 'message_ids',
      type: {
        type: 'array',
        of: {
          type: 'int32',
        },
      },
      description: {
        markdown: 'An array of 1-100 identifiers of messages in the chat _from\\_chat\\_id_ to copy. The identifiers must be specified in a strictly increasing order.',
      },
      required: true,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the messages [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent messages from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'remove_caption',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to copy the messages without their captions',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'array',
    of: {
      type: 'api-type',
      name: 'MessageId',
    },
  },
}

const sendPhoto: ApiMethod = {
  name: 'sendPhoto',
  description: {
    markdown: 'Use this method to send photos. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'photo',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Photo to send. Pass a file\\_id as String to send a photo that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a photo from the Internet, or upload a new photo using multipart/form-data. The photo must be at most 10 MB in size. The photo\'s width and height must not exceed 10000 in total. Width and height ratio must be at most 20. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: true,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Photo caption (may also be used when resending photos by _file\\_id_), 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'show_caption_above_media',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the caption must be shown above the message media',
      },
      required: false,
    },
    {
      name: 'has_spoiler',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the photo needs to be covered with a spoiler animation',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendLivePhoto: ApiMethod = {
  name: 'sendLivePhoto',
  description: {
    markdown: 'Use this method to send live photos. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'live_photo',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Live photo video to send. The video must be no longer than 10 seconds and must not exceed 10 MB in size. Pass a file\\_id as String to send a video that exists on the Telegram servers (recommended) or upload a new video using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Sending live photos by a URL is currently unsupported.',
      },
      required: true,
    },
    {
      name: 'photo',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'The static photo to send. Pass a file\\_id as String to send a photo that exists on the Telegram servers (recommended) or upload a new photo using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Sending live photos by a URL is currently unsupported.',
      },
      required: true,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Live photo caption (may also be used when resending live photos by _file\\_id_), 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the live photo caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'show_caption_above_media',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the caption must be shown above the message media',
      },
      required: false,
    },
    {
      name: 'has_spoiler',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the live photo needs to be covered with a spoiler animation',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendAudio: ApiMethod = {
  name: 'sendAudio',
  description: {
    markdown: 'Use this method to send audio files, if you want Telegram clients to display them in the music player. Your audio must be in the .MP3 or .M4A format. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. Bots can currently send audio files of up to 50 MB in size; this limit may be changed in the future.\n\nFor sending voice messages, use the [sendVoice](https://core.telegram.org/bots/api#sendvoice) method instead.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'audio',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Audio file to send. Pass a file\\_id as String to send an audio file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get an audio file from the Internet, or upload a new one using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: true,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Audio caption, 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'duration',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Duration of the audio in seconds',
      },
      required: false,
    },
    {
      name: 'performer',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Performer',
      },
      required: false,
    },
    {
      name: 'title',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Track name',
      },
      required: false,
    },
    {
      name: 'thumbnail',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail\'s width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can\'t be reused and can only be uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendDocument: ApiMethod = {
  name: 'sendDocument',
  description: {
    markdown: 'Use this method to send general files. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. Bots can currently send files of any type of up to 50 MB in size; this limit may be changed in the future.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'document',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'File to send. Pass a file\\_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: true,
    },
    {
      name: 'thumbnail',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail\'s width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can\'t be reused and can only be uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: false,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Document caption (may also be used when resending documents by _file\\_id_), 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'disable_content_type_detection',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Disables automatic server-side content type detection for files uploaded using multipart/form-data',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendVideo: ApiMethod = {
  name: 'sendVideo',
  description: {
    markdown: 'Use this method to send video files; Telegram clients support MPEG4 videos (other formats may be sent as [Document](https://core.telegram.org/bots/api#document)). On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. Bots can currently send video files of up to 50 MB in size; this limit may be changed in the future.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'video',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Video to send. Pass a file\\_id as String to send a video that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a video from the Internet, or upload a new video using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: true,
    },
    {
      name: 'duration',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Duration of sent video in seconds',
      },
      required: false,
    },
    {
      name: 'width',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Video width',
      },
      required: false,
    },
    {
      name: 'height',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Video height',
      },
      required: false,
    },
    {
      name: 'thumbnail',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail\'s width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can\'t be reused and can only be uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: false,
    },
    {
      name: 'cover',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Cover for the video in the message. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: false,
    },
    {
      name: 'start_timestamp',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Start timestamp for the video in the message',
      },
      required: false,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Video caption (may also be used when resending videos by _file\\_id_), 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'show_caption_above_media',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the caption must be shown above the message media',
      },
      required: false,
    },
    {
      name: 'has_spoiler',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the video needs to be covered with a spoiler animation',
      },
      required: false,
    },
    {
      name: 'supports_streaming',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the uploaded video is suitable for streaming',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendAnimation: ApiMethod = {
  name: 'sendAnimation',
  description: {
    markdown: 'Use this method to send animation files (GIF or H.264/MPEG-4 AVC video without sound). On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. Bots can currently send animation files of up to 50 MB in size; this limit may be changed in the future.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'animation',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Animation to send. Pass a file\\_id as String to send an animation that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get an animation from the Internet, or upload a new animation using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: true,
    },
    {
      name: 'duration',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Duration of sent animation in seconds',
      },
      required: false,
    },
    {
      name: 'width',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Animation width',
      },
      required: false,
    },
    {
      name: 'height',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Animation height',
      },
      required: false,
    },
    {
      name: 'thumbnail',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail\'s width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can\'t be reused and can only be uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: false,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Animation caption (may also be used when resending animations by _file\\_id_), 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'show_caption_above_media',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the caption must be shown above the message media',
      },
      required: false,
    },
    {
      name: 'has_spoiler',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the animation needs to be covered with a spoiler animation',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendVoice: ApiMethod = {
  name: 'sendVoice',
  description: {
    markdown: 'Use this method to send audio files, if you want Telegram clients to display the file as a playable voice message. For this to work, your audio must be in an .OGG file encoded with OPUS, or in .MP3 format, or in .M4A format (other formats may be sent as [Audio](https://core.telegram.org/bots/api#audio) or [Document](https://core.telegram.org/bots/api#document)). On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. Bots can currently send voice messages of up to 50 MB in size; this limit may be changed in the future.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'voice',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Audio file to send. Pass a file\\_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: true,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Voice message caption, 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'duration',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Duration of the voice message in seconds',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendVideoNote: ApiMethod = {
  name: 'sendVideoNote',
  description: {
    markdown: 'Use this method to send a rounded square MPEG4 video up to 1 minute long. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'video_note',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Video note to send. Pass a file\\_id as String to send a video note that exists on the Telegram servers (recommended) or upload a new video using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Sending video notes by a URL is currently unsupported.',
      },
      required: true,
    },
    {
      name: 'duration',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Duration of sent video in seconds',
      },
      required: false,
    },
    {
      name: 'length',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Video width and height, i.e. diameter of the video message',
      },
      required: false,
    },
    {
      name: 'thumbnail',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail\'s width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can\'t be reused and can only be uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendWidget: ApiMethod = {
  name: 'sendWidget',
  description: {
    markdown: 'Use this method to send a message with an [HTML widget](https://core.telegram.org/bots/widgets). Currently, in the production environment, widgets can be sent only to private chats, and sent widgets automatically have protected content and therefore can\'t be forwarded. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'html',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'HTML code of the widget, 1-32768 bytes. The code must not exceed 4096 bytes when compressed by zlib with the maximum compression level.',
      },
      required: true,
    },
    {
      name: 'width',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Width of the widget in logical pixels; omit if the widget must occupy the whole width of the message bubble. The width is clamped by the app to the range from 200 to the maximum width of the message bubble.',
      },
      required: false,
    },
    {
      name: 'height',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Height of the widget in logical pixels; omit if the height of the widget isn\'t fixed. The height is clamped by the app to the range 50-600.',
      },
      required: false,
    },
    {
      name: 'public_data',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Public data of the widget, 0-1024 bytes, which will be available wherever the widget is shown. If the widget is shared, then all messages with it will have the same public data.',
      },
      required: false,
    },
    {
      name: 'chat_data',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Data of the widget, which is specific to the message, 0-1024 bytes',
      },
      required: false,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Widget caption, 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the widget caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'show_caption_above_media',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the caption must be shown above the widget',
      },
      required: false,
    },
    {
      name: 'allow_queries',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow the widget to send queries to the bot',
      },
      required: false,
    },
    {
      name: 'is_shared',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to create a shared widget, which can be sent again using the method [sendSharedWidget](https://core.telegram.org/bots/api#sendsharedwidget)',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendSharedWidget: ApiMethod = {
  name: 'sendSharedWidget',
  description: {
    markdown: 'Use this method to resend a shared widget created by the bot. Currently, in the production environment, widgets can be sent only to private chats, and sent widgets automatically have protected content and therefore can\'t be forwarded. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'widget_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the shared widget',
      },
      required: true,
    },
    {
      name: 'chat_data',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Data of the widget, which is specific to the message, 0-1024 bytes',
      },
      required: false,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Widget caption, 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the widget caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'show_caption_above_media',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the caption must be shown above the widget',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendPaidMedia: ApiMethod = {
  name: 'sendPaidMedia',
  description: {
    markdown: 'Use this method to send paid media. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. If the chat is a channel, all Telegram Star proceeds from this media will be credited to the chat\'s balance. Otherwise, they will be credited to the bot\'s balance.',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'star_count',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The number of Telegram Stars that must be paid to buy access to the media; 1-25000',
      },
      required: true,
    },
    {
      name: 'media',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'InputPaidMedia',
        },
      },
      description: {
        markdown: 'An array describing the media to be sent; up to 10 items',
      },
      required: true,
    },
    {
      name: 'payload',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Bot-defined paid media payload, 0-128 bytes. This will not be displayed to the user; use it for your internal processes.',
      },
      required: false,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Media caption, 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the media caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'show_caption_above_media',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the caption must be shown above the message media',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendMediaGroup: ApiMethod = {
  name: 'sendMediaGroup',
  description: {
    markdown: 'Use this method to send a group of photos, live photos, videos, documents or audios as an album. Documents and audio files can only be grouped in an album with messages of the same type. On success, an Array of [Message](https://core.telegram.org/bots/api#message) objects that were sent is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the messages will be sent; required if the messages are sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'media',
      type: {
        type: 'array',
        of: {
          type: 'union',
          types: [
            {
              type: 'api-type',
              name: 'InputMediaAudio',
            },
            {
              type: 'api-type',
              name: 'InputMediaDocument',
            },
            {
              type: 'api-type',
              name: 'InputMediaLivePhoto',
            },
            {
              type: 'api-type',
              name: 'InputMediaPhoto',
            },
            {
              type: 'api-type',
              name: 'InputMediaVideo',
            },
          ],
        },
      },
      description: {
        markdown: 'An array describing messages to be sent, must include 2-10 items',
      },
      required: true,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends messages [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent messages from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'array',
    of: {
      type: 'api-type',
      name: 'Message',
    },
  },
}

const sendLocation: ApiMethod = {
  name: 'sendLocation',
  description: {
    markdown: 'Use this method to send a point on the map. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'latitude',
      type: {
        type: 'float',
      },
      description: {
        markdown: 'Latitude of the location',
      },
      required: true,
    },
    {
      name: 'longitude',
      type: {
        type: 'float',
      },
      description: {
        markdown: 'Longitude of the location',
      },
      required: true,
    },
    {
      name: 'horizontal_accuracy',
      type: {
        type: 'float',
      },
      description: {
        markdown: 'The radius of uncertainty for the location, measured in meters; 0-1500',
      },
      required: false,
    },
    {
      name: 'live_period',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Period in seconds during which the location will be updated (see [Live Locations](https://telegram.org/blog/live-locations)), must be between 60 and 86400, or 0x7FFFFFFF for live locations that can be edited indefinitely. Must be 0 for ephemeral messages.',
      },
      required: false,
    },
    {
      name: 'heading',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      },
      required: false,
    },
    {
      name: 'proximity_alert_radius',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendVenue: ApiMethod = {
  name: 'sendVenue',
  description: {
    markdown: 'Use this method to send information about a venue. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'latitude',
      type: {
        type: 'float',
      },
      description: {
        markdown: 'Latitude of the venue',
      },
      required: true,
    },
    {
      name: 'longitude',
      type: {
        type: 'float',
      },
      description: {
        markdown: 'Longitude of the venue',
      },
      required: true,
    },
    {
      name: 'title',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Name of the venue',
      },
      required: true,
    },
    {
      name: 'address',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Address of the venue',
      },
      required: true,
    },
    {
      name: 'foursquare_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Foursquare identifier of the venue',
      },
      required: false,
    },
    {
      name: 'foursquare_type',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
      },
      required: false,
    },
    {
      name: 'google_place_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Google Places identifier of the venue',
      },
      required: false,
    },
    {
      name: 'google_place_type',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendContact: ApiMethod = {
  name: 'sendContact',
  description: {
    markdown: 'Use this method to send phone contacts. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'phone_number',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Contact\'s phone number',
      },
      required: true,
    },
    {
      name: 'first_name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Contact\'s first name',
      },
      required: true,
    },
    {
      name: 'last_name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Contact\'s last name',
      },
      required: false,
    },
    {
      name: 'vcard',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendPoll: ApiMethod = {
  name: 'sendPoll',
  description: {
    markdown: 'Use this method to send a native poll. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. Polls can\'t be sent to channel direct messages chats.',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'question',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Poll question, 1-300 characters',
      },
      required: true,
    },
    {
      name: 'question_parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the question. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. Currently, only custom emoji entities are allowed.',
      },
      required: false,
    },
    {
      name: 'question_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the poll question. It can be specified instead of _question\\_parse\\_mode_.',
      },
      required: false,
    },
    {
      name: 'options',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'InputPollOption',
        },
      },
      description: {
        markdown: 'An array of 1-12 answer options',
      },
      required: true,
    },
    {
      name: 'is_anonymous',
      type: {
        type: 'bool',
      },
      description: {
        markdown: '_True_, if the poll needs to be anonymous, defaults to _True_',
      },
      required: false,
    },
    {
      name: 'type',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'quiz',
          },
          {
            type: 'str',
            literal: 'regular',
          },
        ],
      },
      description: {
        markdown: 'Poll type, “quiz” or “regular”, defaults to “regular”',
      },
      required: false,
    },
    {
      name: 'allows_multiple_answers',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the poll allows multiple answers, defaults to _False_',
      },
      required: false,
    },
    {
      name: 'allows_revoting',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the poll allows changing the chosen answer options, defaults to _False_ for quizzes and to _True_ for regular polls',
      },
      required: false,
    },
    {
      name: 'shuffle_options',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the poll options must be shown in random order',
      },
      required: false,
    },
    {
      name: 'allow_adding_options',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if answer options can be added to the poll after creation; not supported for anonymous polls and quizzes',
      },
      required: false,
    },
    {
      name: 'hide_results_until_closes',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if poll results must be shown only after the poll closes',
      },
      required: false,
    },
    {
      name: 'members_only',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if voting is limited to users who have been members of the chat where the poll is being sent for more than 24 hours; for channel chats only',
      },
      required: false,
    },
    {
      name: 'country_codes',
      type: {
        type: 'array',
        of: {
          type: 'str',
        },
      },
      description: {
        markdown: 'An array of 0-12 two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes indicating the countries from which users can vote in the poll; for channel chats only. Use “FT” as a country code to allow users with anonymous numbers to vote. If omitted or empty, then users from any country can participate in the poll.',
      },
      required: false,
    },
    {
      name: 'correct_option_ids',
      type: {
        type: 'array',
        of: {
          type: 'int32',
        },
      },
      description: {
        markdown: 'An array of monotonically increasing 0-based identifiers of the correct answer options, required for polls in quiz mode',
      },
      required: false,
    },
    {
      name: 'explanation',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing',
      },
      required: false,
    },
    {
      name: 'explanation_parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'explanation_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the poll explanation. It can be specified instead of _explanation\\_parse\\_mode_.',
      },
      required: false,
    },
    {
      name: 'explanation_media',
      type: {
        type: 'api-type',
        name: 'InputPollMedia',
      },
      description: {
        markdown: 'Media added to the quiz explanation',
      },
      required: false,
    },
    {
      name: 'open_period',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Amount of time in seconds the poll will be active after creation, 5-2628000. Can\'t be used together with _close\\_date_.',
      },
      required: false,
    },
    {
      name: 'close_date',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 2628000 seconds in the future. Can\'t be used together with _open\\_period_.',
      },
      required: false,
    },
    {
      name: 'is_closed',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the poll needs to be immediately closed. This can be useful for poll preview.',
      },
      required: false,
    },
    {
      name: 'description',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Description of the poll to be sent, 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'description_parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the poll description. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'description_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the poll description, which can be specified instead of _description\\_parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'media',
      type: {
        type: 'api-type',
        name: 'InputPollMedia',
      },
      description: {
        markdown: 'Media added to the poll description',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendChecklist: ApiMethod = {
  name: 'sendChecklist',
  description: {
    markdown: 'Use this method to send a checklist on behalf of a connected business account. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: true,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot in the format `@username`',
      },
      required: true,
    },
    {
      name: 'checklist',
      type: {
        type: 'api-type',
        name: 'InputChecklist',
      },
      description: {
        markdown: 'An object for the checklist to send',
      },
      required: true,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message silently. Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'An object for description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendDice: ApiMethod = {
  name: 'sendDice',
  description: {
    markdown: 'Use this method to send an animated emoji that will display a random value. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'emoji',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: '🎲',
          },
          {
            type: 'str',
            literal: '🎯',
          },
          {
            type: 'str',
            literal: '🏀',
          },
          {
            type: 'str',
            literal: '⚽',
          },
          {
            type: 'str',
            literal: '🎳',
          },
          {
            type: 'str',
            literal: '🎰',
          },
        ],
      },
      description: {
        markdown: 'Emoji on which the dice throw animation is based. Currently, must be one of “![🎲](//telegram.org/img/emoji/40/F09F8EB2.png)”, “![🎯](//telegram.org/img/emoji/40/F09F8EAF.png)”, “![🏀](//telegram.org/img/emoji/40/F09F8F80.png)”, “![⚽](//telegram.org/img/emoji/40/E29ABD.png)”, “![🎳](//telegram.org/img/emoji/40/F09F8EB3.png)”, or “![🎰](//telegram.org/img/emoji/40/F09F8EB0.png)”. Dice can have values 1-6 for “![🎲](//telegram.org/img/emoji/40/F09F8EB2.png)”, “![🎯](//telegram.org/img/emoji/40/F09F8EAF.png)” and “![🎳](//telegram.org/img/emoji/40/F09F8EB3.png)”, values 1-5 for “![🏀](//telegram.org/img/emoji/40/F09F8F80.png)” and “![⚽](//telegram.org/img/emoji/40/E29ABD.png)”, and values 1-64 for “![🎰](//telegram.org/img/emoji/40/F09F8EB0.png)”. Defaults to “![🎲](//telegram.org/img/emoji/40/F09F8EB2.png)”.',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendMessageDraft: ApiMethod = {
  name: 'sendMessageDraft',
  description: {
    markdown: 'Use this method to stream a partial message to a user while the message is being generated. Note that the streamed draft is ephemeral and acts as a temporary 30-second preview - once the output is finalized, you **must** call [sendMessage](https://core.telegram.org/bots/api#sendmessage) with the complete message to persist it in the user\'s chat. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target private chat',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread',
      },
      required: false,
    },
    {
      name: 'draft_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the message draft; must be non-zero. Changes to drafts with the same identifier are animated. Otherwise, the draft is replaced without animation.',
      },
      required: true,
    },
    {
      name: 'text',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Text of the message to be sent, 0-4096 characters after entities parsing. Pass an empty text to show a “Thinking…” placeholder.',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in message text, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'can_stop',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to show the user a button to stop further drafts. The bot will receive an [Update](https://core.telegram.org/bots/api#update) “stopped\\_message\\_generation” if the user presses the button.',
      },
      required: false,
    },
    {
      name: 'keep_on_stop',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to keep the draft in the chat when the button is pressed. The draft will still disappear after a short time or if the bot sends a message. To fully preserve the partial draft, the bot should send it as a new message.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const sendChatAction: ApiMethod = {
  name: 'sendChatAction',
  description: {
    markdown: 'Use this method when you need to tell the user that something is happening on the bot\'s side. The status is set for 5 seconds or less (when a message arrives from your bot, Telegram clients clear its typing status). Returns _True_ on success.\n\n> Example: The [ImageBot](https://t.me/imagebot) needs some time to process a request and upload the image. Instead of sending a text message along the lines of “Retrieving image, please wait…”, the bot may use [sendChatAction](https://core.telegram.org/bots/api#sendchataction) with _action_ = _upload\\_photo_. The user will see a “sending photo” status for the bot.\n\nWe only recommend using this method when a response from the bot will take a **noticeable** amount of time to arrive.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the action will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot or supergroup in the format `@username`. Channel chats and channel direct messages chats aren\'t supported.',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread or topic of a forum; for supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'action',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'typing',
          },
          {
            type: 'str',
            literal: 'upload_photo',
          },
          {
            type: 'str',
            literal: 'record_video',
          },
          {
            type: 'str',
            literal: 'upload_video',
          },
          {
            type: 'str',
            literal: 'record_voice',
          },
          {
            type: 'str',
            literal: 'upload_voice',
          },
          {
            type: 'str',
            literal: 'upload_document',
          },
          {
            type: 'str',
            literal: 'choose_sticker',
          },
          {
            type: 'str',
            literal: 'find_location',
          },
          {
            type: 'str',
            literal: 'record_video_note',
          },
          {
            type: 'str',
            literal: 'upload_video_note',
          },
        ],
      },
      description: {
        markdown: 'Type of action to broadcast. Choose one, depending on what the user is about to receive: _typing_ for [text messages](https://core.telegram.org/bots/api#sendmessage), _upload\\_photo_ for [photos](https://core.telegram.org/bots/api#sendphoto), _record\\_video_ or _upload\\_video_ for [videos](https://core.telegram.org/bots/api#sendvideo), _record\\_voice_ or _upload\\_voice_ for [voice notes](https://core.telegram.org/bots/api#sendvoice), _upload\\_document_ for [general files](https://core.telegram.org/bots/api#senddocument), _choose\\_sticker_ for [stickers](https://core.telegram.org/bots/api#sendsticker), _find\\_location_ for [location data](https://core.telegram.org/bots/api#sendlocation), _record\\_video\\_note_ or _upload\\_video\\_note_ for [video notes](https://core.telegram.org/bots/api#sendvideonote).',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setMessageReaction: ApiMethod = {
  name: 'setMessageReaction',
  description: {
    markdown: 'Use this method to change the chosen reactions on a message. Service messages of some types can\'t be reacted to. Automatically forwarded messages from a channel to its discussion group have the same available reactions as messages in the channel. Bots can\'t use paid reactions. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the target message. If the message belongs to a media group, the reaction is set to the first non-deleted message in the group instead.',
      },
      required: true,
    },
    {
      name: 'reaction',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'ReactionType',
        },
      },
      description: {
        markdown: 'An array of reaction types to set on the message. Currently, as non-premium users, bots can set up to one reaction per message. A custom emoji reaction can be used if it is either already present on the message or explicitly allowed by chat administrators. Paid reactions can\'t be used by bots.',
      },
      required: false,
    },
    {
      name: 'is_big',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to set the reaction with a big animation',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getUserProfilePhotos: ApiMethod = {
  name: 'getUserProfilePhotos',
  description: {
    markdown: 'Use this method to get a list of profile pictures for a user. Returns a [UserProfilePhotos](https://core.telegram.org/bots/api#userprofilephotos) object.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
    {
      name: 'offset',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Sequential number of the first photo to be returned. By default, all photos are returned.',
      },
      required: false,
    },
    {
      name: 'limit',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'UserProfilePhotos',
  },
}

const getUserProfileAudios: ApiMethod = {
  name: 'getUserProfileAudios',
  description: {
    markdown: 'Use this method to get a list of profile audios for a user. Returns a [UserProfileAudios](https://core.telegram.org/bots/api#userprofileaudios) object.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
    {
      name: 'offset',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Sequential number of the first audio to be returned. By default, all audios are returned.',
      },
      required: false,
    },
    {
      name: 'limit',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Limits the number of audios to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'UserProfileAudios',
  },
}

const setUserEmojiStatus: ApiMethod = {
  name: 'setUserEmojiStatus',
  description: {
    markdown: 'Changes the emoji status for a given user that previously allowed the bot to manage their emoji status via the Mini App method [requestEmojiStatusAccess](https://core.telegram.org/bots/webapps#initializing-mini-apps). Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
    {
      name: 'emoji_status_custom_emoji_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Custom emoji identifier of the emoji status to set. Pass an empty string to remove the status.',
      },
      required: false,
    },
    {
      name: 'emoji_status_expiration_date',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Expiration date of the emoji status, if any',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getFile: ApiMethod = {
  name: 'getFile',
  description: {
    markdown: 'Use this method to get basic information about a file and prepare it for downloading. For the moment, bots can download files of up to 20MB in size. On success, a [File](https://core.telegram.org/bots/api#file) object is returned. The file can then be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`, where `<file_path>` is taken from the response. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api#getfile) again.\n\n**Note:** This function may not preserve the original file name and MIME type. You should save the file\'s MIME type and name (if available) when the File object is received.',
  },
  parameters: [
    {
      name: 'file_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'File identifier to get information about',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'File',
  },
}

const banChatMember: ApiMethod = {
  name: 'banChatMember',
  description: {
    markdown: 'Use this method to ban a user in a group, a supergroup or a channel. In the case of supergroups and channels, the user will not be able to return to the chat on their own using invite links, etc., unless [unbanned](https://core.telegram.org/bots/api#unbanchatmember) first. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target group or username of the target supergroup or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
    {
      name: 'until_date',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Date when the user will be unbanned; Unix time. If the user is banned for more than 366 days or less than 30 seconds from the current time, they are considered to be banned forever. Applied for supergroups and channels only.',
      },
      required: false,
    },
    {
      name: 'revoke_messages',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to delete all messages from the chat for the user that is being removed. If _False_, the user will be able to see messages in the group that were sent before the user was removed. Always _True_ for supergroups and channels.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const unbanChatMember: ApiMethod = {
  name: 'unbanChatMember',
  description: {
    markdown: 'Use this method to unban a previously banned user in a supergroup or channel. The user will **not** return to the group or channel automatically, but will be able to join via link, etc. The bot must be an administrator for this to work. By default, this method guarantees that after the call the user is not a member of the chat, but will be able to join it. So if the user is a member of the chat they will also be **removed** from the chat. If you don\'t want this, use the parameter _only\\_if\\_banned_. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target group or username of the target supergroup or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
    {
      name: 'only_if_banned',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Do nothing if the user is not banned',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const restrictChatMember: ApiMethod = {
  name: 'restrictChatMember',
  description: {
    markdown: 'Use this method to restrict a user in a supergroup. The bot must be an administrator in the supergroup for this to work and must have the appropriate administrator rights. Pass _True_ for all permissions to lift restrictions from a user. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
    {
      name: 'permissions',
      type: {
        type: 'api-type',
        name: 'ChatPermissions',
      },
      description: {
        markdown: 'An object for new user permissions',
      },
      required: true,
    },
    {
      name: 'use_independent_chat_permissions',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if chat permissions are set independently. Otherwise, the _can\\_send\\_other\\_messages_ and _can\\_add\\_web\\_page\\_previews_ permissions will imply the _can\\_send\\_messages_, _can\\_send\\_audios_, _can\\_send\\_documents_, _can\\_send\\_photos_, _can\\_send\\_videos_, _can\\_send\\_video\\_notes_, and _can\\_send\\_voice\\_notes_ permissions; the _can\\_send\\_polls_ permission will imply the _can\\_send\\_messages_ permission.',
      },
      required: false,
    },
    {
      name: 'until_date',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Date when restrictions will be lifted for the user; Unix time. If the user is restricted for more than 366 days or less than 30 seconds from the current time, they are considered to be restricted forever.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const promoteChatMember: ApiMethod = {
  name: 'promoteChatMember',
  description: {
    markdown: 'Use this method to promote or demote a user in a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Pass _False_ for all boolean parameters to demote a user. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
    {
      name: 'is_anonymous',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator\'s presence in the chat is hidden',
      },
      required: false,
    },
    {
      name: 'can_manage_chat',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can access the chat event log, get boost list, see hidden supergroup and channel members, report spam messages, ignore slow mode, and send messages to the chat without paying Telegram Stars. Implied by any other administrator privilege.',
      },
      required: false,
    },
    {
      name: 'can_delete_messages',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can delete messages of other users',
      },
      required: false,
    },
    {
      name: 'can_manage_video_chats',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can manage video chats',
      },
      required: false,
    },
    {
      name: 'can_restrict_members',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can restrict, ban or unban chat members, or access supergroup statistics. For backward compatibility, defaults to _True_ for promotions of channel administrators.',
      },
      required: false,
    },
    {
      name: 'can_promote_members',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can add new administrators with a subset of their own privileges or demote administrators that they have promoted, directly or indirectly (promoted by administrators that were appointed by him)',
      },
      required: false,
    },
    {
      name: 'can_change_info',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can change the chat title, photo and other settings',
      },
      required: false,
    },
    {
      name: 'can_invite_users',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can invite new users to the chat',
      },
      required: false,
    },
    {
      name: 'can_post_stories',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can post stories to the chat',
      },
      required: false,
    },
    {
      name: 'can_edit_stories',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can edit stories posted by other users, post stories to the chat page, pin chat stories, and access the chat\'s story archive',
      },
      required: false,
    },
    {
      name: 'can_delete_stories',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can delete stories posted by other users',
      },
      required: false,
    },
    {
      name: 'can_post_messages',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can post messages in the channel, approve suggested posts, or access channel statistics; for channels only',
      },
      required: false,
    },
    {
      name: 'can_edit_messages',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can edit messages of other users and can pin messages; for channels only',
      },
      required: false,
    },
    {
      name: 'can_pin_messages',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can pin messages; for supergroups only',
      },
      required: false,
    },
    {
      name: 'can_manage_topics',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the user is allowed to create, rename, close, and reopen forum topics; for supergroups only',
      },
      required: false,
    },
    {
      name: 'can_manage_direct_messages',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can manage direct messages within the channel and decline suggested posts; for channels only',
      },
      required: false,
    },
    {
      name: 'can_manage_tags',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can edit the tags of regular members; for groups and supergroups only',
      },
      required: false,
    },
    {
      name: 'can_send_welcome_messages',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the administrator can manage chat welcome messages or directly send them in the case of bots',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setChatAdministratorCustomTitle: ApiMethod = {
  name: 'setChatAdministratorCustomTitle',
  description: {
    markdown: 'Use this method to set a custom title for an administrator in a supergroup promoted by the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
    {
      name: 'custom_title',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New custom title for the administrator; 0-16 characters, emoji are not allowed',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setChatMemberTag: ApiMethod = {
  name: 'setChatMemberTag',
  description: {
    markdown: 'Use this method to set a tag for a regular member in a group or a supergroup. The bot must be an administrator in the chat for this to work and must have the _can\\_manage\\_tags_ administrator right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
    {
      name: 'tag',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New tag for the member; 0-16 characters, emoji are not allowed',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const banChatSenderChat: ApiMethod = {
  name: 'banChatSenderChat',
  description: {
    markdown: 'Use this method to ban a channel chat in a supergroup or a channel. Until the chat is [unbanned](https://core.telegram.org/bots/api#unbanchatsenderchat), the owner of the banned chat won\'t be able to send messages on behalf of **any of their channels**. The bot must be an administrator in the supergroup or channel for this to work and must have the appropriate administrator rights. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'sender_chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target sender chat',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const unbanChatSenderChat: ApiMethod = {
  name: 'unbanChatSenderChat',
  description: {
    markdown: 'Use this method to unban a previously banned channel chat in a supergroup or channel. The bot must be an administrator for this to work and must have the appropriate administrator rights. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'sender_chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target sender chat',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setChatPermissions: ApiMethod = {
  name: 'setChatPermissions',
  description: {
    markdown: 'Use this method to set default chat permissions for all members. The bot must be an administrator in the group or a supergroup for this to work and must have the _can\\_restrict\\_members_ administrator right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'permissions',
      type: {
        type: 'api-type',
        name: 'ChatPermissions',
      },
      description: {
        markdown: 'An object for new default chat permissions',
      },
      required: true,
    },
    {
      name: 'use_independent_chat_permissions',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if chat permissions are set independently. Otherwise, the _can\\_send\\_other\\_messages_ and _can\\_add\\_web\\_page\\_previews_ permissions will imply the _can\\_send\\_messages_, _can\\_send\\_audios_, _can\\_send\\_documents_, _can\\_send\\_photos_, _can\\_send\\_videos_, _can\\_send\\_video\\_notes_, and _can\\_send\\_voice\\_notes_ permissions; the _can\\_send\\_polls_ permission will imply the _can\\_send\\_messages_ permission.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const exportChatInviteLink: ApiMethod = {
  name: 'exportChatInviteLink',
  description: {
    markdown: 'Use this method to generate a new primary invite link for a chat; any previously generated primary link is revoked. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the new invite link as _String_ on success.\n\n> Note: Each administrator in a chat generates their own invite links. Bots can\'t use invite links generated by other administrators. If you want your bot to work with invite links, it will need to generate its own link using [exportChatInviteLink](https://core.telegram.org/bots/api#exportchatinvitelink) or by calling the [getChat](https://core.telegram.org/bots/api#getchat) method. If your bot needs to generate a new primary invite link replacing its previous one, use [exportChatInviteLink](https://core.telegram.org/bots/api#exportchatinvitelink) again.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'str',
  },
}

const createChatInviteLink: ApiMethod = {
  name: 'createChatInviteLink',
  description: {
    markdown: 'Use this method to create an additional invite link for a chat. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. The link can be revoked using the method [revokeChatInviteLink](https://core.telegram.org/bots/api#revokechatinvitelink). Returns the new invite link as a [ChatInviteLink](https://core.telegram.org/bots/api#chatinvitelink) object.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Invite link name; 0-32 characters',
      },
      required: false,
    },
    {
      name: 'expire_date',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Point in time (Unix timestamp) when the link will expire',
      },
      required: false,
    },
    {
      name: 'member_limit',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum number of users that can be members of the chat simultaneously after joining the chat via this invite link; 1-99999',
      },
      required: false,
    },
    {
      name: 'creates_join_request',
      type: {
        type: 'bool',
      },
      description: {
        markdown: '_True_, if users joining the chat via the link need to be approved by chat administrators. If _True_, _member\\_limit_ can\'t be specified.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'ChatInviteLink',
  },
}

const editChatInviteLink: ApiMethod = {
  name: 'editChatInviteLink',
  description: {
    markdown: 'Use this method to edit a non-primary invite link created by the bot. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the edited invite link as a [ChatInviteLink](https://core.telegram.org/bots/api#chatinvitelink) object.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'invite_link',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'The invite link to edit',
      },
      required: true,
    },
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Invite link name; 0-32 characters',
      },
      required: false,
    },
    {
      name: 'expire_date',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Point in time (Unix timestamp) when the link will expire',
      },
      required: false,
    },
    {
      name: 'member_limit',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum number of users that can be members of the chat simultaneously after joining the chat via this invite link; 1-99999',
      },
      required: false,
    },
    {
      name: 'creates_join_request',
      type: {
        type: 'bool',
      },
      description: {
        markdown: '_True_, if users joining the chat via the link need to be approved by chat administrators. If _True_, _member\\_limit_ can\'t be specified.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'ChatInviteLink',
  },
}

const createChatSubscriptionInviteLink: ApiMethod = {
  name: 'createChatSubscriptionInviteLink',
  description: {
    markdown: 'Use this method to create a [subscription invite link](https://telegram.org/blog/superchannels-star-reactions-subscriptions#star-subscriptions) for a channel chat. The bot must have the _can\\_invite\\_users_ administrator right. The link can be edited using the method [editChatSubscriptionInviteLink](https://core.telegram.org/bots/api#editchatsubscriptioninvitelink) or revoked using the method [revokeChatInviteLink](https://core.telegram.org/bots/api#revokechatinvitelink). Returns the new invite link as a [ChatInviteLink](https://core.telegram.org/bots/api#chatinvitelink) object.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target channel chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Invite link name; 0-32 characters',
      },
      required: false,
    },
    {
      name: 'subscription_period',
      type: {
        type: 'int32',
        literal: 2592000,
      },
      description: {
        markdown: 'The number of seconds the subscription will be active for before the next payment. Currently, it must always be 2592000 (30 days).',
      },
      required: true,
    },
    {
      name: 'subscription_price',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The amount of Telegram Stars a user must pay initially and after each subsequent subscription period to be a member of the chat; 1-10000',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'ChatInviteLink',
  },
}

const editChatSubscriptionInviteLink: ApiMethod = {
  name: 'editChatSubscriptionInviteLink',
  description: {
    markdown: 'Use this method to edit a subscription invite link created by the bot. The bot must have the _can\\_invite\\_users_ administrator right. Returns the edited invite link as a [ChatInviteLink](https://core.telegram.org/bots/api#chatinvitelink) object.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'invite_link',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'The invite link to edit',
      },
      required: true,
    },
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Invite link name; 0-32 characters',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'ChatInviteLink',
  },
}

const revokeChatInviteLink: ApiMethod = {
  name: 'revokeChatInviteLink',
  description: {
    markdown: 'Use this method to revoke an invite link created by the bot. If the primary link is revoked, a new link is automatically generated. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the revoked invite link as a [ChatInviteLink](https://core.telegram.org/bots/api#chatinvitelink) object.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier of the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'invite_link',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'The invite link to revoke',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'ChatInviteLink',
  },
}

const approveChatJoinRequest: ApiMethod = {
  name: 'approveChatJoinRequest',
  description: {
    markdown: 'Use this method to approve a chat join request. The bot must be an administrator in the chat for this to work and must have the _can\\_invite\\_users_ administrator right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const declineChatJoinRequest: ApiMethod = {
  name: 'declineChatJoinRequest',
  description: {
    markdown: 'Use this method to decline a chat join request. The bot must be an administrator in the chat for this to work and must have the _can\\_invite\\_users_ administrator right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const answerChatJoinRequestQuery: ApiMethod = {
  name: 'answerChatJoinRequestQuery',
  description: {
    markdown: 'Use this method to process a received chat join request query. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_join_request_query_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the join request query',
      },
      required: true,
    },
    {
      name: 'result',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'approve',
          },
          {
            type: 'str',
            literal: 'decline',
          },
          {
            type: 'str',
            literal: 'queue',
          },
        ],
      },
      description: {
        markdown: 'Result of the query. Must be either “approve” to allow the user to join the chat, “decline” to disallow the user to join the chat, or “queue” to leave the decision to other administrators.',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const sendChatJoinRequestWebApp: ApiMethod = {
  name: 'sendChatJoinRequestWebApp',
  description: {
    markdown: 'Use this method to process a received chat join request query by showing a Mini App to the user before deciding the outcome. Call [answerChatJoinRequestQuery](https://core.telegram.org/bots/api#answerchatjoinrequestquery) to resolve the join request query based on the user interaction with the Mini App. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_join_request_query_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the join request query',
      },
      required: true,
    },
    {
      name: 'web_app_url',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'An HTTPS URL of a Web App to be opened with additional data as specified in [Initializing Web Apps](https://core.telegram.org/bots/webapps#initializing-mini-apps)',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setChatPhoto: ApiMethod = {
  name: 'setChatPhoto',
  description: {
    markdown: 'Use this method to set a new profile photo for the chat. Photos can\'t be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'photo',
      type: {
        type: 'input-file',
      },
      description: {
        markdown: 'New chat photo, uploaded using multipart/form-data',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteChatPhoto: ApiMethod = {
  name: 'deleteChatPhoto',
  description: {
    markdown: 'Use this method to delete a chat photo. Photos can\'t be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setChatTitle: ApiMethod = {
  name: 'setChatTitle',
  description: {
    markdown: 'Use this method to change the title of a chat. Titles can\'t be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'title',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New chat title, 1-128 characters',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setChatDescription: ApiMethod = {
  name: 'setChatDescription',
  description: {
    markdown: 'Use this method to change the description of a group, a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'description',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New chat description, 0-255 characters',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const pinChatMessage: ApiMethod = {
  name: 'pinChatMessage',
  description: {
    markdown: 'Use this method to add a message to the list of pinned messages in a chat. In private chats and channel direct messages chats, all non-service messages can be pinned. Conversely, the bot must be an administrator with the \'can\\_pin\\_messages\' right or the \'can\\_edit\\_messages\' right to pin messages in groups and channels respectively. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be pinned',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of a message to pin',
      },
      required: true,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if it is not necessary to send a notification to all chat members about the new pinned message. Notifications are always disabled in channels and private chats.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const unpinChatMessage: ApiMethod = {
  name: 'unpinChatMessage',
  description: {
    markdown: 'Use this method to remove a message from the list of pinned messages in a chat. In private chats and channel direct messages chats, all messages can be unpinned. Conversely, the bot must be an administrator with the \'can\\_pin\\_messages\' right or the \'can\\_edit\\_messages\' right to unpin messages in groups and channels respectively. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be unpinned',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the message to unpin. Required if _business\\_connection\\_id_ is specified. If not specified, the most recent pinned message (by sending date) will be unpinned.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const unpinAllChatMessages: ApiMethod = {
  name: 'unpinAllChatMessages',
  description: {
    markdown: 'Use this method to clear the list of pinned messages in a chat. In private chats and channel direct messages chats, no additional rights are required to unpin all pinned messages. Conversely, the bot must be an administrator with the \'can\\_pin\\_messages\' right or the \'can\\_edit\\_messages\' right to unpin all pinned messages in groups and channels respectively. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const leaveChat: ApiMethod = {
  name: 'leaveChat',
  description: {
    markdown: 'Use this method for your bot to leave a group, supergroup or channel. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup or channel in the format `@username`. Channel direct messages chats aren\'t supported; leave the corresponding channel instead.',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getChat: ApiMethod = {
  name: 'getChat',
  description: {
    markdown: 'Use this method to get up-to-date information about the chat. Returns a [ChatFullInfo](https://core.telegram.org/bots/api#chatfullinfo) object on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup or channel in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'ChatFullInfo',
  },
}

const getChatAdministrators: ApiMethod = {
  name: 'getChatAdministrators',
  description: {
    markdown: 'Use this method to get a list of administrators in a chat. Returns an Array of [ChatMember](https://core.telegram.org/bots/api#chatmember) objects.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'return_bots',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to additionally receive all bots that are administrators of the chat. By default, bots other than the current bot are omitted.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'array',
    of: {
      type: 'api-type',
      name: 'ChatMember',
    },
  },
}

const getChatMemberCount: ApiMethod = {
  name: 'getChatMemberCount',
  description: {
    markdown: 'Use this method to get the number of members in a chat. Returns _Integer_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup or channel in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'int32',
  },
}

const getChatMember: ApiMethod = {
  name: 'getChatMember',
  description: {
    markdown: 'Use this method to get information about a member of a chat. The method is only guaranteed to work for other users if the bot is an administrator in the chat. Returns a [ChatMember](https://core.telegram.org/bots/api#chatmember) object on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'ChatMember',
  },
}

const getChatShareThemeBackdrops: ApiMethod = {
  name: 'getChatShareThemeBackdrops',
  description: {
    markdown: 'Use this method to get the list of backdrops, which can be used as the background of a theme of the screen for sharing a link to a user or a chat. Requires no parameters. Returns a [ChatShareThemeBackdrops](https://core.telegram.org/bots/api#chatsharethemebackdrops) object.',
  },
  parameters: [],
  returnType: {
    type: 'api-type',
    name: 'ChatShareThemeBackdrops',
  },
}

const getUserPersonalChatMessages: ApiMethod = {
  name: 'getUserPersonalChatMessages',
  description: {
    markdown: 'Use this method to get the last messages from the personal chat (i.e., the chat currently added to their profile) of a given user. On success, an Array of [Message](https://core.telegram.org/bots/api#message) objects is returned.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target user',
      },
      required: true,
    },
    {
      name: 'limit',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum number of messages to return; 1-20',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'array',
    of: {
      type: 'api-type',
      name: 'Message',
    },
  },
}

const setChatStickerSet: ApiMethod = {
  name: 'setChatStickerSet',
  description: {
    markdown: 'Use this method to set a new group sticker set for a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Use the field _can\\_set\\_sticker\\_set_ optionally returned in [getChat](https://core.telegram.org/bots/api#getchat) requests to check if the bot can use this method. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'sticker_set_name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Name of the sticker set to be set as the group sticker set',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteChatStickerSet: ApiMethod = {
  name: 'deleteChatStickerSet',
  description: {
    markdown: 'Use this method to delete a group sticker set from a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Use the field _can\\_set\\_sticker\\_set_ optionally returned in [getChat](https://core.telegram.org/bots/api#getchat) requests to check if the bot can use this method. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getForumTopicIconStickers: ApiMethod = {
  name: 'getForumTopicIconStickers',
  description: {
    markdown: 'Use this method to get custom emoji stickers, which can be used as a forum topic icon by any user. Requires no parameters. Returns an Array of [Sticker](https://core.telegram.org/bots/api#sticker) objects.',
  },
  parameters: [],
  returnType: {
    type: 'array',
    of: {
      type: 'api-type',
      name: 'Sticker',
    },
  },
}

const createForumTopic: ApiMethod = {
  name: 'createForumTopic',
  description: {
    markdown: 'Use this method to create a topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can\\_manage\\_topics_ administrator right. In the case of a private chat, a link to the topic can be created in the format `https://t.me/<bot_username>/<message_thread_id>`; the link opens the topic only for the user. Returns information about the created topic as a [ForumTopic](https://core.telegram.org/bots/api#forumtopic) object.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Topic name, 1-128 characters',
      },
      required: true,
    },
    {
      name: 'icon_color',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
            literal: 7322096,
          },
          {
            type: 'int32',
            literal: 16766590,
          },
          {
            type: 'int32',
            literal: 13338331,
          },
          {
            type: 'int32',
            literal: 9367192,
          },
          {
            type: 'int32',
            literal: 16749490,
          },
          {
            type: 'int32',
            literal: 16478047,
          },
        ],
      },
      description: {
        markdown: 'Color of the topic icon in RGB format. Currently, must be one of 7322096 (0x6FB9F0), 16766590 (0xFFD67E), 13338331 (0xCB86DB), 9367192 (0x8EEE98), 16749490 (0xFF93B2), or 16478047 (0xFB6F5F).',
      },
      required: false,
    },
    {
      name: 'icon_custom_emoji_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the custom emoji shown as the topic icon. Use [getForumTopicIconStickers](https://core.telegram.org/bots/api#getforumtopiciconstickers) to get all allowed custom emoji identifiers.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'ForumTopic',
  },
}

const editForumTopic: ApiMethod = {
  name: 'editForumTopic',
  description: {
    markdown: 'Use this method to edit the name and icon of a topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can\\_manage\\_topics_ administrator right, unless it is the creator of the topic. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread of the forum topic',
      },
      required: true,
    },
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New topic name, 0-128 characters. If not specified or empty, the current name of the topic will be kept.',
      },
      required: false,
    },
    {
      name: 'icon_custom_emoji_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New unique identifier of the custom emoji shown as the topic icon. Use [getForumTopicIconStickers](https://core.telegram.org/bots/api#getforumtopiciconstickers) to get all allowed custom emoji identifiers. Pass an empty string to remove the icon. If not specified, the current icon will be kept.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const closeForumTopic: ApiMethod = {
  name: 'closeForumTopic',
  description: {
    markdown: 'Use this method to close an open topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\\_manage\\_topics_ administrator right, unless it is the creator of the topic. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread of the forum topic',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const reopenForumTopic: ApiMethod = {
  name: 'reopenForumTopic',
  description: {
    markdown: 'Use this method to reopen a closed topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\\_manage\\_topics_ administrator right, unless it is the creator of the topic. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread of the forum topic',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteForumTopic: ApiMethod = {
  name: 'deleteForumTopic',
  description: {
    markdown: 'Use this method to delete a forum topic along with all its messages in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can\\_delete\\_messages_ administrator right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread of the forum topic',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const unpinAllForumTopicMessages: ApiMethod = {
  name: 'unpinAllForumTopicMessages',
  description: {
    markdown: 'Use this method to clear the list of pinned messages in a forum topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can\\_pin\\_messages_ administrator right in the supergroup. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread of the forum topic',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const editGeneralForumTopic: ApiMethod = {
  name: 'editGeneralForumTopic',
  description: {
    markdown: 'Use this method to edit the name of the \'General\' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\\_manage\\_topics_ administrator right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New topic name, 1-128 characters',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const closeGeneralForumTopic: ApiMethod = {
  name: 'closeGeneralForumTopic',
  description: {
    markdown: 'Use this method to close an open \'General\' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\\_manage\\_topics_ administrator right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const reopenGeneralForumTopic: ApiMethod = {
  name: 'reopenGeneralForumTopic',
  description: {
    markdown: 'Use this method to reopen a closed \'General\' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\\_manage\\_topics_ administrator right. The topic will be automatically unhidden if it was hidden. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const hideGeneralForumTopic: ApiMethod = {
  name: 'hideGeneralForumTopic',
  description: {
    markdown: 'Use this method to hide the \'General\' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\\_manage\\_topics_ administrator right. The topic will be automatically closed if it was open. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const unhideGeneralForumTopic: ApiMethod = {
  name: 'unhideGeneralForumTopic',
  description: {
    markdown: 'Use this method to unhide the \'General\' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\\_manage\\_topics_ administrator right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const unpinAllGeneralForumTopicMessages: ApiMethod = {
  name: 'unpinAllGeneralForumTopicMessages',
  description: {
    markdown: 'Use this method to clear the list of pinned messages in a General forum topic. The bot must be an administrator in the chat for this to work and must have the _can\\_pin\\_messages_ administrator right in the supergroup. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const answerCallbackQuery: ApiMethod = {
  name: 'answerCallbackQuery',
  description: {
    markdown: 'Use this method to send answers to callback queries sent from [inline keyboards](https://core.telegram.org/bots/features#inline-keyboards) or [rich messages](https://core.telegram.org/bots/api#richmessage). The answer will be displayed to the user as a notification at the top of the chat screen or as an alert. On success, _True_ is returned.\n\n> Alternatively, the user can be redirected to the specified Game URL. For this option to work, you must first create a game for your bot via [@BotFather](https://t.me/botfather) and accept the terms. Otherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.',
  },
  parameters: [
    {
      name: 'callback_query_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier for the query to be answered',
      },
      required: true,
    },
    {
      name: 'text',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters.',
      },
      required: false,
    },
    {
      name: 'show_alert',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'If _True_, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to _False_.',
      },
      required: false,
    },
    {
      name: 'url',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'URL that will be opened by the user\'s client. If you have created a [Game](https://core.telegram.org/bots/api#game) and accepted the conditions via [@BotFather](https://t.me/botfather), specify the URL that opens your game - note that this will only work if the query comes from a [_callback\\_game_](https://core.telegram.org/bots/api#inlinekeyboardbutton) button.\n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.',
      },
      required: false,
    },
    {
      name: 'cache_time',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum amount of time in seconds that the result of the callback query may be cached client-side. Defaults to 0.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const answerWidgetQuery: ApiMethod = {
  name: 'answerWidgetQuery',
  description: {
    markdown: 'Use this method to send an answer to a query from a widget. The query must be answered within 15 seconds. The answer is received only by the widget that sent the query and doesn\'t change data of the widget; use [editMessageWidgetData](https://core.telegram.org/bots/api#editmessagewidgetdata) or [editSharedWidgetData](https://core.telegram.org/bots/api#editsharedwidgetdata) to change it. On success, _True_ is returned.',
  },
  parameters: [
    {
      name: 'widget_query_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier for the query to be answered',
      },
      required: true,
    },
    {
      name: 'data',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Data to be returned to the widget, 0-1024 bytes',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const answerGuestQuery: ApiMethod = {
  name: 'answerGuestQuery',
  description: {
    markdown: 'Use this method to reply to a received guest message. On success, a [SentGuestMessage](https://core.telegram.org/bots/api#sentguestmessage) object is returned.',
  },
  parameters: [
    {
      name: 'guest_query_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier for the query to be answered',
      },
      required: true,
    },
    {
      name: 'result',
      type: {
        type: 'api-type',
        name: 'InlineQueryResult',
      },
      description: {
        markdown: 'An object describing the message to be sent',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'SentGuestMessage',
  },
}

const getUserChatBoosts: ApiMethod = {
  name: 'getUserChatBoosts',
  description: {
    markdown: 'Use this method to get the list of boosts added to a chat by a user. Requires administrator rights in the chat. Returns a [UserChatBoosts](https://core.telegram.org/bots/api#userchatboosts) object.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the chat or username of the channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'UserChatBoosts',
  },
}

const getBusinessConnection: ApiMethod = {
  name: 'getBusinessConnection',
  description: {
    markdown: 'Use this method to get information about the connection of the bot with a business account. Returns a [BusinessConnection](https://core.telegram.org/bots/api#businessconnection) object on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'BusinessConnection',
  },
}

const getManagedBotToken: ApiMethod = {
  name: 'getManagedBotToken',
  description: {
    markdown: 'Use this method to get the token of a managed bot. Returns the token as _String_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'User identifier of the managed bot whose token will be returned',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'str',
  },
}

const replaceManagedBotToken: ApiMethod = {
  name: 'replaceManagedBotToken',
  description: {
    markdown: 'Use this method to revoke the current token of a managed bot and generate a new one. Returns the new token as _String_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'User identifier of the managed bot whose token will be replaced',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'str',
  },
}

const getManagedBotAccessSettings: ApiMethod = {
  name: 'getManagedBotAccessSettings',
  description: {
    markdown: 'Use this method to get the access settings of a managed bot. Returns a [BotAccessSettings](https://core.telegram.org/bots/api#botaccesssettings) object on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'User identifier of the managed bot whose access settings will be returned',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'BotAccessSettings',
  },
}

const setManagedBotAccessSettings: ApiMethod = {
  name: 'setManagedBotAccessSettings',
  description: {
    markdown: 'Use this method to change the access settings of a managed bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'User identifier of the managed bot whose access settings will be changed',
      },
      required: true,
    },
    {
      name: 'is_access_restricted',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if only selected users can access the bot. The bot\'s owner can always access it.',
      },
      required: true,
    },
    {
      name: 'added_user_ids',
      type: {
        type: 'array',
        of: {
          type: 'int32',
        },
      },
      description: {
        markdown: 'An array of up to 10 identifiers of users who will have access to the bot in addition to its owner. Ignored if _is\\_access\\_restricted_ is _False_.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setMySettings: ApiMethod = {
  name: 'setMySettings',
  description: {
    markdown: 'Use this method to change the settings of the bot. Settings that aren\'t specified remain unchanged. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'supports_inline_queries',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to enable [inline mode](https://core.telegram.org/bots/api#inline-mode) for the bot or _False_ to disable it',
      },
      required: false,
    },
    {
      name: 'inline_query_placeholder',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New placeholder for inline queries, which is shown in the input field after the bot\'s username. Pass an empty string to use the default placeholder.',
      },
      required: false,
    },
    {
      name: 'needs_inline_query_location',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to request the location of the user with every inline query to the bot or _False_ to stop requesting it',
      },
      required: false,
    },
    {
      name: 'inline_feedback_share_denominator',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
            literal: 1,
          },
          {
            type: 'int32',
            literal: 10,
          },
          {
            type: 'int32',
            literal: 100,
          },
          {
            type: 'int32',
            literal: 1000,
          },
          {
            type: 'int32',
            literal: 0,
          },
        ],
      },
      description: {
        markdown: 'Denominator of the share of [chosen inline results](https://core.telegram.org/bots/api#choseninlineresult) received by the bot; the bot receives 1 out of _inline\\_feedback\\_share\\_denominator_ chosen results. Must be one of 1, 10, 100, or 1000. Pass 0 to stop receiving chosen inline results.',
      },
      required: false,
    },
    {
      name: 'can_join_groups',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow adding the bot to groups or _False_ to disallow it',
      },
      required: false,
    },
    {
      name: 'can_read_all_group_messages',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to disable [privacy mode](https://core.telegram.org/bots/features#privacy-mode) for the bot or _False_ to enable it',
      },
      required: false,
    },
    {
      name: 'can_connect_to_business',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow connecting the bot to user accounts to manage them or _False_ to disallow it',
      },
      required: false,
    },
    {
      name: 'can_manage_bots',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow creating other bots that will be controlled by the bot or _False_ to disallow it',
      },
      required: false,
    },
    {
      name: 'supports_guest_queries',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow guest queries to the bot from chats it isn\'t a member of or _False_ to disallow them',
      },
      required: false,
    },
    {
      name: 'supports_join_request_queries',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow assigning the bot to process join request queries or _False_ to disallow it',
      },
      required: false,
    },
    {
      name: 'has_topics_enabled',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to enable forum topic mode in private chats with the bot or _False_ to disable it',
      },
      required: false,
    },
    {
      name: 'allows_users_to_create_topics',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow users to create and delete topics in private chats with the bot or _False_ to disallow it',
      },
      required: false,
    },
    {
      name: 'has_topic_sidebar',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to show topics in private chats with the bot in a sidebar or _False_ to stop showing them in a sidebar',
      },
      required: false,
    },
    {
      name: 'can_communicate_with_bots',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow the bot to communicate with other bots in groups, private chats, and through business accounts or _False_ to disallow it',
      },
      required: false,
    },
    {
      name: 'callback_query_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'default',
          },
          {
            type: 'str',
            literal: 'auto',
          },
          {
            type: 'str',
            literal: 'inline',
          },
        ],
      },
      description: {
        markdown: 'Mode in which the bot receives [callback queries](https://core.telegram.org/bots/api#callbackquery) from buttons in messages sent by the bot. Must be one of “default” (the field _message_ is always used and contains an [InaccessibleMessage](https://core.telegram.org/bots/api#inaccessiblemessage) if the message is inaccessible to the bot), “auto” (the field _inline\\_message\\_id_ is used instead of the field _message_ if the message is inaccessible to the bot; the field _message_ can still contain an inaccessible message if the message has just been deleted), or “inline” (the field _inline\\_message\\_id_ is always used instead of the field _message_).',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setMyCommands: ApiMethod = {
  name: 'setMyCommands',
  description: {
    markdown: 'Use this method to change the list of the bot\'s commands. See [this manual](https://core.telegram.org/bots/features#commands) for more details about bot commands. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'commands',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'BotCommand',
        },
      },
      description: {
        markdown: 'An array of bot commands to be set as the list of the bot\'s commands. At most 100 commands can be specified.',
      },
      required: true,
    },
    {
      name: 'scope',
      type: {
        type: 'api-type',
        name: 'BotCommandScope',
      },
      description: {
        markdown: 'An object, describing scope of users for which the commands are relevant. Defaults to [BotCommandScopeDefault](https://core.telegram.org/bots/api#botcommandscopedefault).',
      },
      required: false,
    },
    {
      name: 'language_code',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'A two-letter ISO 639-1 language code. If empty, commands will be applied to all users from the given scope, for whose language there are no dedicated commands.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteMyCommands: ApiMethod = {
  name: 'deleteMyCommands',
  description: {
    markdown: 'Use this method to delete the list of the bot\'s commands for the given scope and user language. After deletion, [higher level commands](https://core.telegram.org/bots/api#determining-list-of-commands) will be shown to affected users. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'scope',
      type: {
        type: 'api-type',
        name: 'BotCommandScope',
      },
      description: {
        markdown: 'An object, describing scope of users for which the commands are relevant. Defaults to [BotCommandScopeDefault](https://core.telegram.org/bots/api#botcommandscopedefault).',
      },
      required: false,
    },
    {
      name: 'language_code',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'A two-letter ISO 639-1 language code. If empty, commands will be applied to all users from the given scope, for whose language there are no dedicated commands.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getMyCommands: ApiMethod = {
  name: 'getMyCommands',
  description: {
    markdown: 'Use this method to get the current list of the bot\'s commands for the given scope and user language. Returns an Array of [BotCommand](https://core.telegram.org/bots/api#botcommand) objects. If commands aren\'t set, an empty list is returned.',
  },
  parameters: [
    {
      name: 'scope',
      type: {
        type: 'api-type',
        name: 'BotCommandScope',
      },
      description: {
        markdown: 'An object, describing scope of users. Defaults to [BotCommandScopeDefault](https://core.telegram.org/bots/api#botcommandscopedefault).',
      },
      required: false,
    },
    {
      name: 'language_code',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'A two-letter ISO 639-1 language code or an empty string',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'array',
    of: {
      type: 'api-type',
      name: 'BotCommand',
    },
  },
}

const setMyName: ApiMethod = {
  name: 'setMyName',
  description: {
    markdown: 'Use this method to change the bot\'s name. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New bot name; 0-64 characters. Pass an empty string to remove the dedicated name for the given language.',
      },
      required: false,
    },
    {
      name: 'language_code',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'A two-letter ISO 639-1 language code. If empty, the name will be shown to all users for whose language there is no dedicated name.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getMyName: ApiMethod = {
  name: 'getMyName',
  description: {
    markdown: 'Use this method to get the current bot name for the given user language. Returns [BotName](https://core.telegram.org/bots/api#botname) on success.',
  },
  parameters: [
    {
      name: 'language_code',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'A two-letter ISO 639-1 language code or an empty string',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'BotName',
  },
}

const setMyDescription: ApiMethod = {
  name: 'setMyDescription',
  description: {
    markdown: 'Use this method to change the bot\'s description, which is shown in the chat with the bot if the chat is empty. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'description',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New bot description; 0-512 characters. Pass an empty string to remove the dedicated description for the given language.',
      },
      required: false,
    },
    {
      name: 'language_code',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'A two-letter ISO 639-1 language code. If empty, the description will be applied to all users for whose language there is no dedicated description.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getMyDescription: ApiMethod = {
  name: 'getMyDescription',
  description: {
    markdown: 'Use this method to get the current bot description for the given user language. Returns [BotDescription](https://core.telegram.org/bots/api#botdescription) on success.',
  },
  parameters: [
    {
      name: 'language_code',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'A two-letter ISO 639-1 language code or an empty string',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'BotDescription',
  },
}

const setMyShortDescription: ApiMethod = {
  name: 'setMyShortDescription',
  description: {
    markdown: 'Use this method to change the bot\'s short description, which is shown on the bot\'s profile page and is sent together with the link when users share the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'short_description',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New short description for the bot; 0-120 characters. Pass an empty string to remove the dedicated short description for the given language.',
      },
      required: false,
    },
    {
      name: 'language_code',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'A two-letter ISO 639-1 language code. If empty, the short description will be applied to all users for whose language there is no dedicated short description.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getMyShortDescription: ApiMethod = {
  name: 'getMyShortDescription',
  description: {
    markdown: 'Use this method to get the current bot short description for the given user language. Returns [BotShortDescription](https://core.telegram.org/bots/api#botshortdescription) on success.',
  },
  parameters: [
    {
      name: 'language_code',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'A two-letter ISO 639-1 language code or an empty string',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'BotShortDescription',
  },
}

const setMyProfilePhoto: ApiMethod = {
  name: 'setMyProfilePhoto',
  description: {
    markdown: 'Changes the profile photo of the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'photo',
      type: {
        type: 'api-type',
        name: 'InputProfilePhoto',
      },
      description: {
        markdown: 'The new profile photo to set',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const removeMyProfilePhoto: ApiMethod = {
  name: 'removeMyProfilePhoto',
  description: {
    markdown: 'Removes the profile photo of the bot. Requires no parameters. Returns _True_ on success.',
  },
  parameters: [],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setChatMenuButton: ApiMethod = {
  name: 'setChatMenuButton',
  description: {
    markdown: 'Use this method to change the bot\'s menu button in a private chat, or the default menu button. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target private chat. If not specified, the bot\'s default menu button will be changed.',
      },
      required: false,
    },
    {
      name: 'menu_button',
      type: {
        type: 'api-type',
        name: 'MenuButton',
      },
      description: {
        markdown: 'An object for the bot\'s new menu button. Defaults to [MenuButtonDefault](https://core.telegram.org/bots/api#menubuttondefault).',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getChatMenuButton: ApiMethod = {
  name: 'getChatMenuButton',
  description: {
    markdown: 'Use this method to get the current value of the bot\'s menu button in a private chat, or the default menu button. Returns [MenuButton](https://core.telegram.org/bots/api#menubutton) on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target private chat. If not specified, the bot\'s default menu button will be returned.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'MenuButton',
  },
}

const setMyDefaultAdministratorRights: ApiMethod = {
  name: 'setMyDefaultAdministratorRights',
  description: {
    markdown: 'Use this method to change the default administrator rights requested by the bot when it\'s added as an administrator to groups or channels. These rights will be suggested to users, but they are free to modify the list before adding the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'rights',
      type: {
        type: 'api-type',
        name: 'ChatAdministratorRights',
      },
      description: {
        markdown: 'An object describing new default administrator rights. If not specified, the default administrator rights will be cleared.',
      },
      required: false,
    },
    {
      name: 'for_channels',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to change the default administrator rights of the bot in channels. Otherwise, the default administrator rights of the bot for groups and supergroups will be changed.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getMyDefaultAdministratorRights: ApiMethod = {
  name: 'getMyDefaultAdministratorRights',
  description: {
    markdown: 'Use this method to get the current default administrator rights of the bot. Returns [ChatAdministratorRights](https://core.telegram.org/bots/api#chatadministratorrights) on success.',
  },
  parameters: [
    {
      name: 'for_channels',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to get the default administrator rights of the bot in channels. Otherwise, the default administrator rights of the bot for groups and supergroups will be returned.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'ChatAdministratorRights',
  },
}

const getAvailableGifts: ApiMethod = {
  name: 'getAvailableGifts',
  description: {
    markdown: 'Returns the list of gifts that can be sent by the bot to users and channel chats. Requires no parameters. Returns a [Gifts](https://core.telegram.org/bots/api#gifts) object.',
  },
  parameters: [],
  returnType: {
    type: 'api-type',
    name: 'Gifts',
  },
}

const sendGift: ApiMethod = {
  name: 'sendGift',
  description: {
    markdown: 'Sends a gift to the given user or channel chat. The gift can\'t be converted to Telegram Stars by the receiver. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _chat\\_id_ is not specified. Unique identifier of the target user who will receive the gift.',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Required if _user\\_id_ is not specified. Unique identifier for the chat that will receive the gift or username of the channel in the format `@username`.',
      },
      required: false,
    },
    {
      name: 'gift_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Identifier of the gift; limited gifts can\'t be sent to channel chats',
      },
      required: true,
    },
    {
      name: 'pay_for_upgrade',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to pay for the gift upgrade from the bot\'s balance, thereby making the upgrade free for the receiver',
      },
      required: false,
    },
    {
      name: 'text',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Text that will be shown along with the gift; 0-128 characters',
      },
      required: false,
    },
    {
      name: 'text_parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, “custom\\_emoji”, and “date\\_time” are ignored.',
      },
      required: false,
    },
    {
      name: 'text_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the gift text. It can be specified instead of _text\\_parse\\_mode_. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, and “custom\\_emoji” are ignored.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const giftPremiumSubscription: ApiMethod = {
  name: 'giftPremiumSubscription',
  description: {
    markdown: 'Gifts a Telegram Premium subscription to the given user. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user who will receive a Telegram Premium subscription',
      },
      required: true,
    },
    {
      name: 'month_count',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
            literal: 3,
          },
          {
            type: 'int32',
            literal: 6,
          },
          {
            type: 'int32',
            literal: 12,
          },
        ],
      },
      description: {
        markdown: 'Number of months the Telegram Premium subscription will be active for the user; must be one of 3, 6, or 12',
      },
      required: true,
    },
    {
      name: 'star_count',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
            literal: 1000,
          },
          {
            type: 'int32',
            literal: 1500,
          },
          {
            type: 'int32',
            literal: 2500,
          },
        ],
      },
      description: {
        markdown: 'Number of Telegram Stars to pay for the Telegram Premium subscription; must be 1000 for 3 months, 1500 for 6 months, and 2500 for 12 months',
      },
      required: true,
    },
    {
      name: 'text',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Text that will be shown along with the service message about the subscription; 0-128 characters',
      },
      required: false,
    },
    {
      name: 'text_parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, “custom\\_emoji”, and “date\\_time” are ignored.',
      },
      required: false,
    },
    {
      name: 'text_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the gift text. It can be specified instead of _text\\_parse\\_mode_. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, and “custom\\_emoji” are ignored.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const verifyUser: ApiMethod = {
  name: 'verifyUser',
  description: {
    markdown: 'Verifies a user [on behalf of the organization](https://telegram.org/verify#third-party-verification) which is represented by the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
    {
      name: 'custom_description',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Custom description for the verification; 0-70 characters. Must be empty if the organization isn\'t allowed to provide a custom verification description.',
      },
      required: false,
    },
    {
      name: 'custom_description_parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the custom description. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. Only “text\\_link” entities are supported.',
      },
      required: false,
    },
    {
      name: 'custom_description_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the custom description, which can be specified instead of _custom\\_description\\_parse\\_mode_. Only “text\\_link” entities are supported.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const verifyChat: ApiMethod = {
  name: 'verifyChat',
  description: {
    markdown: 'Verifies a chat [on behalf of the organization](https://telegram.org/verify#third-party-verification) which is represented by the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. Channel direct messages chats can\'t be verified.',
      },
      required: true,
    },
    {
      name: 'custom_description',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Custom description for the verification; 0-70 characters. Must be empty if the organization isn\'t allowed to provide a custom verification description.',
      },
      required: false,
    },
    {
      name: 'custom_description_parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the custom description. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. Only “text\\_link” entities are supported.',
      },
      required: false,
    },
    {
      name: 'custom_description_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the custom description, which can be specified instead of _custom\\_description\\_parse\\_mode_. Only “text\\_link” entities are supported.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const removeUserVerification: ApiMethod = {
  name: 'removeUserVerification',
  description: {
    markdown: 'Removes verification from a user who is currently verified [on behalf of the organization](https://telegram.org/verify#third-party-verification) represented by the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const removeChatVerification: ApiMethod = {
  name: 'removeChatVerification',
  description: {
    markdown: 'Removes verification from a chat that is currently verified [on behalf of the organization](https://telegram.org/verify#third-party-verification) represented by the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const readBusinessMessage: ApiMethod = {
  name: 'readBusinessMessage',
  description: {
    markdown: 'Marks an incoming message as read on behalf of a business account. Requires the _can\\_read\\_messages_ business bot right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which to read the message',
      },
      required: true,
    },
    {
      name: 'chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the chat in which the message was received. The chat must have been active in the last 24 hours.',
      },
      required: true,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the message to mark as read',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteBusinessMessages: ApiMethod = {
  name: 'deleteBusinessMessages',
  description: {
    markdown: 'Deletes messages on behalf of a business account. Requires the _can\\_delete\\_sent\\_messages_ business bot right to delete messages sent by the bot itself, or the _can\\_delete\\_all\\_messages_ business bot right to delete any message. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which to delete the messages',
      },
      required: true,
    },
    {
      name: 'message_ids',
      type: {
        type: 'array',
        of: {
          type: 'int32',
        },
      },
      description: {
        markdown: 'An array of 1-100 identifiers of messages to delete. All messages must be from the same chat. See [deleteMessage](https://core.telegram.org/bots/api#deletemessage) for limitations on which messages can be deleted.',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setBusinessAccountName: ApiMethod = {
  name: 'setBusinessAccountName',
  description: {
    markdown: 'Changes the first and last name of a managed business account. Requires the _can\\_edit\\_name_ business bot right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'first_name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'The new value of the first name for the business account; 1-64 characters',
      },
      required: true,
    },
    {
      name: 'last_name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'The new value of the last name for the business account; 0-64 characters',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setBusinessAccountUsername: ApiMethod = {
  name: 'setBusinessAccountUsername',
  description: {
    markdown: 'Changes the username of a managed business account. Requires the _can\\_edit\\_username_ business bot right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'username',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'The new value of the username for the business account; 0-32 characters',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setBusinessAccountBio: ApiMethod = {
  name: 'setBusinessAccountBio',
  description: {
    markdown: 'Changes the bio of a managed business account. Requires the _can\\_edit\\_bio_ business bot right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'bio',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'The new value of the bio for the business account; 0-140 characters',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setBusinessAccountProfilePhoto: ApiMethod = {
  name: 'setBusinessAccountProfilePhoto',
  description: {
    markdown: 'Changes the profile photo of a managed business account. Requires the _can\\_edit\\_profile\\_photo_ business bot right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'photo',
      type: {
        type: 'api-type',
        name: 'InputProfilePhoto',
      },
      description: {
        markdown: 'The new profile photo to set',
      },
      required: true,
    },
    {
      name: 'is_public',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to set the public photo, which will be visible even if the main photo is hidden by the business account\'s privacy settings. An account can have only one public photo.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const removeBusinessAccountProfilePhoto: ApiMethod = {
  name: 'removeBusinessAccountProfilePhoto',
  description: {
    markdown: 'Removes the current profile photo of a managed business account. Requires the _can\\_edit\\_profile\\_photo_ business bot right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'is_public',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to remove the public photo, which is visible even if the main photo is hidden by the business account\'s privacy settings. After the main photo is removed, the previous profile photo (if present) becomes the main photo.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setBusinessAccountGiftSettings: ApiMethod = {
  name: 'setBusinessAccountGiftSettings',
  description: {
    markdown: 'Changes the privacy settings pertaining to incoming gifts in a managed business account. Requires the _can\\_change\\_gift\\_settings_ business bot right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'show_gift_button',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if a button for sending a gift to the user or by the business account must always be shown in the input field',
      },
      required: true,
    },
    {
      name: 'accepted_gift_types',
      type: {
        type: 'api-type',
        name: 'AcceptedGiftTypes',
      },
      description: {
        markdown: 'Types of gifts accepted by the business account',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getBusinessAccountStarBalance: ApiMethod = {
  name: 'getBusinessAccountStarBalance',
  description: {
    markdown: 'Returns the amount of Telegram Stars owned by a managed business account. Requires the _can\\_view\\_gifts\\_and\\_stars_ business bot right. Returns [StarAmount](https://core.telegram.org/bots/api#staramount) on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'StarAmount',
  },
}

const transferBusinessAccountStars: ApiMethod = {
  name: 'transferBusinessAccountStars',
  description: {
    markdown: 'Transfers Telegram Stars from the business account balance to the bot\'s balance. Requires the _can\\_transfer\\_stars_ business bot right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'star_count',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Number of Telegram Stars to transfer; 1-10000',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getBusinessAccountGifts: ApiMethod = {
  name: 'getBusinessAccountGifts',
  description: {
    markdown: 'Returns the gifts received and owned by a managed business account. Requires the _can\\_view\\_gifts\\_and\\_stars_ business bot right. Returns [OwnedGifts](https://core.telegram.org/bots/api#ownedgifts) on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'exclude_unsaved',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that aren\'t saved to the account\'s profile page',
      },
      required: false,
    },
    {
      name: 'exclude_saved',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that are saved to the account\'s profile page',
      },
      required: false,
    },
    {
      name: 'exclude_unlimited',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that can be purchased an unlimited number of times',
      },
      required: false,
    },
    {
      name: 'exclude_limited_upgradable',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that can be purchased a limited number of times and can be upgraded to unique',
      },
      required: false,
    },
    {
      name: 'exclude_limited_non_upgradable',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that can be purchased a limited number of times and can\'t be upgraded to unique',
      },
      required: false,
    },
    {
      name: 'exclude_unique',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude unique gifts',
      },
      required: false,
    },
    {
      name: 'exclude_from_blockchain',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that were assigned from the TON blockchain and can\'t be resold or transferred in Telegram',
      },
      required: false,
    },
    {
      name: 'sort_by_price',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to sort results by gift price instead of send date. Sorting is applied before pagination.',
      },
      required: false,
    },
    {
      name: 'offset',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Offset of the first entry to return as received from the previous request; use an empty string to get the first chunk of results',
      },
      required: false,
    },
    {
      name: 'limit',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum number of gifts to be returned; 1-100. Defaults to 100.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'OwnedGifts',
  },
}

const getUserGifts: ApiMethod = {
  name: 'getUserGifts',
  description: {
    markdown: 'Returns the gifts owned and hosted by a user. Returns [OwnedGifts](https://core.telegram.org/bots/api#ownedgifts) on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the user',
      },
      required: true,
    },
    {
      name: 'exclude_unlimited',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that can be purchased an unlimited number of times',
      },
      required: false,
    },
    {
      name: 'exclude_limited_upgradable',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that can be purchased a limited number of times and can be upgraded to unique',
      },
      required: false,
    },
    {
      name: 'exclude_limited_non_upgradable',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that can be purchased a limited number of times and can\'t be upgraded to unique',
      },
      required: false,
    },
    {
      name: 'exclude_from_blockchain',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that were assigned from the TON blockchain and can\'t be resold or transferred in Telegram',
      },
      required: false,
    },
    {
      name: 'exclude_unique',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude unique gifts',
      },
      required: false,
    },
    {
      name: 'sort_by_price',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to sort results by gift price instead of send date. Sorting is applied before pagination.',
      },
      required: false,
    },
    {
      name: 'offset',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Offset of the first entry to return as received from the previous request; use an empty string to get the first chunk of results',
      },
      required: false,
    },
    {
      name: 'limit',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum number of gifts to be returned; 1-100. Defaults to 100.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'OwnedGifts',
  },
}

const getChatGifts: ApiMethod = {
  name: 'getChatGifts',
  description: {
    markdown: 'Returns the gifts owned by a chat. Returns [OwnedGifts](https://core.telegram.org/bots/api#ownedgifts) on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'exclude_unsaved',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that aren\'t saved to the chat\'s profile page. Always _True_, unless the bot has the _can\\_post\\_messages_ administrator right in the channel.',
      },
      required: false,
    },
    {
      name: 'exclude_saved',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that are saved to the chat\'s profile page. Always _False_, unless the bot has the _can\\_post\\_messages_ administrator right in the channel.',
      },
      required: false,
    },
    {
      name: 'exclude_unlimited',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that can be purchased an unlimited number of times',
      },
      required: false,
    },
    {
      name: 'exclude_limited_upgradable',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that can be purchased a limited number of times and can be upgraded to unique',
      },
      required: false,
    },
    {
      name: 'exclude_limited_non_upgradable',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that can be purchased a limited number of times and can\'t be upgraded to unique',
      },
      required: false,
    },
    {
      name: 'exclude_from_blockchain',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude gifts that were assigned from the TON blockchain and can\'t be resold or transferred in Telegram',
      },
      required: false,
    },
    {
      name: 'exclude_unique',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to exclude unique gifts',
      },
      required: false,
    },
    {
      name: 'sort_by_price',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to sort results by gift price instead of send date. Sorting is applied before pagination.',
      },
      required: false,
    },
    {
      name: 'offset',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Offset of the first entry to return as received from the previous request; use an empty string to get the first chunk of results',
      },
      required: false,
    },
    {
      name: 'limit',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum number of gifts to be returned; 1-100. Defaults to 100.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'OwnedGifts',
  },
}

const getUniqueGift: ApiMethod = {
  name: 'getUniqueGift',
  description: {
    markdown: 'Use this method to get information about a unique gift by its name. Returns a [UniqueGift](https://core.telegram.org/bots/api#uniquegift) object on success.',
  },
  parameters: [
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique name of the gift',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'UniqueGift',
  },
}

const convertGiftToStars: ApiMethod = {
  name: 'convertGiftToStars',
  description: {
    markdown: 'Converts a given regular gift to Telegram Stars. Requires the _can\\_convert\\_gifts\\_to\\_stars_ business bot right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'owned_gift_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the regular gift that should be converted to Telegram Stars',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const upgradeGift: ApiMethod = {
  name: 'upgradeGift',
  description: {
    markdown: 'Upgrades a given regular gift to a unique gift. Requires the _can\\_transfer\\_and\\_upgrade\\_gifts_ business bot right. Additionally requires the _can\\_transfer\\_stars_ business bot right if the upgrade is paid. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'owned_gift_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the regular gift that should be upgraded to a unique one',
      },
      required: true,
    },
    {
      name: 'keep_original_details',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to keep the original gift text, sender and receiver in the upgraded gift',
      },
      required: false,
    },
    {
      name: 'star_count',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The amount of Telegram Stars that will be paid for the upgrade from the business account balance. If `gift.prepaid_upgrade_star_count > 0`, then pass 0; otherwise, the _can\\_transfer\\_stars_ business bot right is required and `gift.upgrade_star_count` must be passed.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const transferGift: ApiMethod = {
  name: 'transferGift',
  description: {
    markdown: 'Transfers an owned unique gift to another user. Requires the _can\\_transfer\\_and\\_upgrade\\_gifts_ business bot right. Requires the _can\\_transfer\\_stars_ business bot right if the transfer is paid. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'owned_gift_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the unique gift that should be transferred',
      },
      required: true,
    },
    {
      name: 'new_owner_chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the chat which will own the gift. The chat must have been active in the last 24 hours.',
      },
      required: true,
    },
    {
      name: 'star_count',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The amount of Telegram Stars that will be paid for the transfer from the business account balance. If positive, then the _can\\_transfer\\_stars_ business bot right is required.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteBusinessAccountGift: ApiMethod = {
  name: 'deleteBusinessAccountGift',
  description: {
    markdown: 'Deletes a regular gift owned by a managed business account without receiving Telegram Stars for it. Requires the _can\\_convert\\_gifts\\_to\\_stars_ business bot right. The gift can be deleted only if it isn\'t limited (the field _total\\_count_ of the [Gift](https://core.telegram.org/bots/api#gift) is omitted) and wasn\'t refunded. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'owned_gift_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the regular gift that should be deleted',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const postStory: ApiMethod = {
  name: 'postStory',
  description: {
    markdown: 'Posts a story on behalf of a managed business account. Requires the _can\\_manage\\_stories_ business bot right. Returns [Story](https://core.telegram.org/bots/api#story) on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'content',
      type: {
        type: 'api-type',
        name: 'InputStoryContent',
      },
      description: {
        markdown: 'Content of the story',
      },
      required: true,
    },
    {
      name: 'active_period',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
            literal: 21600,
          },
          {
            type: 'int32',
            literal: 43200,
          },
          {
            type: 'int32',
            literal: 86400,
          },
          {
            type: 'int32',
            literal: 172800,
          },
        ],
      },
      description: {
        markdown: 'Period after which the story is moved to the archive, in seconds; must be one of `6 * 3600`, `12 * 3600`, `86400`, or `2 * 86400`',
      },
      required: true,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Caption of the story, 0-2048 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the story caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'areas',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'StoryArea',
        },
      },
      description: {
        markdown: 'An array of clickable areas to be shown on the story',
      },
      required: false,
    },
    {
      name: 'post_to_chat_page',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to keep the story accessible after it expires',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the content of the story must be protected from forwarding and screenshotting',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Story',
  },
}

const repostStory: ApiMethod = {
  name: 'repostStory',
  description: {
    markdown: 'Reposts a story on behalf of a business account from another business account. Both business accounts must be managed by the same bot, and the story on the source account must have been posted (or reposted) by the bot. Requires the _can\\_manage\\_stories_ business bot right for both business accounts. Returns [Story](https://core.telegram.org/bots/api#story) on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'from_chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the chat which posted the story that should be reposted',
      },
      required: true,
    },
    {
      name: 'from_story_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the story that should be reposted',
      },
      required: true,
    },
    {
      name: 'active_period',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
            literal: 21600,
          },
          {
            type: 'int32',
            literal: 43200,
          },
          {
            type: 'int32',
            literal: 86400,
          },
          {
            type: 'int32',
            literal: 172800,
          },
        ],
      },
      description: {
        markdown: 'Period after which the story is moved to the archive, in seconds; must be one of `6 * 3600`, `12 * 3600`, `86400`, or `2 * 86400`',
      },
      required: true,
    },
    {
      name: 'post_to_chat_page',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to keep the story accessible after it expires',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the content of the story must be protected from forwarding and screenshotting',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Story',
  },
}

const editStory: ApiMethod = {
  name: 'editStory',
  description: {
    markdown: 'Edits a story previously posted by the bot on behalf of a managed business account. Requires the _can\\_manage\\_stories_ business bot right. Returns [Story](https://core.telegram.org/bots/api#story) on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'story_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the story to edit',
      },
      required: true,
    },
    {
      name: 'content',
      type: {
        type: 'api-type',
        name: 'InputStoryContent',
      },
      description: {
        markdown: 'Content of the story',
      },
      required: true,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Caption of the story, 0-2048 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the story caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'areas',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'StoryArea',
        },
      },
      description: {
        markdown: 'An array of clickable areas to be shown on the story',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Story',
  },
}

const deleteStory: ApiMethod = {
  name: 'deleteStory',
  description: {
    markdown: 'Deletes a story previously posted by the bot on behalf of a managed business account. Requires the _can\\_manage\\_stories_ business bot right. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection',
      },
      required: true,
    },
    {
      name: 'story_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the story to delete',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const answerWebAppQuery: ApiMethod = {
  name: 'answerWebAppQuery',
  description: {
    markdown: 'Use this method to set the result of an interaction with a [Web App](https://core.telegram.org/bots/webapps) and send a corresponding message on behalf of the user to the chat from which the query originated. On success, a [SentWebAppMessage](https://core.telegram.org/bots/api#sentwebappmessage) object is returned.',
  },
  parameters: [
    {
      name: 'web_app_query_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier for the query to be answered',
      },
      required: true,
    },
    {
      name: 'result',
      type: {
        type: 'api-type',
        name: 'InlineQueryResult',
      },
      description: {
        markdown: 'An object describing the message to be sent',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'SentWebAppMessage',
  },
}

const savePreparedInlineMessage: ApiMethod = {
  name: 'savePreparedInlineMessage',
  description: {
    markdown: 'Stores a message that can be sent by a user of a Mini App. Returns a [PreparedInlineMessage](https://core.telegram.org/bots/api#preparedinlinemessage) object.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user that can use the prepared message',
      },
      required: true,
    },
    {
      name: 'result',
      type: {
        type: 'api-type',
        name: 'InlineQueryResult',
      },
      description: {
        markdown: 'An object describing the message to be sent',
      },
      required: true,
    },
    {
      name: 'allow_user_chats',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the message can be sent to private chats with users',
      },
      required: false,
    },
    {
      name: 'allow_bot_chats',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the message can be sent to private chats with bots',
      },
      required: false,
    },
    {
      name: 'allow_group_chats',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the message can be sent to group and supergroup chats',
      },
      required: false,
    },
    {
      name: 'allow_channel_chats',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the message can be sent to channel chats',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'PreparedInlineMessage',
  },
}

const savePreparedKeyboardButton: ApiMethod = {
  name: 'savePreparedKeyboardButton',
  description: {
    markdown: 'Stores a keyboard button that can be used by a user within a Mini App. Returns a [PreparedKeyboardButton](https://core.telegram.org/bots/api#preparedkeyboardbutton) object.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the target user that can use the button',
      },
      required: true,
    },
    {
      name: 'button',
      type: {
        type: 'api-type',
        name: 'KeyboardButton',
      },
      description: {
        markdown: 'An object describing the button to be saved. The button must be of the type _request\\_users_, _request\\_chat_, or _request\\_managed\\_bot_.',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'PreparedKeyboardButton',
  },
}

const editMessageText: ApiMethod = {
  name: 'editMessageText',
  description: {
    markdown: 'Use this method to edit text, rich and [game](https://core.telegram.org/bots/api#games) messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message to be edited was sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.',
      },
      required: false,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Identifier of the message to edit.',
      },
      required: false,
    },
    {
      name: 'inline_message_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Required if _chat\\_id_ and _message\\_id_ are not specified. Identifier of the inline message.',
      },
      required: false,
    },
    {
      name: 'text',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New text of the message, 1-4096 characters after entity parsing; required if _rich\\_message_ isn\'t specified',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in message text, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'link_preview_options',
      type: {
        type: 'api-type',
        name: 'LinkPreviewOptions',
      },
      description: {
        markdown: 'Link preview generation options for the message',
      },
      required: false,
    },
    {
      name: 'rich_message',
      type: {
        type: 'api-type',
        name: 'InputRichMessage',
      },
      description: {
        markdown: 'New rich content of the message; required if _text_ isn\'t specified. Direct upload of new files and explicit upload of files by a URL aren\'t supported when an inline message is edited.',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'union',
    types: [
      {
        type: 'api-type',
        name: 'Message',
      },
      {
        type: 'bool',
        literal: true,
      },
    ],
  },
}

const editMessageCaption: ApiMethod = {
  name: 'editMessageCaption',
  description: {
    markdown: 'Use this method to edit captions of messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message to be edited was sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.',
      },
      required: false,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Identifier of the message to edit.',
      },
      required: false,
    },
    {
      name: 'inline_message_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Required if _chat\\_id_ and _message\\_id_ are not specified. Identifier of the inline message.',
      },
      required: false,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New caption of the message, 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the message caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'show_caption_above_media',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the caption must be shown above the message media. Supported only for animation, live photo, paid media, photo, video and widget messages.',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'union',
    types: [
      {
        type: 'api-type',
        name: 'Message',
      },
      {
        type: 'bool',
        literal: true,
      },
    ],
  },
}

const editMessageMedia: ApiMethod = {
  name: 'editMessageMedia',
  description: {
    markdown: 'Use this method to edit animation, audio, document, live photo, photo, or video messages, or to replace a text or a rich message with media. If a message is part of a message album, then it can be edited only to an audio for audio albums, only to a document for document albums and to a photo, a live photo, or a video otherwise. When an inline message is edited, a new file can\'t be uploaded; use a previously uploaded file via its file\\_id or specify a URL. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message to be edited was sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.',
      },
      required: false,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Identifier of the message to edit.',
      },
      required: false,
    },
    {
      name: 'inline_message_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Required if _chat\\_id_ and _message\\_id_ are not specified. Identifier of the inline message.',
      },
      required: false,
    },
    {
      name: 'media',
      type: {
        type: 'api-type',
        name: 'InputMedia',
      },
      description: {
        markdown: 'An object for the new media content of the message',
      },
      required: true,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for a new [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'union',
    types: [
      {
        type: 'api-type',
        name: 'Message',
      },
      {
        type: 'bool',
        literal: true,
      },
    ],
  },
}

const editMessageLiveLocation: ApiMethod = {
  name: 'editMessageLiveLocation',
  description: {
    markdown: 'Use this method to edit live location messages. A location can be edited until its _live\\_period_ expires or editing is explicitly disabled by a call to [stopMessageLiveLocation](https://core.telegram.org/bots/api#stopmessagelivelocation). On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message to be edited was sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.',
      },
      required: false,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Identifier of the message to edit.',
      },
      required: false,
    },
    {
      name: 'inline_message_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Required if _chat\\_id_ and _message\\_id_ are not specified. Identifier of the inline message.',
      },
      required: false,
    },
    {
      name: 'latitude',
      type: {
        type: 'float',
      },
      description: {
        markdown: 'Latitude of new location',
      },
      required: true,
    },
    {
      name: 'longitude',
      type: {
        type: 'float',
      },
      description: {
        markdown: 'Longitude of new location',
      },
      required: true,
    },
    {
      name: 'live_period',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'New period in seconds during which the location can be updated, starting from the message send date. If 0x7FFFFFFF is specified, then the location can be updated forever. Otherwise, the new value must not exceed the current _live\\_period_ by more than a day, and the live location expiration date must remain within the next 90 days. If not specified, then _live\\_period_ remains unchanged.',
      },
      required: false,
    },
    {
      name: 'horizontal_accuracy',
      type: {
        type: 'float',
      },
      description: {
        markdown: 'The radius of uncertainty for the location, measured in meters; 0-1500',
      },
      required: false,
    },
    {
      name: 'heading',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      },
      required: false,
    },
    {
      name: 'proximity_alert_radius',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for a new [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'union',
    types: [
      {
        type: 'api-type',
        name: 'Message',
      },
      {
        type: 'bool',
        literal: true,
      },
    ],
  },
}

const stopMessageLiveLocation: ApiMethod = {
  name: 'stopMessageLiveLocation',
  description: {
    markdown: 'Use this method to stop updating a live location message before _live\\_period_ expires. On success, if the message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message to be edited was sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.',
      },
      required: false,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Identifier of the message with live location to stop.',
      },
      required: false,
    },
    {
      name: 'inline_message_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Required if _chat\\_id_ and _message\\_id_ are not specified. Identifier of the inline message.',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for a new [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'union',
    types: [
      {
        type: 'api-type',
        name: 'Message',
      },
      {
        type: 'bool',
        literal: true,
      },
    ],
  },
}

const editMessageChecklist: ApiMethod = {
  name: 'editMessageChecklist',
  description: {
    markdown: 'Use this method to edit a checklist on behalf of a connected business account. On success, the edited [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message to be edited was sent',
      },
      required: true,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message',
      },
      required: true,
    },
    {
      name: 'checklist',
      type: {
        type: 'api-type',
        name: 'InputChecklist',
      },
      description: {
        markdown: 'An object for the new checklist',
      },
      required: true,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for the new [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) for the message',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const editMessageWidgetData: ApiMethod = {
  name: 'editMessageWidgetData',
  description: {
    markdown: 'Use this method to edit data of a widget in a message sent by the bot or via the bot (for inline bots). Public data of a shared widget can be changed at most once per second. On success, _True_ is returned.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Unique identifier for the target chat or username of the target supergroup in the format `@username`.',
      },
      required: false,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Identifier of the message with the widget.',
      },
      required: false,
    },
    {
      name: 'inline_message_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Required if _chat\\_id_ and _message\\_id_ are not specified. Identifier of the inline message.',
      },
      required: false,
    },
    {
      name: 'public_data',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New public data of the widget, 0-1024 bytes; pass an empty string to remove the public data. If omitted, then the public data isn\'t changed.',
      },
      required: false,
    },
    {
      name: 'chat_data',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New data of the widget, which is specific to the message, 0-1024 bytes; pass an empty string to remove the data. If omitted, then the data isn\'t changed.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const editSharedWidgetData: ApiMethod = {
  name: 'editSharedWidgetData',
  description: {
    markdown: 'Use this method to edit public data of a shared widget created by the bot. A shared widget can be edited at most once per second. On success, _True_ is returned.',
  },
  parameters: [
    {
      name: 'widget_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the shared widget',
      },
      required: true,
    },
    {
      name: 'public_data',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New public data of the widget, 0-1024 bytes; pass an empty string to remove the public data',
      },
      required: true,
    },
    {
      name: 'cache_time',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum amount of time in seconds that the public data of the widget may be cached client-side; 5-3600. If omitted, then the current value is kept, which is 30 by default.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const editMessageReplyMarkup: ApiMethod = {
  name: 'editMessageReplyMarkup',
  description: {
    markdown: 'Use this method to edit only the reply markup of messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message to be edited was sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.',
      },
      required: false,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Identifier of the message to edit.',
      },
      required: false,
    },
    {
      name: 'inline_message_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Required if _chat\\_id_ and _message\\_id_ are not specified. Identifier of the inline message.',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'union',
    types: [
      {
        type: 'api-type',
        name: 'Message',
      },
      {
        type: 'bool',
        literal: true,
      },
    ],
  },
}

const stopPoll: ApiMethod = {
  name: 'stopPoll',
  description: {
    markdown: 'Use this method to stop a poll which was sent by the bot. On success, the stopped [Poll](https://core.telegram.org/bots/api#poll) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message to be edited was sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the original message with the poll',
      },
      required: true,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for a new message [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Poll',
  },
}

const editEphemeralMessageText: ApiMethod = {
  name: 'editEphemeralMessageText',
  description: {
    markdown: 'Use this method to edit an ephemeral text or rich message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, _True_ is returned.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'receiver_user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the user who received the message',
      },
      required: true,
    },
    {
      name: 'ephemeral_message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the ephemeral message to edit',
      },
      required: true,
    },
    {
      name: 'text',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New text of the message, 1-4096 characters after entity parsing; required if _rich\\_message_ isn\'t specified',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in message text, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'rich_message',
      type: {
        type: 'api-type',
        name: 'InputRichMessage',
      },
      description: {
        markdown: 'New rich content of the message; required if _text_ isn\'t specified',
      },
      required: false,
    },
    {
      name: 'link_preview_options',
      type: {
        type: 'api-type',
        name: 'LinkPreviewOptions',
      },
      description: {
        markdown: 'Link preview generation options for the message',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const editEphemeralMessageMedia: ApiMethod = {
  name: 'editEphemeralMessageMedia',
  description: {
    markdown: 'Use this method to edit the media of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, _True_ is returned.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'receiver_user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the user who received the message',
      },
      required: true,
    },
    {
      name: 'ephemeral_message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the ephemeral message to edit',
      },
      required: true,
    },
    {
      name: 'media',
      type: {
        type: 'api-type',
        name: 'InputMedia',
      },
      description: {
        markdown: 'An object for the new media content of the message',
      },
      required: true,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const editEphemeralMessageCaption: ApiMethod = {
  name: 'editEphemeralMessageCaption',
  description: {
    markdown: 'Use this method to edit the caption of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, _True_ is returned.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'receiver_user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the user who received the message',
      },
      required: true,
    },
    {
      name: 'ephemeral_message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the ephemeral message to edit',
      },
      required: true,
    },
    {
      name: 'caption',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'New caption of the message, 0-1024 characters after entities parsing',
      },
      required: false,
    },
    {
      name: 'parse_mode',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'HTML',
          },
          {
            type: 'str',
            literal: 'MarkdownV2',
          },
          {
            type: 'str',
            literal: 'Markdown',
          },
        ],
      },
      description: {
        markdown: 'Mode for parsing entities in the message caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details.',
      },
      required: false,
    },
    {
      name: 'caption_entities',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'MessageEntity',
        },
      },
      description: {
        markdown: 'An array of special entities that appear in the caption, which can be specified instead of _parse\\_mode_',
      },
      required: false,
    },
    {
      name: 'show_caption_above_media',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the caption must be shown above the message media. Supported only for animation, live photo, photo and video messages.',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const editEphemeralMessageReplyMarkup: ApiMethod = {
  name: 'editEphemeralMessageReplyMarkup',
  description: {
    markdown: 'Use this method to edit only the reply markup of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, _True_ is returned.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'receiver_user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the user who received the message',
      },
      required: true,
    },
    {
      name: 'ephemeral_message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the ephemeral message to edit',
      },
      required: true,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards)',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const approveSuggestedPost: ApiMethod = {
  name: 'approveSuggestedPost',
  description: {
    markdown: 'Use this method to approve a suggested post in a direct messages chat. The bot must have the \'can\\_post\\_messages\' administrator right in the corresponding channel chat. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target direct messages chat',
      },
      required: true,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of a suggested post message to approve',
      },
      required: true,
    },
    {
      name: 'send_date',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Point in time (Unix timestamp) when the post is expected to be published; omit if the date has already been specified when the suggested post was created. If specified, then the date must not be more than 2678400 seconds (30 days) in the future.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const declineSuggestedPost: ApiMethod = {
  name: 'declineSuggestedPost',
  description: {
    markdown: 'Use this method to decline a suggested post in a direct messages chat. The bot must have the \'can\\_manage\\_direct\\_messages\' administrator right in the corresponding channel chat. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target direct messages chat',
      },
      required: true,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of a suggested post message to decline',
      },
      required: true,
    },
    {
      name: 'comment',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Comment for the creator of the suggested post; 0-128 characters',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteMessage: ApiMethod = {
  name: 'deleteMessage',
  description: {
    markdown: 'Use this method to delete a message, including service messages, with the following limitations:\n\n\\- A message can only be deleted if it was sent less than 48 hours ago.\n\n\\- Service messages about a supergroup, channel, or forum topic creation can\'t be deleted.\n\n\\- A dice message in a private chat can only be deleted if it was sent more than 24 hours ago.\n\n\\- Bots can delete outgoing messages in private chats, groups, and supergroups.\n\n\\- Bots can delete incoming messages in private chats.\n\n\\- Bots granted _can\\_post\\_messages_ permissions can delete outgoing messages in channels.\n\n\\- If the bot is an administrator of a group, it can delete any message there.\n\n\\- If the bot has the _can\\_delete\\_messages_ administrator right in a supergroup or a channel, it can delete any message there.\n\n\\- If the bot has the _can\\_manage\\_direct\\_messages_ administrator right in a channel, it can delete any message in the corresponding direct messages chat.\n\nReturns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the message to delete',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteMessages: ApiMethod = {
  name: 'deleteMessages',
  description: {
    markdown: 'Use this method to delete multiple messages simultaneously. If some of the specified messages can\'t be found, they are skipped. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_ids',
      type: {
        type: 'array',
        of: {
          type: 'int32',
        },
      },
      description: {
        markdown: 'An array of 1-100 identifiers of messages to delete. See [deleteMessage](https://core.telegram.org/bots/api#deletemessage) for limitations on which messages can be deleted.',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteEphemeralMessage: ApiMethod = {
  name: 'deleteEphemeralMessage',
  description: {
    markdown: 'Use this method to delete an ephemeral message. Note that it is not guaranteed that the user will receive the message deletion event, especially if they are offline. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'receiver_user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the user who received the message',
      },
      required: true,
    },
    {
      name: 'ephemeral_message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the ephemeral message to delete',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteMessageReaction: ApiMethod = {
  name: 'deleteMessageReaction',
  description: {
    markdown: 'Use this method to remove a reaction from a message in a group or a supergroup chat. The bot must have the \'can\\_delete\\_messages\' administrator right in the chat. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the target message',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the user whose reaction will be removed, if the reaction was added by a user',
      },
      required: false,
    },
    {
      name: 'actor_chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the chat whose reaction will be removed, if the reaction was added by a chat',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteAllMessageReactions: ApiMethod = {
  name: 'deleteAllMessageReactions',
  description: {
    markdown: 'Use this method to remove up to 10000 recent reactions in a group or a supergroup chat added by a given user or chat. The bot must have the \'can\\_delete\\_messages\' administrator right in the chat. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target supergroup in the format `@username`',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the user whose reactions will be removed, if the reactions were added by a user',
      },
      required: false,
    },
    {
      name: 'actor_chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the chat whose reactions will be removed, if the reactions were added by a chat',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const sendSticker: ApiMethod = {
  name: 'sendSticker',
  description: {
    markdown: 'Use this method to send static .WEBP, [animated](https://telegram.org/blog/animated-stickers) .TGS, or [video](https://telegram.org/blog/video-stickers-better-reactions) .WEBM stickers. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'sticker',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Sticker to send. Pass a file\\_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a .WEBP sticker from the Internet, or upload a new .WEBP, .TGS, or .WEBM sticker using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Video and animated stickers can\'t be sent via an HTTP URL.',
      },
      required: true,
    },
    {
      name: 'emoji',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Emoji associated with the sticker; only for just uploaded stickers',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const getStickerSet: ApiMethod = {
  name: 'getStickerSet',
  description: {
    markdown: 'Use this method to get a sticker set. On success, a [StickerSet](https://core.telegram.org/bots/api#stickerset) object is returned.',
  },
  parameters: [
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Name of the sticker set',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'StickerSet',
  },
}

const getCustomEmojiStickers: ApiMethod = {
  name: 'getCustomEmojiStickers',
  description: {
    markdown: 'Use this method to get information about custom emoji stickers by their identifiers. Returns an Array of [Sticker](https://core.telegram.org/bots/api#sticker) objects.',
  },
  parameters: [
    {
      name: 'custom_emoji_ids',
      type: {
        type: 'array',
        of: {
          type: 'str',
        },
      },
      description: {
        markdown: 'An array of custom emoji identifiers. At most 200 custom emoji identifiers can be specified.',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'array',
    of: {
      type: 'api-type',
      name: 'Sticker',
    },
  },
}

const uploadStickerFile: ApiMethod = {
  name: 'uploadStickerFile',
  description: {
    markdown: 'Use this method to upload a file with a sticker for later use in the [createNewStickerSet](https://core.telegram.org/bots/api#createnewstickerset), [addStickerToSet](https://core.telegram.org/bots/api#addstickertoset), or [replaceStickerInSet](https://core.telegram.org/bots/api#replacestickerinset) methods (the file can be used multiple times). Returns the uploaded [File](https://core.telegram.org/bots/api#file) on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'User identifier of sticker file owner',
      },
      required: true,
    },
    {
      name: 'sticker',
      type: {
        type: 'input-file',
      },
      description: {
        markdown: 'A file with the sticker in .WEBP, .PNG, .TGS, or .WEBM format. See [](https://core.telegram.org/stickers)[https://core.telegram.org/stickers](https://core.telegram.org/stickers) for technical requirements. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files)',
      },
      required: true,
    },
    {
      name: 'sticker_format',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'static',
          },
          {
            type: 'str',
            literal: 'animated',
          },
          {
            type: 'str',
            literal: 'video',
          },
        ],
      },
      description: {
        markdown: 'Format of the sticker, must be one of “static”, “animated”, “video”',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'File',
  },
}

const createNewStickerSet: ApiMethod = {
  name: 'createNewStickerSet',
  description: {
    markdown: 'Use this method to create a new sticker set owned by a user. The bot will be able to edit the sticker set thus created. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'User identifier of created sticker set owner',
      },
      required: true,
    },
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Short name of sticker set, to be used in `t.me/addstickers/` URLs (e.g., _animals_). Can contain only English letters, digits and underscores. Must begin with a letter, can\'t contain consecutive underscores and must end in `"_by_<bot_username>"`. `<bot_username>` is case insensitive. 1-64 characters.',
      },
      required: true,
    },
    {
      name: 'title',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Sticker set title, 1-64 characters',
      },
      required: true,
    },
    {
      name: 'stickers',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'InputSticker',
        },
      },
      description: {
        markdown: 'An array of 1-50 initial stickers to be added to the sticker set',
      },
      required: true,
    },
    {
      name: 'sticker_type',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'regular',
          },
          {
            type: 'str',
            literal: 'mask',
          },
          {
            type: 'str',
            literal: 'custom_emoji',
          },
        ],
      },
      description: {
        markdown: 'Type of stickers in the set, pass “regular”, “mask”, or “custom\\_emoji”. By default, a regular sticker set is created.',
      },
      required: false,
    },
    {
      name: 'needs_repainting',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if stickers in the sticker set must be repainted to the color of text when used in messages, the accent color if used as emoji status, white on chat photos, or another appropriate color based on context; for custom emoji sticker sets only',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const addStickerToSet: ApiMethod = {
  name: 'addStickerToSet',
  description: {
    markdown: 'Use this method to add a new sticker to a set created by the bot. Emoji sticker sets can have up to 200 stickers. Other sticker sets can have up to 120 stickers. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'User identifier of sticker set owner',
      },
      required: true,
    },
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Sticker set name',
      },
      required: true,
    },
    {
      name: 'sticker',
      type: {
        type: 'api-type',
        name: 'InputSticker',
      },
      description: {
        markdown: 'An object with information about the added sticker. If exactly the same sticker had already been added to the set, then the set isn\'t changed.',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setStickerPositionInSet: ApiMethod = {
  name: 'setStickerPositionInSet',
  description: {
    markdown: 'Use this method to move a sticker in a set created by the bot to a specific position. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'sticker',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'File identifier of the sticker',
      },
      required: true,
    },
    {
      name: 'position',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'New sticker position in the set, zero-based',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteStickerFromSet: ApiMethod = {
  name: 'deleteStickerFromSet',
  description: {
    markdown: 'Use this method to delete a sticker from a set created by the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'sticker',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'File identifier of the sticker',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const replaceStickerInSet: ApiMethod = {
  name: 'replaceStickerInSet',
  description: {
    markdown: 'Use this method to replace an existing sticker in a sticker set with a new one. The method is equivalent to calling [deleteStickerFromSet](https://core.telegram.org/bots/api#deletestickerfromset), then [addStickerToSet](https://core.telegram.org/bots/api#addstickertoset), then [setStickerPositionInSet](https://core.telegram.org/bots/api#setstickerpositioninset). Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'User identifier of the sticker set owner',
      },
      required: true,
    },
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Sticker set name',
      },
      required: true,
    },
    {
      name: 'old_sticker',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'File identifier of the replaced sticker',
      },
      required: true,
    },
    {
      name: 'sticker',
      type: {
        type: 'api-type',
        name: 'InputSticker',
      },
      description: {
        markdown: 'An object with information about the added sticker. If exactly the same sticker had already been added to the set, then the set remains unchanged.',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setStickerEmojiList: ApiMethod = {
  name: 'setStickerEmojiList',
  description: {
    markdown: 'Use this method to change the list of emoji assigned to a regular or custom emoji sticker. The sticker must belong to a sticker set created by the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'sticker',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'File identifier of the sticker',
      },
      required: true,
    },
    {
      name: 'emoji_list',
      type: {
        type: 'array',
        of: {
          type: 'str',
        },
      },
      description: {
        markdown: 'An array of 1-20 emoji associated with the sticker',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setStickerKeywords: ApiMethod = {
  name: 'setStickerKeywords',
  description: {
    markdown: 'Use this method to change search keywords assigned to a regular or custom emoji sticker. The sticker must belong to a sticker set created by the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'sticker',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'File identifier of the sticker',
      },
      required: true,
    },
    {
      name: 'keywords',
      type: {
        type: 'array',
        of: {
          type: 'str',
        },
      },
      description: {
        markdown: 'An array of 0-20 search keywords for the sticker with a total length of up to 64 characters',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setStickerMaskPosition: ApiMethod = {
  name: 'setStickerMaskPosition',
  description: {
    markdown: 'Use this method to change the [mask position](https://core.telegram.org/bots/api#maskposition) of a mask sticker. The sticker must belong to a sticker set that was created by the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'sticker',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'File identifier of the sticker',
      },
      required: true,
    },
    {
      name: 'mask_position',
      type: {
        type: 'api-type',
        name: 'MaskPosition',
      },
      description: {
        markdown: 'An object with the position where the mask should be placed on faces. Omit the parameter to remove the mask position.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setStickerSetTitle: ApiMethod = {
  name: 'setStickerSetTitle',
  description: {
    markdown: 'Use this method to set the title of a created sticker set. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Sticker set name',
      },
      required: true,
    },
    {
      name: 'title',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Sticker set title, 1-64 characters',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setStickerSetThumbnail: ApiMethod = {
  name: 'setStickerSetThumbnail',
  description: {
    markdown: 'Use this method to set the thumbnail of a regular or mask sticker set. The format of the thumbnail file must match the format of the stickers in the set. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Sticker set name',
      },
      required: true,
    },
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'User identifier of the sticker set owner',
      },
      required: true,
    },
    {
      name: 'thumbnail',
      type: {
        type: 'union',
        types: [
          {
            type: 'input-file',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'A **.WEBP** or **.PNG** image with the thumbnail, must be up to 128 kilobytes in size and have a width and height of exactly 100px, or a **.TGS** animation with a thumbnail up to 32 kilobytes in size (see [](https://core.telegram.org/stickers#animation-requirements)[https://core.telegram.org/stickers#animation-requirements](https://core.telegram.org/stickers#animation-requirements) for animated sticker technical requirements), or a **.WEBM** video with the thumbnail up to 32 kilobytes in size; see [](https://core.telegram.org/stickers#video-requirements)[https://core.telegram.org/stickers#video-requirements](https://core.telegram.org/stickers#video-requirements) for video sticker technical requirements. Pass a _file\\_id_ as a String to send a file that already exists on the Telegram servers, pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Animated and video sticker set thumbnails can\'t be uploaded via HTTP URL. If omitted, then the thumbnail is dropped and the first sticker is used as the thumbnail.',
      },
      required: false,
    },
    {
      name: 'format',
      type: {
        type: 'union',
        types: [
          {
            type: 'str',
            literal: 'static',
          },
          {
            type: 'str',
            literal: 'animated',
          },
          {
            type: 'str',
            literal: 'video',
          },
        ],
      },
      description: {
        markdown: 'Format of the thumbnail, must be one of “static” for a **.WEBP** or **.PNG** image, “animated” for a **.TGS** animation, or “video” for a **.WEBM** video',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setCustomEmojiStickerSetThumbnail: ApiMethod = {
  name: 'setCustomEmojiStickerSetThumbnail',
  description: {
    markdown: 'Use this method to set the thumbnail of a custom emoji sticker set. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Sticker set name',
      },
      required: true,
    },
    {
      name: 'custom_emoji_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Custom emoji identifier of a sticker from the sticker set; pass an empty string to drop the thumbnail and use the first sticker as the thumbnail',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const deleteStickerSet: ApiMethod = {
  name: 'deleteStickerSet',
  description: {
    markdown: 'Use this method to delete a sticker set that was created by the bot. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Sticker set name',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const sendRichMessage: ApiMethod = {
  name: 'sendRichMessage',
  description: {
    markdown: 'Use this method to send rich messages. If the message contains a block with a media element, then the bot must have the right to send the media to the chat. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent. The bot can send rich messages on behalf of a business account only if the corresponding user can send rich messages.',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query',
      },
      required: false,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'ephemeral_message_parameters',
      type: {
        type: 'api-type',
        name: 'EphemeralMessageParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the ephemeral message to send',
      },
      required: false,
    },
    {
      name: 'rich_message',
      type: {
        type: 'api-type',
        name: 'InputRichMessage',
      },
      description: {
        markdown: 'The message to be sent',
      },
      required: true,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'union',
        types: [
          {
            type: 'api-type',
            name: 'InlineKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardMarkup',
          },
          {
            type: 'api-type',
            name: 'ReplyKeyboardRemove',
          },
          {
            type: 'api-type',
            name: 'ForceReply',
          },
        ],
      },
      description: {
        markdown: 'Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const sendRichMessageDraft: ApiMethod = {
  name: 'sendRichMessageDraft',
  description: {
    markdown: 'Use this method to stream a partial rich message to a user while the message is being generated. Note that the streamed draft is ephemeral and acts as a temporary 30-second preview - once the output is finalized, you **must** call [sendRichMessage](https://core.telegram.org/bots/api#sendrichmessage) with the complete message to persist it in the user\'s chat. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target private chat',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread',
      },
      required: false,
    },
    {
      name: 'draft_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier of the message draft; must be non-zero. Changes to drafts with the same identifier are animated. Otherwise, the draft is replaced without animation.',
      },
      required: true,
    },
    {
      name: 'rich_message',
      type: {
        type: 'api-type',
        name: 'InputRichMessage',
      },
      description: {
        markdown: 'The partial message to be streamed. Direct upload of new files and explicit upload of files by a URL aren\'t supported.',
      },
      required: true,
    },
    {
      name: 'can_stop',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to show the user a button to stop further drafts. The bot will receive an [Update](https://core.telegram.org/bots/api#update) “stopped\\_message\\_generation” if the user presses the button.',
      },
      required: false,
    },
    {
      name: 'keep_on_stop',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to keep the draft in the chat when the button is pressed. The draft will still disappear after a short time or if the bot sends a message. To fully preserve the partial draft, the bot should send it as a new message.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const answerInlineQuery: ApiMethod = {
  name: 'answerInlineQuery',
  description: {
    markdown: 'Use this method to send answers to an inline query. On success, _True_ is returned.\n\nNo more than **50** results per query are allowed.',
  },
  parameters: [
    {
      name: 'inline_query_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier for the answered query',
      },
      required: true,
    },
    {
      name: 'results',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'InlineQueryResult',
        },
      },
      description: {
        markdown: 'An array of results for the inline query',
      },
      required: true,
    },
    {
      name: 'cache_time',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.',
      },
      required: false,
    },
    {
      name: 'is_personal',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query.',
      },
      required: false,
    },
    {
      name: 'next_offset',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don\'t support pagination. Offset length can\'t exceed 64 bytes.',
      },
      required: false,
    },
    {
      name: 'button',
      type: {
        type: 'api-type',
        name: 'InlineQueryResultsButton',
      },
      description: {
        markdown: 'An object describing a button to be shown above inline query results',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const sendInvoice: ApiMethod = {
  name: 'sendInvoice',
  description: {
    markdown: 'Use this method to send invoices. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'direct_messages_topic_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat',
      },
      required: false,
    },
    {
      name: 'title',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Product name, 1-32 characters',
      },
      required: true,
    },
    {
      name: 'description',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Product description, 1-255 characters',
      },
      required: true,
    },
    {
      name: 'payload',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user; use it for your internal processes.',
      },
      required: true,
    },
    {
      name: 'provider_token',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Payment provider token, obtained via [@BotFather](https://t.me/botfather). Pass an empty string for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'currency',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Three-letter ISO 4217 currency code, see [more on currencies](https://core.telegram.org/bots/payments#supported-currencies). Pass “XTR” for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: true,
    },
    {
      name: 'prices',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'LabeledPrice',
        },
      },
      description: {
        markdown: 'Price breakdown, an array of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.). Must contain exactly one item for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: true,
    },
    {
      name: 'max_tip_amount',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum accepted amount for tips in the _smallest units_ of the currency (integer, **not** float/double). For example, for a maximum tip of `US$ 1.45` pass `max_tip_amount = 145`. See the _exp_ parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json); it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). Defaults to 0. Not supported for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'suggested_tip_amounts',
      type: {
        type: 'array',
        of: {
          type: 'int32',
        },
      },
      description: {
        markdown: 'An array of suggested amounts of tips in the _smallest units_ of the currency (integer, **not** float/double). At most 4 suggested tip amounts can be specified. The suggested tip amounts must be positive, passed in a strictly increasing order and must not exceed _max\\_tip\\_amount_.',
      },
      required: false,
    },
    {
      name: 'start_parameter',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique deep-linking parameter. If left empty, **forwarded copies** of the sent message will have a _Pay_ button, allowing multiple users to pay directly from the forwarded message, using the same invoice. If non-empty, forwarded copies of the sent message will have a _URL_ button with a deep link to the bot (instead of a _Pay_ button), with the value used as the start parameter.',
      },
      required: false,
    },
    {
      name: 'provider_data',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of the required fields should be provided by the payment provider.',
      },
      required: false,
    },
    {
      name: 'photo_url',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
      },
      required: false,
    },
    {
      name: 'photo_size',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Photo size in bytes',
      },
      required: false,
    },
    {
      name: 'photo_width',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Photo width',
      },
      required: false,
    },
    {
      name: 'photo_height',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Photo height',
      },
      required: false,
    },
    {
      name: 'need_name',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if you require the user\'s full name to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'need_phone_number',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if you require the user\'s phone number to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'need_email',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if you require the user\'s email address to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'need_shipping_address',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if you require the user\'s shipping address to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'send_phone_number_to_provider',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the user\'s phone number should be sent to the provider. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'send_email_to_provider',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the user\'s email address should be sent to the provider. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'is_flexible',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the final price depends on the shipping method. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'suggested_post_parameters',
      type: {
        type: 'api-type',
        name: 'SuggestedPostParameters',
      },
      description: {
        markdown: 'An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards). If empty, one \'Pay `total price`\' button will be shown. If not empty, the first button must be a Pay button.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const createInvoiceLink: ApiMethod = {
  name: 'createInvoiceLink',
  description: {
    markdown: 'Use this method to create a link for an invoice. Returns the created invoice link as _String_ on success.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the link will be created. For payments in [Telegram Stars](https://t.me/BotNews/90) only.',
      },
      required: false,
    },
    {
      name: 'title',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Product name, 1-32 characters',
      },
      required: true,
    },
    {
      name: 'description',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Product description, 1-255 characters',
      },
      required: true,
    },
    {
      name: 'payload',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user; use it for your internal processes.',
      },
      required: true,
    },
    {
      name: 'provider_token',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Payment provider token, obtained via [@BotFather](https://t.me/botfather). Pass an empty string for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'currency',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Three-letter ISO 4217 currency code, see [more on currencies](https://core.telegram.org/bots/payments#supported-currencies). Pass “XTR” for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: true,
    },
    {
      name: 'prices',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'LabeledPrice',
        },
      },
      description: {
        markdown: 'Price breakdown, an array of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.). Must contain exactly one item for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: true,
    },
    {
      name: 'subscription_period',
      type: {
        type: 'int32',
        literal: 2592000,
      },
      description: {
        markdown: 'The number of seconds the subscription will be active for before the next payment. The currency must be set to “XTR” (Telegram Stars) if the parameter is used. Currently, it must always be 2592000 (30 days) if specified. Any number of subscriptions can be active for a given bot at the same time, including multiple concurrent subscriptions from the same user. Subscription price must not exceed 10000 Telegram Stars.',
      },
      required: false,
    },
    {
      name: 'max_tip_amount',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum accepted amount for tips in the _smallest units_ of the currency (integer, **not** float/double). For example, for a maximum tip of `US$ 1.45` pass `max_tip_amount = 145`. See the _exp_ parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json); it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). Defaults to 0. Not supported for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'suggested_tip_amounts',
      type: {
        type: 'array',
        of: {
          type: 'int32',
        },
      },
      description: {
        markdown: 'An array of suggested amounts of tips in the _smallest units_ of the currency (integer, **not** float/double). At most 4 suggested tip amounts can be specified. The suggested tip amounts must be positive, passed in a strictly increasing order and must not exceed _max\\_tip\\_amount_.',
      },
      required: false,
    },
    {
      name: 'provider_data',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of the required fields should be provided by the payment provider.',
      },
      required: false,
    },
    {
      name: 'photo_url',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service.',
      },
      required: false,
    },
    {
      name: 'photo_size',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Photo size in bytes',
      },
      required: false,
    },
    {
      name: 'photo_width',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Photo width',
      },
      required: false,
    },
    {
      name: 'photo_height',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Photo height',
      },
      required: false,
    },
    {
      name: 'need_name',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if you require the user\'s full name to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'need_phone_number',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if you require the user\'s phone number to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'need_email',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if you require the user\'s email address to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'need_shipping_address',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if you require the user\'s shipping address to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'send_phone_number_to_provider',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the user\'s phone number should be sent to the provider. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'send_email_to_provider',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the user\'s email address should be sent to the provider. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
    {
      name: 'is_flexible',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the final price depends on the shipping method. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90).',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'str',
  },
}

const answerShippingQuery: ApiMethod = {
  name: 'answerShippingQuery',
  description: {
    markdown: 'If you sent an invoice requesting a shipping address and the parameter _is\\_flexible_ was specified, the Bot API will send an [Update](https://core.telegram.org/bots/api#update) with a _shipping\\_query_ field to the bot. Use this method to reply to shipping queries. On success, _True_ is returned.',
  },
  parameters: [
    {
      name: 'shipping_query_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier for the query to be answered',
      },
      required: true,
    },
    {
      name: 'ok',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if delivery to the specified address is possible and _False_ if there are any problems (for example, if delivery to the specified address is not possible)',
      },
      required: true,
    },
    {
      name: 'shipping_options',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'ShippingOption',
        },
      },
      description: {
        markdown: 'Required if _ok_ is _True_. An array of available shipping options.',
      },
      required: false,
    },
    {
      name: 'error_message',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Required if _ok_ is _False_. Error message in human-readable form that explains why it is impossible to complete the order (e.g. “Sorry, delivery to your desired address is unavailable”). Telegram will display this message to the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const answerPreCheckoutQuery: ApiMethod = {
  name: 'answerPreCheckoutQuery',
  description: {
    markdown: 'Once the user has confirmed their payment and shipping details, the Bot API sends the final confirmation in the form of an [Update](https://core.telegram.org/bots/api#update) with the field _pre\\_checkout\\_query_. Use this method to respond to such pre-checkout queries. On success, _True_ is returned. **Note:** The Bot API must receive an answer within 10 seconds after the pre-checkout query was sent.',
  },
  parameters: [
    {
      name: 'pre_checkout_query_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier for the query to be answered',
      },
      required: true,
    },
    {
      name: 'ok',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Specify _True_ if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use _False_ if there are any problems.',
      },
      required: true,
    },
    {
      name: 'error_message',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Required if _ok_ is _False_. Error message in human-readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const getMyStarBalance: ApiMethod = {
  name: 'getMyStarBalance',
  description: {
    markdown: 'A method to get the current Telegram Stars balance of the bot. Requires no parameters. On success, returns a [StarAmount](https://core.telegram.org/bots/api#staramount) object.',
  },
  parameters: [],
  returnType: {
    type: 'api-type',
    name: 'StarAmount',
  },
}

const getStarTransactions: ApiMethod = {
  name: 'getStarTransactions',
  description: {
    markdown: 'Returns the bot\'s Telegram Star transactions in chronological order. On success, returns a [StarTransactions](https://core.telegram.org/bots/api#startransactions) object.',
  },
  parameters: [
    {
      name: 'offset',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Number of transactions to skip in the response',
      },
      required: false,
    },
    {
      name: 'limit',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'The maximum number of transactions to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'StarTransactions',
  },
}

const refundStarPayment: ApiMethod = {
  name: 'refundStarPayment',
  description: {
    markdown: 'Refunds a successful payment in [Telegram Stars](https://t.me/BotNews/90). Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the user whose payment will be refunded',
      },
      required: true,
    },
    {
      name: 'telegram_payment_charge_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Telegram payment identifier',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const editUserStarSubscription: ApiMethod = {
  name: 'editUserStarSubscription',
  description: {
    markdown: 'Allows the bot to cancel or re-enable extension of a subscription paid in Telegram Stars. Returns _True_ on success.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Identifier of the user whose subscription will be edited',
      },
      required: true,
    },
    {
      name: 'telegram_payment_charge_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Telegram payment identifier for the subscription',
      },
      required: true,
    },
    {
      name: 'is_canceled',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to cancel extension of the user subscription; the subscription must be active up to the end of the current subscription period. Pass _False_ to allow the user to re-enable a subscription that was previously canceled by the bot.',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const setPassportDataErrors: ApiMethod = {
  name: 'setPassportDataErrors',
  description: {
    markdown: 'Informs a user that some of the Telegram Passport elements they provided contain errors. The user will not be able to re-submit their Passport to you until the errors are fixed (the contents of the field for which you returned the error must change). Returns _True_ on success.\n\nUse this if the data submitted by the user doesn\'t satisfy the standards your service requires for any reason. For example, if a birthday date seems invalid, a submitted document is blurry, a scan shows evidence of tampering, etc. Supply some details in the error message to make sure the user knows how to correct the issues.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'User identifier',
      },
      required: true,
    },
    {
      name: 'errors',
      type: {
        type: 'array',
        of: {
          type: 'api-type',
          name: 'PassportElementError',
        },
      },
      description: {
        markdown: 'An array describing the errors',
      },
      required: true,
    },
  ],
  returnType: {
    type: 'bool',
    literal: true,
  },
}

const sendGame: ApiMethod = {
  name: 'sendGame',
  description: {
    markdown: 'Use this method to send a game. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned.',
  },
  parameters: [
    {
      name: 'business_connection_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the business connection on behalf of which the message will be sent',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'union',
        types: [
          {
            type: 'int32',
          },
          {
            type: 'str',
          },
        ],
      },
      description: {
        markdown: 'Unique identifier for the target chat or username of the target bot in the format `@username`. Games can\'t be sent to channel direct messages chats and channel chats.',
      },
      required: true,
    },
    {
      name: 'message_thread_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only',
      },
      required: false,
    },
    {
      name: 'game_short_name',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Short name of the game, serves as the unique identifier for the game. Set up your games via [@BotFather](https://t.me/botfather).',
      },
      required: true,
    },
    {
      name: 'disable_notification',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      },
      required: false,
    },
    {
      name: 'protect_content',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Protects the contents of the sent message from forwarding and saving',
      },
      required: false,
    },
    {
      name: 'allow_paid_broadcast',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot\'s balance.',
      },
      required: false,
    },
    {
      name: 'message_effect_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Unique identifier of the message effect to be added to the message; for private chats only',
      },
      required: false,
    },
    {
      name: 'reply_parameters',
      type: {
        type: 'api-type',
        name: 'ReplyParameters',
      },
      description: {
        markdown: 'Description of the message to reply to',
      },
      required: false,
    },
    {
      name: 'reply_markup',
      type: {
        type: 'api-type',
        name: 'InlineKeyboardMarkup',
      },
      description: {
        markdown: 'An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards). If empty, one \'Play game\\_title\' button will be shown. If not empty, the first button must launch the game.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'api-type',
    name: 'Message',
  },
}

const setGameScore: ApiMethod = {
  name: 'setGameScore',
  description: {
    markdown: 'Use this method to set the score of the specified user in a game message. On success, if the message is not an inline message, the [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. Returns an error if the new score is not greater than the user\'s current score in the chat and _force_ is _False_.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'User identifier',
      },
      required: true,
    },
    {
      name: 'score',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'New score, must be non-negative',
      },
      required: true,
    },
    {
      name: 'force',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters.',
      },
      required: false,
    },
    {
      name: 'disable_edit_message',
      type: {
        type: 'bool',
      },
      description: {
        markdown: 'Pass _True_ if the game message should not be automatically edited to include the current scoreboard',
      },
      required: false,
    },
    {
      name: 'chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Unique identifier for the target chat.',
      },
      required: false,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Identifier of the sent message.',
      },
      required: false,
    },
    {
      name: 'inline_message_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Required if _chat\\_id_ and _message\\_id_ are not specified. Identifier of the inline message.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'union',
    types: [
      {
        type: 'api-type',
        name: 'Message',
      },
      {
        type: 'bool',
        literal: true,
      },
    ],
  },
}

const getGameHighScores: ApiMethod = {
  name: 'getGameHighScores',
  description: {
    markdown: 'Use this method to get data for high score tables. Will return the score of the specified user and several of their neighbors in a game. Returns an Array of [GameHighScore](https://core.telegram.org/bots/api#gamehighscore) objects.\n\n> This method will currently return scores for the target user, plus two of their closest neighbors on each side. Will also return the top three users if the user and their neighbors are not among them. Please note that this behavior is subject to change.',
  },
  parameters: [
    {
      name: 'user_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Target user id',
      },
      required: true,
    },
    {
      name: 'chat_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Unique identifier for the target chat.',
      },
      required: false,
    },
    {
      name: 'message_id',
      type: {
        type: 'int32',
      },
      description: {
        markdown: 'Required if _inline\\_message\\_id_ is not specified. Identifier of the sent message.',
      },
      required: false,
    },
    {
      name: 'inline_message_id',
      type: {
        type: 'str',
      },
      description: {
        markdown: 'Required if _chat\\_id_ and _message\\_id_ are not specified. Identifier of the inline message.',
      },
      required: false,
    },
  ],
  returnType: {
    type: 'array',
    of: {
      type: 'api-type',
      name: 'GameHighScore',
    },
  },
}

/**
 * Definition of all Bot API methods as an object.
 *
 * Properties are defined in the same order as they appear in the
 * {@link https://core.telegram.org/bots/api Telegram Bot API documentation}.
 */
export const methods = {
  getUpdates,
  setWebhook,
  deleteWebhook,
  getWebhookInfo,
  getMe,
  logOut,
  close,
  sendMessage,
  forwardMessage,
  forwardMessages,
  copyMessage,
  copyMessages,
  sendPhoto,
  sendLivePhoto,
  sendAudio,
  sendDocument,
  sendVideo,
  sendAnimation,
  sendVoice,
  sendVideoNote,
  sendWidget,
  sendSharedWidget,
  sendPaidMedia,
  sendMediaGroup,
  sendLocation,
  sendVenue,
  sendContact,
  sendPoll,
  sendChecklist,
  sendDice,
  sendMessageDraft,
  sendChatAction,
  setMessageReaction,
  getUserProfilePhotos,
  getUserProfileAudios,
  setUserEmojiStatus,
  getFile,
  banChatMember,
  unbanChatMember,
  restrictChatMember,
  promoteChatMember,
  setChatAdministratorCustomTitle,
  setChatMemberTag,
  banChatSenderChat,
  unbanChatSenderChat,
  setChatPermissions,
  exportChatInviteLink,
  createChatInviteLink,
  editChatInviteLink,
  createChatSubscriptionInviteLink,
  editChatSubscriptionInviteLink,
  revokeChatInviteLink,
  approveChatJoinRequest,
  declineChatJoinRequest,
  answerChatJoinRequestQuery,
  sendChatJoinRequestWebApp,
  setChatPhoto,
  deleteChatPhoto,
  setChatTitle,
  setChatDescription,
  pinChatMessage,
  unpinChatMessage,
  unpinAllChatMessages,
  leaveChat,
  getChat,
  getChatAdministrators,
  getChatMemberCount,
  getChatMember,
  getChatShareThemeBackdrops,
  getUserPersonalChatMessages,
  setChatStickerSet,
  deleteChatStickerSet,
  getForumTopicIconStickers,
  createForumTopic,
  editForumTopic,
  closeForumTopic,
  reopenForumTopic,
  deleteForumTopic,
  unpinAllForumTopicMessages,
  editGeneralForumTopic,
  closeGeneralForumTopic,
  reopenGeneralForumTopic,
  hideGeneralForumTopic,
  unhideGeneralForumTopic,
  unpinAllGeneralForumTopicMessages,
  answerCallbackQuery,
  answerWidgetQuery,
  answerGuestQuery,
  getUserChatBoosts,
  getBusinessConnection,
  getManagedBotToken,
  replaceManagedBotToken,
  getManagedBotAccessSettings,
  setManagedBotAccessSettings,
  setMySettings,
  setMyCommands,
  deleteMyCommands,
  getMyCommands,
  setMyName,
  getMyName,
  setMyDescription,
  getMyDescription,
  setMyShortDescription,
  getMyShortDescription,
  setMyProfilePhoto,
  removeMyProfilePhoto,
  setChatMenuButton,
  getChatMenuButton,
  setMyDefaultAdministratorRights,
  getMyDefaultAdministratorRights,
  getAvailableGifts,
  sendGift,
  giftPremiumSubscription,
  verifyUser,
  verifyChat,
  removeUserVerification,
  removeChatVerification,
  readBusinessMessage,
  deleteBusinessMessages,
  setBusinessAccountName,
  setBusinessAccountUsername,
  setBusinessAccountBio,
  setBusinessAccountProfilePhoto,
  removeBusinessAccountProfilePhoto,
  setBusinessAccountGiftSettings,
  getBusinessAccountStarBalance,
  transferBusinessAccountStars,
  getBusinessAccountGifts,
  getUserGifts,
  getChatGifts,
  getUniqueGift,
  convertGiftToStars,
  upgradeGift,
  transferGift,
  deleteBusinessAccountGift,
  postStory,
  repostStory,
  editStory,
  deleteStory,
  answerWebAppQuery,
  savePreparedInlineMessage,
  savePreparedKeyboardButton,
  editMessageText,
  editMessageCaption,
  editMessageMedia,
  editMessageLiveLocation,
  stopMessageLiveLocation,
  editMessageChecklist,
  editMessageWidgetData,
  editSharedWidgetData,
  editMessageReplyMarkup,
  stopPoll,
  editEphemeralMessageText,
  editEphemeralMessageMedia,
  editEphemeralMessageCaption,
  editEphemeralMessageReplyMarkup,
  approveSuggestedPost,
  declineSuggestedPost,
  deleteMessage,
  deleteMessages,
  deleteEphemeralMessage,
  deleteMessageReaction,
  deleteAllMessageReactions,
  sendSticker,
  getStickerSet,
  getCustomEmojiStickers,
  uploadStickerFile,
  createNewStickerSet,
  addStickerToSet,
  setStickerPositionInSet,
  deleteStickerFromSet,
  replaceStickerInSet,
  setStickerEmojiList,
  setStickerKeywords,
  setStickerMaskPosition,
  setStickerSetTitle,
  setStickerSetThumbnail,
  setCustomEmojiStickerSetThumbnail,
  deleteStickerSet,
  sendRichMessage,
  sendRichMessageDraft,
  answerInlineQuery,
  sendInvoice,
  createInvoiceLink,
  answerShippingQuery,
  answerPreCheckoutQuery,
  getMyStarBalance,
  getStarTransactions,
  refundStarPayment,
  editUserStarSubscription,
  setPassportDataErrors,
  sendGame,
  setGameScore,
  getGameHighScores,
}
