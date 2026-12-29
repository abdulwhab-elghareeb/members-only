class Person {
  getPersonById(id) {}

  updatePerson(id, cols) {}

  addPerson({
    firstName,
    lastName,
    username,
    password,
    isMember = false,
    isAdmin = false,
  }) {}
}

module.exports = new Person();
