import { Sequelize } from 'sequelize';

const dbName = process.env.DB_NAME || "joineazy_db";
const dbUser = process.env.DB_USER || "joineazy_user";
const dbPassword = process.env.DB_PASSWORD || "12345";
const dbHost = process.env.DB_HOST || "localhost";
const dbPort = process.env.DB_PORT || 5432;

const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
  host: dbHost,
  port: dbPort,
  dialect: 'postgres',
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});


async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
    process.exit(1); 
  }
}

export {
  sequelize,
  connectDB
};