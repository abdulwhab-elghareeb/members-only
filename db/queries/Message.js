const Query = require("./Query");

class Message {
  async getAllMessages() {
    const sql = new Query()
      .select(
        [
          "message.id",
          "CONCAT(first_name, ' ', last_name) AS author_fullname",
          "username AS author_username",
          "content",
          "title",
          "TO_CHAR(creation_time, 'YYYY/MM/DD | HH24:MI UTC') AS creation_date",
        ],
        "message",
      )
      .join("person", "person.id = author");
    return await sql.run();
  }

  async addMessage({ title, content, author }) {
    const sql = new Query().insert(["title", "content", "author"], "message");
    await sql.run(title, content, author);
  }

  async deleteMessageById(id) {
    const sql = new Query().delete("message").where("id = ($1)");
    await sql.run(id);
  }
}

module.exports = new Message();
