const { getDB } = require("../config/database");

const getUsersCollection = () => {
  return getDB().collection("users");
};

const createUser = async (user) => {
  return await getUsersCollection().insertOne(user);
};

const findUserByEmail = async (email) => {
  return await getUsersCollection().findOne({ email });
};

const findUserById = async (id) => {
  const { ObjectId } = require("mongodb");

  return await getUsersCollection().findOne({
    _id: new ObjectId(id),
  });
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
};
