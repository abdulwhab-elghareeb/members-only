function getAllMessages(req, res) {}
function addMessageGet(req, res) {}
function addMessagePost(req, res) {}
function signUpGet(req, res) {
  res.render("./pages/signUp");
}
function signUpPost(req, res) {}
function logInGet(req, res) {}
function logInPost(req, res) {}
function joinClubGet(req, res) {}
function joinClubPost(req, res) {}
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
