module.exports = {
  development: {
    username: process.env.DB_USER || "huynhnd",
    password: process.env.DB_PASS || "12345",
    database: process.env.DB_NAME || "mydb",
    host: process.env.DB_HOST || "db",
    dialect: "postgres",
  },
};
