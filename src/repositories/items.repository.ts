
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { Prisma } from '@prisma/client';

import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';

export async function findAll(
  page: number,
  limit: number,
): Promise<{
  data: Prisma.ChildGetPayload<{ include: { parent: true } }>[];
  total: number;
  page: number;
  limit: number;
}> {
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    prisma.child.findMany({
      skip,
      take: limit,
      include: {
        parent: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    }),
    prisma.child.count(),
  ]);

  return {
    data,
    total,
    page,
    limit,
  };
}

export async function findById(
  id: string,
): Promise<Prisma.ChildGetPayload<{ include: { parent: true } }> | null> {
  return prisma.child.findUnique({
    where: { id },
    include: {
      parent: true,
    },
  });
}

export async function create(
  data: Prisma.ChildCreateInput,
): Promise<Prisma.ChildGetPayload<{ include: { parent: true } }>> {
  try {
    return await prisma.child.create({
      data,
      include: {
        parent: true,
      },
    });
  } catch (error) {
    if (
      error instanceof PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new AppError(409, 'Ya existe un registro con ese valor');
    }

    throw error;
  }
}

export async function update(
  id: string,
  data: Prisma.ChildUpdateInput,
): Promise<Prisma.ChildGetPayload<{ include: { parent: true } }>> {
  try {
    return await prisma.child.update({
      where: { id },
      data,
      include: {
        parent: true,
      },
    });
  } catch (error) {
    if (
      error instanceof PrismaClientKnownRequestError &&
      error.code === 'P2025'
    ) {
      throw new AppError(404, 'Recurso no encontrado');
    }

    throw error;
  }
}

export async function remove(id: string): Promise<void> {
  try {
    await prisma.child.delete({
      where: { id },
    });
  } catch (error) {
    if (
      error instanceof PrismaClientKnownRequestError &&
      error.code === 'P2025'
    ) {
      throw new AppError(404, 'Recurso no encontrado');
    }

    throw error;
  }
}
