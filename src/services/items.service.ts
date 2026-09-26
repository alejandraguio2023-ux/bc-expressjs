
import * as repo from '../repositories/items.repository';
import { AppError } from '../errors/AppError';

export async function listChildren(page: number, limit: number) {
  return repo.findAll(page, limit);
}

export async function getChild(id: string) {
  const child = await repo.findById(id);

  if (!child) {
    throw new AppError(404, 'Recurso no encontrado');
  }

  return child;
}

export async function createChild(data: {
  registrationCode: string;
  name: string;
  age: number;
  classroom: string;
  enrollmentStatus: 'active' | 'inactive';
  parentId: string;
}) {
  const { parentId, ...childData } = data;

  return repo.create({
    ...childData,
    parent: {
      connect: {
        id: parentId,
      },
    },
  });
}

export async function updateChild(
  id: string,
  data: {
    registrationCode?: string;
    name?: string;
    age?: number;
    classroom?: string;
    enrollmentStatus?: 'active' | 'inactive';
    parentId?: string;
  },
) {
  const { parentId, ...childData } = data;

  return repo.update(id, {
    ...childData,
    ...(parentId
      ? {
          parent: {
            connect: {
              id: parentId,
            },
          },
        }
      : {}),
  });
}

export async function deleteChild(id: string): Promise<void> {
  await repo.remove(id);
}
