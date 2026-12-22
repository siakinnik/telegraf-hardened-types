import type {
  Animation,
  ApiMethods,
  Audio,
  Chat,
  ChatFullInfo,
  ChatShareTheme,
  Document,
  EphemeralMessageParameters,
  InputMediaLivePhoto,
  InputMediaPhoto,
  InputPollMedia,
  InputPollOption,
  InputRichBlock,
  InputRichBlockDraft,
  InputRichMessage,
  InputRichMessageContent,
  InputSharedWidgetMessageContent,
  InputWidgetMessageContent,
  Link,
  LivePhoto,
  Location,
  Message,
  MessageEntity,
  Opts,
  PhotoSize,
  PollMedia,
  QuoteRichText,
  ReplyParameters,
  RichMessageButton,
  RichMessageButtonText,
  RichText,
  Sticker,
  TextQuote,
  TonWalletCard,
  Update,
  Venue,
  Video,
  WidgetQueryType,
  WidgetQueryWallet,
} from "../index";

type PersonalChat = Extract<ChatFullInfo, { type: "private" }>["personal_chat"];
declare const channel: Chat.ChannelChat;
declare const chat: Chat;
declare const receivedPersonalChat: PersonalChat;
const personalChat: PersonalChat = channel;
const personalChatTitle: string | undefined = receivedPersonalChat?.title;
void personalChat;
// @ts-expect-error The personal chat of a user is always a channel.
const notChannel: PersonalChat = chat;
void personalChatTitle;
void notChannel;

const emoji: RichText.CustomEmoji = {
  type: "custom_emoji",
  custom_emoji_id: "123",
  alternative_text: ":)",
};
const dateTime: RichMessageButtonText = {
  type: "date_time",
  text: ["Starts ", emoji, {
    type: "date_time",
    text: "tomorrow",
    unix_time: 1,
    date_time_format: "d",
  }],
  unix_time: 1,
  date_time_format: "d",
};
const button: RichMessageButton = {
  text: ["Event ", dateTime],
  callback_data: "event",
};
void button;

const bold: RichText.Bold = { type: "bold", text: "Not button text" };
// @ts-expect-error Only plain text, custom emoji and date-time are allowed.
const invalidText: RichMessageButtonText = bold;
// @ts-expect-error Arrays must preserve the same restrictions.
const invalidArray: RichMessageButtonText = ["prefix", bold];
// @ts-expect-error Nesting must not bypass the button text restrictions.
const invalidDateTime: RichMessageButtonText = {
  type: "date_time",
  text: ["prefix", {
    type: "date_time",
    text: bold,
    unix_time: 1,
    date_time_format: "d",
  }],
  unix_time: 1,
  date_time_format: "d",
};
void invalidText;
void invalidArray;
void invalidDateTime;

declare const animation: Animation;
declare const audio: Audio;
declare const document: Document;
declare const link: Link;
declare const live_photo: LivePhoto;
declare const location: Location;
declare const photo: PhotoSize[];
declare const sticker: Sticker;
declare const venue: Venue;
declare const video: Video;
const pollMedia: PollMedia[] = [
  {},
  { animation },
  { audio },
  { document },
  { link },
  { live_photo },
  { location },
  { photo },
  { sticker },
  { venue },
  { video },
];
// @ts-expect-error At most one field may be present, including in object literals.
const multipleMedia: PollMedia = { photo, video };
const mixed = { photo, video };
// @ts-expect-error Structural assignment must not bypass mutual exclusion.
const multipleMediaVariable: PollMedia = mixed;
declare const media: PollMedia;
if (media.photo !== undefined) {
  // Checking one field narrows the whole object to that variant.
  const photoMedia: PollMedia.PhotoMedia = media;
  void photoMedia;
}
void pollMedia;
void multipleMedia;
void multipleMediaVariable;

declare const api: ApiMethods<never>;
declare const completed: InputRichMessage<never>;
declare const completedBlock: InputRichBlock<never>;
const reusableBlock: InputRichBlockDraft<never> = completedBlock;
api.sendRichMessageDraft({ chat_id: 1, draft_id: 1, rich_message: completed });
api.sendRichMessageDraft({
  chat_id: 1,
  draft_id: 1,
  rich_message: {
    blocks: [reusableBlock, { type: "thinking", text: "Working" }],
  },
});
const thinking = { type: "thinking", text: "Working" } as const;
const draft = { blocks: [thinking] } as const;
const nestedDraft = {
  blocks: [{
    type: "details",
    summary: "Details",
    blocks: [{
      type: "list",
      items: [{ blocks: [thinking] }],
    }],
  }],
} as const;
api.sendRichMessageDraft({ chat_id: 1, draft_id: 1, rich_message: draft });
api.sendRichMessageDraft({
  chat_id: 1,
  draft_id: 1,
  rich_message: nestedDraft,
});
// @ts-expect-error Thinking is only allowed in drafts.
const normal: InputRichMessage<never> = draft;
// @ts-expect-error Nesting must preserve the draft-only restriction.
const nestedNormal: InputRichMessage<never> = nestedDraft;
// @ts-expect-error Ordinary sends cannot contain a thinking placeholder.
api.sendRichMessage({ chat_id: 1, rich_message: draft });
// @ts-expect-error Inline and guest rich content cannot contain draft blocks.
const inline: InputRichMessageContent = { rich_message: nestedDraft };
// @ts-expect-error Edits cannot introduce a draft-only block.
api.editMessageText({ chat_id: 1, message_id: 1, rich_message: draft });
api.editEphemeralMessageText({
  chat_id: 1,
  receiver_user_id: 2,
  ephemeral_message_id: 1,
  // @ts-expect-error Ephemeral edits cannot introduce a draft-only block.
  rich_message: nestedDraft,
});
void normal;
void nestedNormal;
void inline;

// Positive controls: the same shapes without the thinking block are accepted,
// so the @ts-expect-error cases above fail only because of the draft-only block.
const paragraph = { type: "paragraph", text: "Done" } as const;
const finished = { blocks: [paragraph] } as const;
const nestedFinished = {
  blocks: [{
    type: "details",
    summary: "Details",
    blocks: [{
      type: "list",
      items: [{ blocks: [paragraph] }],
    }],
  }],
} as const;
const normalControl: InputRichMessage<never> = finished;
const nestedNormalControl: InputRichMessage<never> = nestedFinished;
api.sendRichMessage({ chat_id: 1, rich_message: finished });
api.sendRichMessage({ chat_id: 1, rich_message: completed });
const inlineControl: InputRichMessageContent = { rich_message: nestedFinished };
api.editMessageText({ chat_id: 1, message_id: 1, rich_message: finished });
api.editEphemeralMessageText({
  chat_id: 1,
  receiver_user_id: 2,
  ephemeral_message_id: 1,
  rich_message: nestedFinished,
});
void normalControl;
void nestedNormalControl;
void inlineControl;

// Upload paths: with a real InputFile type, F | string fields accept both an
// uploaded file and a string (file_id, URL or attach://<name>).
interface Upload {
  readonly upload: true;
}
declare const upload: Upload;
declare const uploadApi: ApiMethods<Upload>;
uploadApi.sendDocument({
  chat_id: 1,
  document: upload,
  thumbnail: upload,
});
uploadApi.sendDocument({
  chat_id: 1,
  document: "file_id",
  thumbnail: "attach://thumb",
});
uploadApi.sendLivePhoto({ chat_id: 1, live_photo: upload, photo: upload });
const uploadedPhoto: InputMediaPhoto<Upload> = { type: "photo", media: upload };
const uploadedLivePhoto: InputMediaLivePhoto<Upload> = {
  type: "live_photo",
  media: upload,
  photo: "file_id",
};
const pollMediaUpload: InputPollMedia<Upload> = uploadedPhoto;
const pollOptionUpload: InputPollOption<Upload> = {
  text: "Option",
  media: uploadedLivePhoto,
};
uploadApi.sendPoll({
  chat_id: 1,
  question: "Question?",
  media: pollMediaUpload,
  options: [pollOptionUpload, { text: "Other" }],
});
const richUpload: InputRichMessage<Upload> = {
  blocks: [{ type: "photo", photo: uploadedPhoto }],
  media: [{ id: "photo", media: uploadedPhoto }],
};
uploadApi.sendRichMessage({ chat_id: 1, rich_message: richUpload });
// @ts-expect-error Without an InputFile type (F = never) only strings are accepted.
api.sendDocument({ chat_id: 1, document: upload });
// @ts-expect-error Inline rich content can only reference already uploaded files.
const inlineUpload: InputRichMessageContent = { rich_message: richUpload };
void inlineUpload;

// Bot API 10.4: an ephemeral message needs a receiver or a callback query, and
// chat_id may be omitted only for ephemeral replies to callback queries.
const toUser: EphemeralMessageParameters = { receiver_user_id: 7 };
const callbackReply = { callback_query_id: "1" };
const callbackReplyParameters: EphemeralMessageParameters = callbackReply;
const toUserAfterCallback: EphemeralMessageParameters = {
  receiver_user_id: 7,
  callback_query_id: "1",
  replace_callback_query_message: true,
};
// @ts-expect-error A receiver or a callback query is required.
const noReceiver: EphemeralMessageParameters = {};
// @ts-expect-error The replace flag alone doesn't identify the receiver.
const onlyReplace: EphemeralMessageParameters = {
  replace_callback_query_message: true,
};
declare const anyEphemeral: EphemeralMessageParameters;
const receiverId: number | undefined = anyEphemeral.receiver_user_id;
void [callbackReplyParameters, noReceiver, onlyReplace, receiverId];

// Every ephemeral-capable method accepts the same targets.
type EphemeralMethod = {
  [M in keyof ApiMethods<never>]: "ephemeral_message_parameters" extends
    keyof Opts<never>[M] ? M : never;
}[keyof ApiMethods<never>];
const ephemeralContent = {
  sendMessage: { text: "hi" },
  sendRichMessage: { rich_message: { markdown: "hi" } },
  sendPhoto: { photo: "id" },
  sendLivePhoto: { photo: "id", live_photo: "id" },
  sendAudio: { audio: "id" },
  sendDocument: { document: "id" },
  sendVideo: { video: "id" },
  sendAnimation: { animation: "id" },
  sendVoice: { voice: "id" },
  sendVideoNote: { video_note: "id" },
  sendLocation: { latitude: 1, longitude: 2 },
  sendVenue: { latitude: 1, longitude: 2, title: "t", address: "a" },
  sendContact: { phone_number: "+1", first_name: "n" },
  sendSticker: { sticker: "id" },
} satisfies Record<EphemeralMethod, object>;
void ephemeralContent;

api.sendMessage({ chat_id: 1, ...ephemeralContent.sendMessage });
api.sendMessage({
  chat_id: 1,
  ...ephemeralContent.sendMessage,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendMessage({
  ...ephemeralContent.sendMessage,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendMessage needs a target.
api.sendMessage({ ...ephemeralContent.sendMessage });
// @ts-expect-error sendMessage to a specified user needs a chat.
api.sendMessage({
  ...ephemeralContent.sendMessage,
  ephemeral_message_parameters: toUser,
});

api.sendRichMessage({ chat_id: 1, ...ephemeralContent.sendRichMessage });
api.sendRichMessage({
  chat_id: 1,
  ...ephemeralContent.sendRichMessage,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendRichMessage({
  ...ephemeralContent.sendRichMessage,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendRichMessage needs a target.
api.sendRichMessage({ ...ephemeralContent.sendRichMessage });
// @ts-expect-error sendRichMessage to a specified user needs a chat.
api.sendRichMessage({
  ...ephemeralContent.sendRichMessage,
  ephemeral_message_parameters: toUser,
});

api.sendPhoto({ chat_id: 1, ...ephemeralContent.sendPhoto });
api.sendPhoto({
  chat_id: 1,
  ...ephemeralContent.sendPhoto,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendPhoto({
  ...ephemeralContent.sendPhoto,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendPhoto needs a target.
api.sendPhoto({ ...ephemeralContent.sendPhoto });
// @ts-expect-error sendPhoto to a specified user needs a chat.
api.sendPhoto({
  ...ephemeralContent.sendPhoto,
  ephemeral_message_parameters: toUser,
});

api.sendLivePhoto({ chat_id: 1, ...ephemeralContent.sendLivePhoto });
api.sendLivePhoto({
  chat_id: 1,
  ...ephemeralContent.sendLivePhoto,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendLivePhoto({
  ...ephemeralContent.sendLivePhoto,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendLivePhoto needs a target.
api.sendLivePhoto({ ...ephemeralContent.sendLivePhoto });
// @ts-expect-error sendLivePhoto to a specified user needs a chat.
api.sendLivePhoto({
  ...ephemeralContent.sendLivePhoto,
  ephemeral_message_parameters: toUser,
});

api.sendAudio({ chat_id: 1, ...ephemeralContent.sendAudio });
api.sendAudio({
  chat_id: 1,
  ...ephemeralContent.sendAudio,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendAudio({
  ...ephemeralContent.sendAudio,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendAudio needs a target.
api.sendAudio({ ...ephemeralContent.sendAudio });
// @ts-expect-error sendAudio to a specified user needs a chat.
api.sendAudio({
  ...ephemeralContent.sendAudio,
  ephemeral_message_parameters: toUser,
});

api.sendDocument({ chat_id: 1, ...ephemeralContent.sendDocument });
api.sendDocument({
  chat_id: 1,
  ...ephemeralContent.sendDocument,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendDocument({
  ...ephemeralContent.sendDocument,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendDocument needs a target.
api.sendDocument({ ...ephemeralContent.sendDocument });
// @ts-expect-error sendDocument to a specified user needs a chat.
api.sendDocument({
  ...ephemeralContent.sendDocument,
  ephemeral_message_parameters: toUser,
});

api.sendVideo({ chat_id: 1, ...ephemeralContent.sendVideo });
api.sendVideo({
  chat_id: 1,
  ...ephemeralContent.sendVideo,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendVideo({
  ...ephemeralContent.sendVideo,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendVideo needs a target.
api.sendVideo({ ...ephemeralContent.sendVideo });
// @ts-expect-error sendVideo to a specified user needs a chat.
api.sendVideo({
  ...ephemeralContent.sendVideo,
  ephemeral_message_parameters: toUser,
});

api.sendAnimation({ chat_id: 1, ...ephemeralContent.sendAnimation });
api.sendAnimation({
  chat_id: 1,
  ...ephemeralContent.sendAnimation,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendAnimation({
  ...ephemeralContent.sendAnimation,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendAnimation needs a target.
api.sendAnimation({ ...ephemeralContent.sendAnimation });
// @ts-expect-error sendAnimation to a specified user needs a chat.
api.sendAnimation({
  ...ephemeralContent.sendAnimation,
  ephemeral_message_parameters: toUser,
});

api.sendVoice({ chat_id: 1, ...ephemeralContent.sendVoice });
api.sendVoice({
  chat_id: 1,
  ...ephemeralContent.sendVoice,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendVoice({
  ...ephemeralContent.sendVoice,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendVoice needs a target.
api.sendVoice({ ...ephemeralContent.sendVoice });
// @ts-expect-error sendVoice to a specified user needs a chat.
api.sendVoice({
  ...ephemeralContent.sendVoice,
  ephemeral_message_parameters: toUser,
});

api.sendVideoNote({ chat_id: 1, ...ephemeralContent.sendVideoNote });
api.sendVideoNote({
  chat_id: 1,
  ...ephemeralContent.sendVideoNote,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendVideoNote({
  ...ephemeralContent.sendVideoNote,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendVideoNote needs a target.
api.sendVideoNote({ ...ephemeralContent.sendVideoNote });
// @ts-expect-error sendVideoNote to a specified user needs a chat.
api.sendVideoNote({
  ...ephemeralContent.sendVideoNote,
  ephemeral_message_parameters: toUser,
});

api.sendLocation({ chat_id: 1, ...ephemeralContent.sendLocation });
api.sendLocation({
  chat_id: 1,
  ...ephemeralContent.sendLocation,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendLocation({
  ...ephemeralContent.sendLocation,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendLocation needs a target.
api.sendLocation({ ...ephemeralContent.sendLocation });
// @ts-expect-error sendLocation to a specified user needs a chat.
api.sendLocation({
  ...ephemeralContent.sendLocation,
  ephemeral_message_parameters: toUser,
});

api.sendVenue({ chat_id: 1, ...ephemeralContent.sendVenue });
api.sendVenue({
  chat_id: 1,
  ...ephemeralContent.sendVenue,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendVenue({
  ...ephemeralContent.sendVenue,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendVenue needs a target.
api.sendVenue({ ...ephemeralContent.sendVenue });
// @ts-expect-error sendVenue to a specified user needs a chat.
api.sendVenue({
  ...ephemeralContent.sendVenue,
  ephemeral_message_parameters: toUser,
});

api.sendContact({ chat_id: 1, ...ephemeralContent.sendContact });
api.sendContact({
  chat_id: 1,
  ...ephemeralContent.sendContact,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendContact({
  ...ephemeralContent.sendContact,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendContact needs a target.
api.sendContact({ ...ephemeralContent.sendContact });
// @ts-expect-error sendContact to a specified user needs a chat.
api.sendContact({
  ...ephemeralContent.sendContact,
  ephemeral_message_parameters: toUser,
});

api.sendSticker({ chat_id: 1, ...ephemeralContent.sendSticker });
api.sendSticker({
  chat_id: 1,
  ...ephemeralContent.sendSticker,
  ephemeral_message_parameters: toUserAfterCallback,
});
api.sendSticker({
  ...ephemeralContent.sendSticker,
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error sendSticker needs a target.
api.sendSticker({ ...ephemeralContent.sendSticker });
// @ts-expect-error sendSticker to a specified user needs a chat.
api.sendSticker({
  ...ephemeralContent.sendSticker,
  ephemeral_message_parameters: toUser,
});

// chat_id is ignored for ephemeral replies to callback queries, so it may be passed.
api.sendMessage({
  chat_id: 1,
  text: "hi",
  ephemeral_message_parameters: callbackReply,
});
declare const maybeChatId: number | undefined;
api.sendMessage({
  chat_id: maybeChatId,
  text: "hi",
  ephemeral_message_parameters: callbackReply,
});
// @ts-expect-error An undefined chat is not a target for ordinary messages.
api.sendMessage({ chat_id: maybeChatId, text: "hi" });
// @ts-expect-error Methods without ephemeral support always need a chat.
api.sendDice({ emoji: "🎲" });

// Bot API 10.4: widgets.
api.sendWidget({ chat_id: 1, html: "<b>Hi</b>", allow_queries: true });
api.sendSharedWidget({ chat_id: 1, widget_id: "w" });
// @ts-expect-error sendWidget requires the widget HTML.
api.sendWidget({ chat_id: 1 });
api.answerWidgetQuery({ widget_query_id: "q", data: "ok" });
api.editMessageWidgetData({ inline_message_id: "i", public_data: "" });
api.editMessageWidgetData({ chat_id: 1, message_id: 2, chat_data: "x" });
// @ts-expect-error The widget message must be identified.
api.editMessageWidgetData({ public_data: "{}" });
// @ts-expect-error A chat without a message is not a target.
api.editMessageWidgetData({ chat_id: 1, public_data: "{}" });
// @ts-expect-error A message without a chat is not a target.
api.editMessageWidgetData({ message_id: 2, public_data: "{}" });
// @ts-expect-error The two ways to identify a message are exclusive.
api.editMessageWidgetData({
  chat_id: 1,
  message_id: 2,
  inline_message_id: "i",
});
api.editSharedWidgetData({ widget_id: "w", public_data: "{}", cache_time: 5 });
declare const widgetMessage: Message;
if ("widget" in widgetMessage) {
  const html: string = widgetMessage.widget.html;
  void html;
}
const widgetContent: InputWidgetMessageContent = { html: "<p></p>" };
const sharedWidgetContent: InputSharedWidgetMessageContent = {
  widget_id: "w",
};
void widgetContent;
void sharedWidgetContent;
declare const update: Update;
if ("widget_query" in update) {
  const queryType: WidgetQueryType = update.widget_query.type;
  if (queryType.type === "sign_data") {
    const address: string = queryType.wallet.address;
    void address;
    if (queryType.wallet.public_key !== undefined) {
      const stateInit: string = queryType.wallet.state_init;
      void stateInit;
    }
  }
}
if ("shared_widget_query" in update) {
  const widgetId: string = update.shared_widget_query.widget_id;
  void widgetId;
}

const wallet = { address: "EQ", amount: "1" };
const wallets: WidgetQueryWallet[] = [
  wallet,
  { ...wallet, public_key: "ab", state_init: "te6" },
];
// @ts-expect-error state_init is omitted only together with public_key.
const keyOnly: WidgetQueryWallet = { ...wallet, public_key: "ab" };
// @ts-expect-error public_key is omitted only together with state_init.
const stateOnly: WidgetQueryWallet = { ...wallet, state_init: "te6" };
void [wallets, keyOnly, stateOnly];

// Bot API 10.4: quotes from rich messages keep only some rich text variants.
const quoteTexts: QuoteRichText[] = [
  "plain",
  ["array ", { type: "bold", text: ["bold ", emoji] }],
  { type: "subscript", text: { type: "superscript", text: "nested" } },
  { type: "date_time", text: "today", unix_time: 1, date_time_format: "d" },
  { type: "mathematical_expression", expression: "x^2" },
];
const linkText: RichText.Url = { type: "url", text: "t", url: "https://t.me" };
// @ts-expect-error Links are not kept in quotes.
const quotedLink: QuoteRichText = linkText;
// @ts-expect-error Nesting must not bypass the restriction.
const nestedQuotedLink: QuoteRichText = { type: "bold", text: [linkText] };
declare const receivedQuote: TextQuote;
// A received quote can be sent back, and input quotes accept any rich text.
const quotingReply: ReplyParameters = {
  message_id: 1,
  quote_rich_texts: receivedQuote.rich_texts,
};
const convertedReply: ReplyParameters = {
  message_id: 1,
  quote_rich_texts: [linkText, { type: "bold", text: [linkText] }],
};
void [quoteTexts, quotedLink, nestedQuotedLink, quotingReply, convertedReply];

// Bot API 10.4: TON wallet cards, share themes and new entities.
type PrivateChatFullInfo = Extract<ChatFullInfo, { type: "private" }>;
declare const privateInfo: PrivateChatFullInfo;
const walletCard: TonWalletCard | undefined = privateInfo.ton_wallet_card;
const shareTheme: ChatShareTheme | undefined = privateInfo.share_theme;
if (shareTheme?.type === "emoji") {
  const firstEmoji = shareTheme.emojis[0];
  if (firstEmoji?.type === "custom_emoji") void firstEmoji.custom_emoji_id;
}
void walletCard;
const tonEntity: MessageEntity = { type: "ton_address", offset: 0, length: 4 };
const cardEntity: MessageEntity = {
  type: "bank_card_number",
  offset: 0,
  length: 16,
};
const tonRichText: RichText = {
  type: "ton_address",
  text: "EQ..",
  address: "EQ",
};
void tonEntity;
void cardEntity;
void tonRichText;
api.sendMessage({
  chat_id: 1,
  text: "Reply",
  reply_parameters: { message_id: 1, quote_rich_texts: ["quoted"] },
});
api.verifyUser({
  user_id: 1,
  custom_description: "Verified",
  custom_description_parse_mode: "HTML",
});
api.getUniqueGift({ name: "PlushPepe-1" });
api.deleteBusinessAccountGift({
  business_connection_id: "b",
  owned_gift_id: "g",
});
