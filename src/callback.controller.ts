import { Controller, Get } from '@nestjs/common';

@Controller('callback')
export class CallbackController {
  @Get()
  callback() {
    return { status: 'ok' };
  }
}
