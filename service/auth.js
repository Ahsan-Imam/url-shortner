require('dotenv').config();
const jwt=require('jsonwebtoken');
const secretKey= process.env.secret_key;

function setUser(user) {
  const Payload={
    _id: user._id,
    email: user.email
  }
  return jwt.sign(Payload,secretKey);
}

function getUser(token) {
  if(!token) return;
  return jwt.verify(token,secretKey);
}

module.exports = {
  setUser,
  getUser,
};