const router = require('express').Router()

const { Blog, ReadingList, User } = require('../models')
const { tokenExtractor } = require('../util/middleware')

const formatReadingList = readingList => ({
  id: readingList.id,
  read: readingList.read,
  user_id: readingList.userId,
  blog_id: readingList.blogId
})

router.post('/', async (req, res) => {
  if (!req.body.blogId || !req.body.userId) {
    return res.status(400).json({ error: 'blogId and userId are required' })
  }

  const blog = await Blog.findByPk(req.body.blogId)
  const user = await User.findByPk(req.body.userId)

  if (!blog || !user) {
    return res.status(404).end()
  }

  try {
    const readingList = await ReadingList.create({
      blogId: req.body.blogId,
      userId: req.body.userId
    })
    res.status(201).json(formatReadingList(readingList))
  } catch (error) {
    return res.status(400).json({ error })
  }
})

router.put('/:id', tokenExtractor, async (req, res) => {
  const readingList = await ReadingList.findByPk(req.params.id)

  if (!readingList) {
    return res.status(404).end()
  }

  if (readingList.userId !== req.user.id) {
    return res.status(401).json({ error: 'operation not allowed' })
  }

  readingList.read = req.body.read
  await readingList.save()

  res.json(formatReadingList(readingList))
})

module.exports = router
