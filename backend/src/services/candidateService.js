const crypto = require('crypto');
const repository = require('../repositories/candidateRepository');

const VALID_STATUSES = ['Accepted', 'Rejected', 'In review'];

function validateCreate(data) {
  const errors = [];
  if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
    errors.push('name is required');
  }
  if (!data.email || typeof data.email !== 'string' || data.email.trim() === '') {
    errors.push('email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('email is invalid');
  }
  return errors;
}

function validateStatus(status) {
  return VALID_STATUSES.includes(status);
}

function create(data) {
  const errors = validateCreate(data);
  if (errors.length > 0) {
    return { errors };
  }

  const now = new Date().toISOString();
  const candidate = {
    id: crypto.randomUUID(),
    name: data.name.trim(),
    email: data.email.trim(),
    phone: (data.phone || '').trim(),
    age: (data.age || '').trim(),
    country: (data.country || '').trim(),
    city: (data.city || '').trim(),
    english_level: data.english_level || 0,
    status: 'In review',
    pdf_reference: '',
    createdAt: now,
    updatedAt: now,
  };

  return repository.create(candidate);
}

function list() {
  return repository.findAll();
}

function getById(id) {
  return repository.findById(id);
}

function updateStatus(id, status) {
  if (!validateStatus(status)) {
    return { errors: ['status must be one of: Accepted, Rejected, In review'] };
  }
  const candidate = repository.updateStatus(id, status);
  if (!candidate) {
    return { notFound: true };
  }
  return candidate;
}

module.exports = { create, list, getById, updateStatus, validateCreate, validateStatus };
