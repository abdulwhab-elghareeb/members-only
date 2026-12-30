const Query = require("./Query");

class Person {
  getPersonById(id) {}

  async updatePersonMemberStatus(id) {
    const sql = new Query().update("is_member", "person").where("id = ($2)");
    console.log(sql.currentQuery);
    await sql.run("TRUE", id);
  }

  async addPerson({ firstName, lastName, username, password }) {
    const sql = new Query()
      .insert(["first_name", "last_name", "username", "password"], "person")
      .return("id");

    return (await sql.run(firstName, lastName, username, password))[0].id;
  }

  async doesUsernameExist(username) {
    const sql = new Query().exist("username", "($1)", "person");
    return (await sql.run(username))[0].exists;
  }
}

module.exports = new Person();
