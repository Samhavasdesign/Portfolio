/** Shared by the chat window and the server, so a normal chat never trips the server's checks. */
export const CHAT_LIMITS = {
  messages: 11, // how much of the conversation is sent with each question
  question: 500, // characters
  answer: 1300, // characters, a little over the longest answer the chat window shows
};
