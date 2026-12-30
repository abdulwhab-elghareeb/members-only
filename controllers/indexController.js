const argon2 = require("argon2");
const { body } = require("express-validator");
const personQueries = require("../db/queries/Person");
const validateFields = require("../middlewares/validateFields");

const alphaErrorMessage = "Must only contain letters.";
const emptyErrorMessage = "Must not be empty.";
const lengthErrorMessage = (min = 2, max = 40) => {
  return `Must be between ${min} and ${max} characters.`;
};

const validateSignUpFields = [
  body("firstName")
    .trim()
    .notEmpty()
    .withMessage(emptyErrorMessage)
    .isAlpha()
    .withMessage(alphaErrorMessage)
    .isLength({ min: 2, max: 40 })
    .withMessage(lengthErrorMessage()),
  body("lastName")
    .trim()
    .notEmpty()
    .withMessage(emptyErrorMessage)
    .isAlpha()
    .withMessage(alphaErrorMessage)
    .isLength({ min: 2, max: 40 })
    .withMessage(lengthErrorMessage()),
  body("username")
    .trim()
    .notEmpty()
    .withMessage(emptyErrorMessage)
    .custom(async (email) => {
      if (await personQueries.doesUsernameExist(email)) {
        throw new Error("Email already in use");
      }
    })
    .withMessage("Email already in use")
    .isEmail()
    .withMessage("Must be a valid email")
    .isLength({ min: 1, max: 60 })
    .withMessage(lengthErrorMessage(1, 60)),
  body("password")
    .trim()
    .notEmpty()
    .withMessage(emptyErrorMessage)
    .custom((value) => !/\s/.test(value))
    .withMessage("Must not contain spaces")
    .isLength({ min: 8 })
    .withMessage("Must be at least 8 characters long"),
  body("passwordConfirmation")
    .trim()
    .custom((value, { req }) => value === req.body.password)
    .withMessage("Passwords must match"),
];

const validateJoinClubFields = body("secretCode")
  .custom((val) => val === process.env.MEMBERS_SECRET_CODE)
  .withMessage("Incorrect code.");

function getAllMessages(req, res) {
  res.render("pages/index");
}
function addMessageGet(req, res) {}
function addMessagePost(req, res) {}
function signUpGet(req, res) {
  res.render("pages/signUp");
}

const signUpPost = [
  validateFields(validateSignUpFields, "pages/signUp"),
  async (req, res, next) => {
    const hashedPassword = await argon2.hash(req.body.password);
    const id = await personQueries.addPerson({
      ...req.body,
      password: hashedPassword,
    });

    req.session.userId = id;
    req.session.save((err) => (err ? next(err) : res.redirect("/")));
  },
];

function logInGet(req, res) {}
function logInPost(req, res) {}
function joinClubGet(req, res) {
  res.render("pages/joinClub.ejs");
}
const joinClubPost = [
  validateFields(validateJoinClubFields, "pages/joinClub"),
  async (req, res) => {
    await personQueries.updatePersonMemberStatus(req.session.userId, "TRUE");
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
