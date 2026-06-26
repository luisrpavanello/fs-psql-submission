const router = require('express').Router()

const { Note, User, Team, Membership, Session, UserNotes, Blog, ReadingList } = require('../models')

router.post('/', async (request, response) => {
  await UserNotes.destroy({ where: {} })
  await ReadingList.destroy({ where: {} })
  await Membership.destroy({ where: {} })
  await Session.destroy({ where: {} })
  await Blog.destroy({ where: {} })
  await Note.destroy({ where: {} })
  await Team.destroy({ where: {} })
  await User.destroy({ where: {} })

  response.status(204).end()
})

module.exports = router
