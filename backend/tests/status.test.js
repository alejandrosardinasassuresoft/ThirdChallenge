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

describe('PATCH /api/candidates/:id/status', () => {
  let candidateId;

  beforeEach(async () => {
    const res = await request(app)
      .post('/api/candidates')
      .send({ name: 'Test', email: 'test@example.com' });
    candidateId = res.body.id;
  });

  it('returns 200 with "Accepted"', async () => {
    const res = await request(app)
      .patch(`/api/candidates/${candidateId}/status`)
      .send({ status: 'Accepted' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('Accepted');
  });

  it('returns 200 with "Rejected"', async () => {
    const res = await request(app)
      .patch(`/api/candidates/${candidateId}/status`)
      .send({ status: 'Rejected' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('Rejected');
  });

  it('returns 200 with "In review"', async () => {
    const res = await request(app)
      .patch(`/api/candidates/${candidateId}/status`)
      .send({ status: 'In review' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('In review');
  });

  it('returns 404 for non-existent id', async () => {
    const res = await request(app)
      .patch('/api/candidates/non-existent-id/status')
      .send({ status: 'Accepted' });

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Candidate not found');
  });

  it('returns 400 for invalid status', async () => {
    const res = await request(app)
      .patch(`/api/candidates/${candidateId}/status`)
      .send({ status: 'InvalidStatus' });

    expect(res.status).toBe(400);
    expect(res.body.errors).toContain('status must be one of: Accepted, Rejected, In review');
  });
});
