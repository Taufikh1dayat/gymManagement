import { Response } from 'express';
import { ApiResponse } from '../types';

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  success: boolean,
  message: string,
  data?: T,
  error?: any
) => {
  const payload: ApiResponse<T> = {
    success,
    message,
    ...(data !== undefined && { data }),
    ...(error !== undefined && { error }),
  };
  return res.status(statusCode).json(payload);
};

export const successResponse = <T>(res: Response, message: string, data?: T, statusCode = 200) => {
  return sendResponse(res, statusCode, true, message, data);
};

export const errorResponse = (res: Response, message: string, statusCode = 400, error?: any) => {
  return sendResponse(res, statusCode, false, message, undefined, error);
};
