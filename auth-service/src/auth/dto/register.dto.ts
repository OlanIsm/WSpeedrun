import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  Length,
  Validate,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

// ── Email Custom Validator ──────────────────────────────────────────────────
@ValidatorConstraint({ name: 'isValidEmail', async: false })
export class IsValidEmailConstraint implements ValidatorConstraintInterface {
  validate(email: string, _args: ValidationArguments) {
    if (!email || typeof email !== 'string') return false;

    // Must contain exactly one "@"
    const atCount = email.split('@').length - 1;
    if (atCount !== 1) return false;

    // Must contain at least one "."
    if (!email.includes('.')) return false;

    const [localPart, domainPart] = email.split('@');

    // "@" and "." cannot be adjacent:
    // meaning local part cannot end with "." and domain part cannot start with "."
    if (localPart.endsWith('.')) return false;
    if (domainPart.startsWith('.')) return false;

    // domain part cannot end with "." either
    if (domainPart.endsWith('.')) return false;

    // local and domain must not be empty
    if (localPart.length === 0 || domainPart.length === 0) return false;

    return true;
  }

  defaultMessage(_args: ValidationArguments) {
    return 'Email must contain exactly one "@", at least one ".", and "@" and "." cannot be adjacent';
  }
}

// ── Password Custom Validator ───────────────────────────────────────────────
@ValidatorConstraint({ name: 'isValidPassword', async: false })
export class IsValidPasswordConstraint implements ValidatorConstraintInterface {
  validate(password: string, _args: ValidationArguments) {
    if (!password || typeof password !== 'string') return false;

    // Length 8-40
    if (password.length < 8 || password.length > 40) return false;

    // Must contain at least one uppercase letter
    let hasUpper = false;
    let hasLower = false;
    let hasNumber = false;
    let hasSpecial = false;

    const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const specialChars = '!@#$%^&*()_+-=[]{}|;\':",.<>?/`~\\';

    for (const char of password) {
      if (upperChars.includes(char)) hasUpper = true;
      if (lowerChars.includes(char)) hasLower = true;
      if (numberChars.includes(char)) hasNumber = true;
      if (specialChars.includes(char)) hasSpecial = true;
    }

    return hasUpper && hasLower && hasNumber && hasSpecial;
  }

  defaultMessage(_args: ValidationArguments) {
    return 'Password must be 8-40 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character';
  }
}

// ── DTO ────────────────────────────────────────────────────────────────────
export class RegisterDto {
  @ApiProperty({ example: 'speedrunner99' })
  @IsString()
  @IsNotEmpty()
  @Length(4, 40, { message: 'Username must be between 4 and 40 characters' })
  username: string;

  @ApiProperty({ example: 'user@example.com' })
  @IsString()
  @IsNotEmpty()
  @Validate(IsValidEmailConstraint)
  email: string;

  @ApiProperty({ example: 'Indonesia' })
  @IsString()
  @IsNotEmpty()
  country: string;

  @ApiProperty({ example: 'Password1!' })
  @IsString()
  @IsNotEmpty()
  @Validate(IsValidPasswordConstraint)
  password: string;
}
