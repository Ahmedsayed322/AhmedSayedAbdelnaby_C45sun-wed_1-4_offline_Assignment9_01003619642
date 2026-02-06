import express from 'express';
import startConnection from './Db/db.connection.js';
import userModel from './Db/models/user.model.js';
import { GlobalErrorHandler, MongooseError } from './middlewares/index.js';
import { ApiError } from './utils/Error/apiError.helper.js';
import { userRouter } from './modules/user/index.js';
import { noteRouter } from './modules/notes/index.js';

const bootstrap = async () => {
  const app = express();
  const port = 3000;
  await startConnection();
  app.use(express.json());

  app.use('/users', userRouter);
  app.use('/notes', noteRouter);
  app.use('{/dummy}', (req, res, _) => {
    res.status(404).json({
      message: `the ${req.originalUrl} is not found`,
    });
  });
  app.use(MongooseError);
  app.use(GlobalErrorHandler);
  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
};
export default bootstrap;
