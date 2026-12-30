const argon2 = require("argon2");
const personQueries = require("../db/queries/Person");
const validation = require("../middlewares/validation/forms/validationMiddlewares");

function getAllMessages(req, res) {
  res.render("pages/index");
}
function addMessageGet(req, res) {}
function addMessagePost(req, res) {}
function signUpGet(req, res) {
  res.render("pages/signUp");
}

const signUpPost = [
  validation.signUp,
  async (req, res, next) => {
    const hashedPassword = await argon2.hash(req.body.password);
    const id = await personQueries.addPerson({
      ...req.body,
      password: hashedPassword,
    });

    req.session.personId = id;
    req.session.save((err) => (err ? next(err) : res.redirect("/")));
  },
];

function logInGet(req, res) {
  res.render("pages/login");
}
async function logInPost(req, res, next) {
  const { username, password } = req.body;
  const person = await personQueries.getPersonByUsername(username);
  const isMatchingPassword = await argon2.verify(
    person?.password ?? process.env.FALLBACK_HASH,
    password,
  );

  if (person && isMatchingPassword) {
    req.session.personId = person.id;
    req.session.save((err) => (err ? next(err) : res.redirect("/")));
  } else {
    res.render("pages/login", {
      formData: req.body,
      error: "Incorrect username or password",
    });
  }
}

function joinClubGet(req, res) {
  res.render("pages/joinClub.ejs");
}
const joinClubPost = [
  validation.joinClub,
  async (req, res) => {
    await personQueries.updatePersonMemberStatus(req.session.personId, "TRUE");
    res.redirect("/");
  },
];
function becomeAdminGet(req, res) {}
function becomeAdminPost(req, res) {}

module.exports = {
  getAllMessages,
  addMessageGet,
  addMessagePost,
  signUpGet,
  signUpPost,
  logInGet,
  logInPost,
  joinClubGet,
  joinClubPost,
  becomeAdminGet,
  becomeAdminPost,
};
