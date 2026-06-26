const jwt = require('jsonwebtoken')
const { SECRET } = require('./config')
const { User, Session } = require('../models')

const tokenExtractor = async (req, res, next) => {
  const authorization = req.get('authorization')
  let token

  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    token = authorization.substring(7)
    try {
      req.decodedToken = jwt.verify(token, SECRET)
    } catch (e) {
      return res.status(401).json({ error: 'token invalid' })
    }
  }  else {
    return res.status(401).json({ error: 'token missing' })
  }

  const session = await Session.findOne({
    where: {
      token,
      userId: req.decodedToken.id
    }
  })

  if (!session) {
    return res.status(401).json({ error: 'session expired' })
  }

  const user = await User.findByPk(req.decodedToken.id)

  if (!user || user.disabled) {
    return res.status(401).json({ error: 'account disabled, please contact admin' })
  }

  req.user = user

  next()
}

const isAdmin = async (req, res, next) => {
  if (!req.user.admin) {
    return res.status(401).json({ error: 'operation not allowed' })
  }
  next()
}

module.exports = { tokenExtractor, isAdmin }
