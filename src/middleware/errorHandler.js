import { isHttpError } from 'http-errors';


export const errorHandler = (err, req, res, next) => {
  if (isHttpError(err)) {
    return res.status(err.status).json({
      message: err.message,
    });
  }
  const isProd = process.env.NODE_ENV === 'production';

  return res.status(500).json({
    message: isProd ? 'Internal Server Error' : err.message,
  });
};
