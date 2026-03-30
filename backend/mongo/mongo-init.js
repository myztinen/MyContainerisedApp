db.createUser({
  user: 'the_username',
  pwd: 'the_password',
  roles: [
    {
      role: 'dbOwner',
      db: 'the_database',
    },
  ],
});

db.createCollection('entries')

db.entries.insert({ name: 'kervi korvonen', number: '02-34563453' })
db.entries.insert({ name: 'testi testunen', number: '02-12345678' })