const personQueries = require("../../../db/queries/Person");

module.exports = async function checkAuthenticated(req, res, next) {
  req.person = await personQueries.getPersonById(req.session.personId);
  next();
};
