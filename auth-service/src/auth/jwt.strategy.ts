import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'wspeedrun_secret_key',
    });
  }

  async validate(payload: any) {
    if (!payload.user_id || !payload.role) {
      throw new UnauthorizedException('Invalid token payload');
    }
    return { user_id: payload.user_id, role: payload.role };
  }
}
