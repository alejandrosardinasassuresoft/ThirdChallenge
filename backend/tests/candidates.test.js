const request = require('supertest');
const app = require('../src/app');
const { getDb, closeDb } = require('../src/db');

beforeEach(() => {
  closeDb();
  getDb(true);
});

afterAll(() => {
  closeDb();
});

describe('POST /api/candidates', () => {
  it('returns 201 with valid data', async () => {
    const res = await request(app)
      .post('/api/candidates')
      .send({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        age: '30',
        country: 'USA',
        city: 'New York',
        english_level: 3,
      });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('John Doe');
    expect(res.body.email).toBe('john@example.com');
    expect(res.body.status).toBe('In review');
    expect(res.body).toHaveProperty('createdAt');
    expect(res.body).toHaveProperty('updatedAt');
  });

  it('returns 400 when name is missing', async () => {
    const res = await request(app)
      .post('/api/candidates')
      .send({
        email: 'john@example.com',
      });

    expect(res.status).toBe(400);
    expect(res.body.errors).toContain('name is required');
  });

  it('returns 400 with invalid email', async () => {
    const res = await request(app)
      .post('/api/candidates')
      .send({
        name: 'John Doe',
        email: 'invalid-email',
      });

    expect(res.status).toBe(400);
    expect(res.body.errors).toContain('email is invalid');
  });
});

describe('GET /api/candidates', () => {
  it('returns 200 with array', async () => {
    const res = await request(app).get('/api/candidates');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('returns empty array when no candidates', async () => {
    const res = await request(app).get('/api/candidates');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});

describe('GET /api/candidates/:id', () => {
  it('returns 200 with candidate by ID', async () => {
    const createRes = await request(app)
      .post('/api/candidates')
      .send({ name: 'Jane', email: 'jane@example.com' });

    const res = await request(app).get(`/api/candidates/${createRes.body.id}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(createRes.body.id);
  });

  it('returns 404 for non-existent id', async () => {
    const res = await request(app).get('/api/candidates/non-existent-id');

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Candidate not found');
  });
});
