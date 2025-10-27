import { Injectable } from '@nestjs/common';
import { PrismaService } from '@repo/database';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  async getHello() {
    // Gera dados aleatórios
    const random = Math.random().toString(36).substring(2, 8);
    const email = `user_${random}@example.com`;

    // Cria usuário
    const user = await this.prisma.user.create({
      data: {
        email,
        name: `Usuário ${random}`,
      },
    });

    // Retorna o usuário criado
    return user;
  }
}
