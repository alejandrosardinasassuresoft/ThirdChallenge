const path = require('path');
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

describe('POST /api/candidates/:id/cv', () => {
  let candidateId;

  beforeEach(async () => {
    const res = await request(app)
      .post('/api/candidates')
      .send({ name: 'Test', email: 'test@example.com' });
    candidateId = res.body.id;
  });

  it('returns 200 with valid PDF', async () => {
    const res = await request(app)
      .post(`/api/candidates/${candidateId}/cv`)
      .attach('cv', Buffer.from('%PDF-1.4 test'), 'test.pdf');

    expect(res.status).toBe(200);
    expect(res.body.pdf_reference).toBeTruthy();
  });

  it('returns 400 for oversized file', async () => {
    const largeBuffer = Buffer.alloc(6 * 1024 * 1024);
    const res = await request(app)
      .post(`/api/candidates/${candidateId}/cv`)
      .attach('cv', largeBuffer, 'test.pdf');

    expect(res.status).toBe(400);
  });

  it('returns 400 for non-PDF file', async () => {
    const res = await request(app)
      .post(`/api/candidates/${candidateId}/cv`)
      .attach('cv', Buffer.from('not a pdf'), 'test.txt');

    expect(res.status).toBe(400);
  });

  it('returns 404 for non-existent candidate', async () => {
    const res = await request(app)
      .post('/api/candidates/non-existent-id/cv')
      .attach('cv', Buffer.from('%PDF-1.4 test'), 'test.pdf');

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Candidate not found');
  });
});

describe('GET /api/candidates/:id/cv', () => {
  let candidateId;

  beforeEach(async () => {
    const res = await request(app)
      .post('/api/candidates')
      .send({ name: 'Test', email: 'test@example.com' });
    candidateId = res.body.id;
  });

  it('returns 404 when no CV exists', async () => {
    const res = await request(app).get(`/api/candidates/${candidateId}/cv`);

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('No CV uploaded for this candidate');
  });
});
