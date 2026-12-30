const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS person (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  first_name VARCHAR(40),
  last_name VARCHAR(40),
  username VARCHAR(60),
  password CHAR(97),
  is_member BOOLEAN DEFAULT FALSE,
  is_admin BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS message (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  author INTEGER REFERENCES person (id),
  title VARCHAR(70),
  content VARCHAR(300),
  creation_time TIMESTAMP DEFAULT (TIMEZONE('UTC', CURRENT_TIMESTAMP))
)
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.argv.at(-1),
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
