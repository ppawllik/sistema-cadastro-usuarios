const express = require('express')
const router = express.Router()
const db = require('../database/db')

// CREATE
router.post('/', (req, res) => {
  const { name, email, phone } = req.body
  const createdAt = new Date().toISOString()

  const query = `
    INSERT INTO users (name, email, phone, created_at)
    VALUES (?, ?, ?, ?)
  `

  db.run(query, [name, email, phone, createdAt], function (err) {
    if (err) {
      return res.status(500).json(err)
    }
    res.status(201).json({ id: this.lastID })
  })
})

// READ
router.get('/', (req, res) => {
  db.all('SELECT * FROM users', (err, rows) => {
    if (err) {
      return res.status(500).json(err)
    }
    res.json(rows)
  })
})

// UPDATE
router.put('/:id', (req, res) => {
  const { name, email, phone } = req.body
  const { id } = req.params

  const query = `
    UPDATE users
    SET name = ?, email = ?, phone = ?
    WHERE id = ?
  `

  db.run(query, [name, email, phone, id], err => {
    if (err) {
      return res.status(500).json(err)
    }
    res.sendStatus(204)
  })
})

// DELETE
router.delete('/:id', (req, res) => {
  const { id } = req.params

  db.run('DELETE FROM users WHERE id = ?', id, err => {
    if (err) {
      return res.status(500).json(err)
    }
    res.sendStatus(204)
  })
})

module.exports = router
