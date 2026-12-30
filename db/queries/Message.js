const Query = require("./Query");

class Message {
  getAllMessages() {}

  getMessageById(id) {}

  async addMessage({ title, content, author }) {
    const sql = new Query().insert(["title", "content", "author"], "message");
    await sql.run(title, content, author);
  }

  deleteMessage(id) {}
}

module.exports = new Message();
