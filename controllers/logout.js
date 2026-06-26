const router = require('express').Router()

const { Session } = require('../models')
const { tokenExtractor } = require('../util/middleware')

router.delete('/', tokenExtractor, async (request, response) => {
  await Session.destroy({
    where: {
      userId: request.decodedToken.id
    }
  })

  response.status(204).end()
})

module.exports = router
