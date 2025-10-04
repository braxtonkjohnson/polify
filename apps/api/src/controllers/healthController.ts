import { Request, Response } from 'express';

export const getHealthStatus = (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Polify API is running!',
    timestamp: new Date().toISOString(),
  });
};
