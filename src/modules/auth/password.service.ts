import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { getBcryptRounds } from '../../config/app-config';

@Injectable()
export class PasswordService implements OnModuleInit {
  private readonly rounds: number;
  /** A real hash of a throw-away value, used to equalise login timing. */
  private dummyHash = '';

  constructor(config: ConfigService) {
    this.rounds = getBcryptRounds(config);
  }

  async onModuleInit() {
    this.dummyHash = await this.hash(`dummy-${Date.now()}-${Math.random()}`);
  }

  hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, this.rounds);
  }

  compare(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash);
  }

  /**
   * Burn the same CPU time as a real comparison. Without it, "unknown email"
   * answers measurably faster than "wrong password", revealing which emails exist.
   */
  async compareAgainstDummy(plain: string): Promise<void> {
    await bcrypt.compare(plain, this.dummyHash);
  }

  /** True when the stored hash uses a weaker cost factor than configured. */
  needsRehash(hash: string): boolean {
    try {
      return bcrypt.getRounds(hash) < this.rounds;
    } catch {
      return false;
    }
  }
}
