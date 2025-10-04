import { Request, Response } from 'express';
import { AuthService } from '../../domain/services/AuthService';
import { RegisterRequest, LoginRequest } from '../../../shared/models';

export class AuthController {
  private authService: AuthService;

  constructor(authService: AuthService) {
    this.authService = authService;
  }

  register = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body as RegisterRequest;
      const result = await this.authService.register(email, password);
      res.status(201).json(result);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body as LoginRequest;
      const result = await this.authService.login(email, password);
      res.json(result);
    } catch (error) {
      res.status(401).json({ error: (error as Error).message });
    }
  };

  logout = async (req: Request, res: Response) => {
    res.json({ message: 'Logged out successfully' });
  };
}
