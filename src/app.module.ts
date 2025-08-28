import { Global, Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import { MessageModule } from './message/message.module';


@Module({
  imports: [UserModule, PrismaModule, MessageModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
