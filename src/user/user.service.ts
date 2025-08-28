import { Injectable } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma';
import { PrismaService } from 'src/prisma/prisma.service';
import { pub_key, user_number } from 'src/types/user';

import { generateNumber } from 'src/utils/user';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async find(number: user_number) {
    const user = await this.prisma.user.findFirstOrThrow({
      where: {
        number: {
          equals: number
        }
      }
    })

    return user
  }

  async register(key: pub_key) {
    const number = generateNumber()

    const user = await this.prisma.user.create({
      data: {
        number: number,
        public_key: key
      }
    })

    return user
  }
}
