import { Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { BadRequestResponse } from 'libs/utils/response.util';

@Injectable()
export class JwtService {
  private readonly secretKey = process.env.JWT_SECRET;
  verifyToken(token: string) {
    try {
      return jwt.verify(token, this.secretKey);
    } catch (error) {
      throw BadRequestResponse('Invalid token');
    }
  }

  decodeToken(token: string) {
    return jwt.decode(token);
  }
}
