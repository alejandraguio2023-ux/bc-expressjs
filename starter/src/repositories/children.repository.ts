import { Child } from '../types';

export type CreateChildRepoDto = Omit<Child, 'id' | 'createdAt'>;
export type UpdateChildRepoDto = Partial<CreateChildRepoDto>;

let children: Child[] = [
  {
    id: 1,
    name: 'Sofía García',
    age: 5,
    parentId: 1,
    classroom: 'Transición',
    enrollmentStatus: 'active',
    notes: 'Le gusta dibujar y pintar.',
    createdAt: new Date(),
  },
  {
    id: 2,
    name: 'Mateo Rodríguez',
    age: 4,
    parentId: 2,
    classroom: 'Jardín',
    enrollmentStatus: 'active',
    notes: 'Participa en actividades deportivas.',
    createdAt: new Date(),
  },
  {
    id: 3,
    name: 'Valentina López',
    age: 3,
    parentId: 3,
    classroom: 'Párvulos',
    enrollmentStatus: 'active',
    createdAt: new Date(),
  },
];

let nextId = 4;

export async function findAll(): Promise<Child[]> {
  return children.map((child) => ({ ...child }));
}

export async function findById(id: number): Promise<Child | undefined> {
  const child = children.find((child) => child.id === id);
  return child ? { ...child } : undefined;
}

export async function create(dto: CreateChildRepoDto): Promise<Child> {
  const child: Child = {
    id: nextId++,
    ...dto,
    createdAt: new Date(),
  };

  children.push(child);

  return { ...child };
}

export async function update(
  id: number,
  dto: UpdateChildRepoDto,
): Promise<Child | undefined> {
  const index = children.findIndex((child) => child.id === id);

  if (index === -1) {
    return undefined;
  }

  children[index] = {
    ...children[index]!,
    ...dto,
  };

  return { ...children[index]! };
}

export async function remove(id: number): Promise<boolean> {
  const index = children.findIndex((child) => child.id === id);

  if (index === -1) {
    return false;
  }

  children.splice(index, 1);

  return true;
}