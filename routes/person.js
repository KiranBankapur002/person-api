const express = require('express');
const router = express.Router();
const Person = require('../models/person');

// List all people
router.get('/', async (req, res) => {
  const people = await Person.find().sort({ createdAt: -1 });
  res.render('index', { people });
});

// Show create form
router.get('/new', (req, res) => {
  res.render('form', { person: {}, action: '/person', method: 'POST', title: 'Create Person' });
});

// Create person
router.post('/', async (req, res) => {
  const { name, age, gender, mobile } = req.body;
  await Person.create({ name, age, gender, mobile });
  res.redirect('/person');
});

// Show edit form
router.get('/:id/edit', async (req, res) => {
  const person = await Person.findById(req.params.id);
  if (!person) return res.redirect('/person');
  res.render('form', { person, action: `/person/${person._id}?_method=PUT`, method: 'POST', title: 'Edit Person' });
});

// Update person
router.put('/:id', async (req, res) => {
  await Person.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
  res.redirect('/person');
});

// Show delete confirmation
router.get('/:id/delete', async (req, res) => {
  const person = await Person.findById(req.params.id);
  if (!person) return res.redirect('/person');
  res.render('delete', { person });
});

// Delete person
router.delete('/:id', async (req, res) => {
  await Person.findByIdAndDelete(req.params.id);
  res.redirect('/person');
});

module.exports = router;
