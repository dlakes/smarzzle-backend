import { JwtService } from '@nestjs/jwt';

export const JwtProvider = {
  provide: JwtService,
  useFactory: () => {
    return new JwtService({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1d' },
    });
  },
};
