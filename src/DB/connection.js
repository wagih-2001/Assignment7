import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('blog_app', 'root', 'Lg7qwQ.DDHXeLB3F', {
  host: 'localhost',
  port: 3306,
  dialect: 'mysql'
});
// const sequelize = new Sequelize(
//   process.env.DB_NAME,
//   process.env.DB_USER,
//   process.env.DB_PASS,
//   {
//     host:"localhost",
//     port:  3306,
//     dialect: 'mysql'
//   }
// );

export default sequelize;

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

export const syncDB = async () => {
  try {
    await sequelize.sync({force: false});
    console.log('Database synchronized successfully.');
  } catch (error) {
    console.error('Unable to synchronize the database:', error);
  }
};
