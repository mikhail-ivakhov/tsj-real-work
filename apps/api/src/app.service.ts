import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getStatus(): string {
    return 'Korolevskie Sosny Service Desk API';
  }
}
