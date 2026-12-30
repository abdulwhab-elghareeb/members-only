const personQueries = require("../../../db/queries/Person");

module.exports = async function checkAuthenticated(req, res, next) {
  if (!req.session.userId) return res.redirect("/login");
  req.user = await personQueries.getPersonById(req.session.userId);
  next();
};
