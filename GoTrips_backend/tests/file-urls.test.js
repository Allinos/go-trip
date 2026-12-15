const { api, login, auth, image, adminToken, activePartner, prisma } = require('./helpers');

afterAll(() => prisma.$disconnect());

describe('Image links follow the address the caller used', () => {
  test('a phone on the LAN gets links to the LAN address, not localhost', async () => {
    const u = await login('user');
    const up = await api().post('/api/v1/me/photo').set(auth(u.token)).set('Host', '192.168.1.20:3000').attach('photo', await image(), 'p.png');
    expect(up.status).toBe(200);
    expect(up.body.data.photoUrl).toMatch(/^http:\/\/192\.168\.1\.20:3000\/files\/profile\//);
    const me = await api().get('/api/v1/me').set(auth(u.token)).set('Host', 'api.gotrip.in').set('X-Forwarded-Proto', 'https');
    expect(me.body.data.photoUrl).toMatch(/^https:\/\/api\.gotrip\.in\/files\//);
    // The link actually serves the image
    const path = up.body.data.photoUrl.replace(/^https?:\/\/[^/]+/, '');
    const file = await api().get(path);
    expect(file.status).toBe(200);
    expect(file.headers['content-type']).toMatch(/image\/jpeg/);
  });

  test('cached public pages still give each caller its own address', async () => {
    const admin = await adminToken();
    const s = await activePartner('rental');
    const reg = `AS${10 + Math.floor(Math.random() * 89)}R${1000 + Math.floor(Math.random() * 9000)}`;
    const v = (await api().post('/api/v1/partner/vehicles').set(auth(s.token)).send({ category: 'passenger', vehicleClass: 'suv', make: 'Toyota', model: 'Innova', registrationNumber: reg, seats: 6, forRental: true, rentalPricePerDay: 2500, rentalDistrict: 'Nagaon', rentalDriverOption: 'both' })).body.data;
    await api().post(`/api/v1/partner/vehicles/${v.id}/photos`).set(auth(s.token)).attach('photos', await image(), 'a.png').expect(200);
    await api().post(`/api/v1/admin/vehicles/${v.id}/review`).set(auth(admin)).send({ decision: 'approve', ignoreMissingDocuments: true }).expect(200);
    const a = await api().get(`/api/v1/rentals/${v.id}`).set('Host', 'localhost:3000');
    const b = await api().get(`/api/v1/rentals/${v.id}`).set('Host', '10.0.0.7:3000');
    expect(a.body.data.photos[0]).toMatch(/^http:\/\/localhost:3000\/files\//);
    expect(b.body.data.photos[0]).toMatch(/^http:\/\/10\.0\.0\.7:3000\/files\//);
    expect(JSON.stringify(b.body)).not.toContain('__GT_ORIGIN__');
  });
});
