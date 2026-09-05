// ============================================
// REPOSITORY — Capa de acceso a datos
// Dominio: Jardín Infantil Privado
// ============================================

import {
  Student,
  CreateStudentDto,
  UpdateStudentDto,
} from '../types';

// Store en memoria
const store: Student[] = [
  {
    id: 1,
    fullName: 'Sofía Martínez',
    age: 5,
    classroom: 'Transición A',
    guardianName: 'Laura Martínez',
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    fullName: 'Mateo Rodríguez',
    age: 4,
    classroom: 'Jardín A',
    guardianName: 'Carlos Rodríguez',
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    fullName: 'Valentina Gómez',
    age: 5,
    classroom: 'Transición B',
    guardianName: 'Andrea Gómez',
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    fullName: 'Samuel Pérez',
    age: 3,
    classroom: 'Prejardín A',
    guardianName: 'Daniel Pérez',
    active: true,
    createdAt: new Date().toISOString(),
  },
];

let nextId = 5;

export async function findAll(): Promise<Student[]> {
  return store.map((student) => ({ ...student }));
}

export async function findById(
  id: number,
): Promise<Student | undefined> {
  const student = store.find((student) => student.id === id);

  return student ? { ...student } : undefined;
}

export async function create(
  dto: CreateStudentDto,
): Promise<Student> {
  const student: Student = {
    id: nextId++,
    fullName: dto.fullName,
    age: dto.age,
    classroom: dto.classroom,
    guardianName: dto.guardianName,
    active: dto.active,
    createdAt: new Date().toISOString(),
  };

  store.push(student);

  return { ...student };
}

export async function update(
  id: number,
  dto: UpdateStudentDto,
): Promise<Student | undefined> {
  const index = store.findIndex(
    (student) => student.id === id,
  );

  if (index === -1) {
    return undefined;
  }

  store[index] = {
    ...store[index]!,
    ...(dto.fullName !== undefined && { fullName: dto.fullName }),
    ...(dto.age !== undefined && { age: dto.age }),
    ...(dto.classroom !== undefined && { classroom: dto.classroom }),
    ...(dto.guardianName !== undefined && {
      guardianName: dto.guardianName,
    }),
    ...(dto.active !== undefined && { active: dto.active }),
  };

  return { ...store[index]! };
}

export async function remove(id: number): Promise<boolean> {
  const index = store.findIndex(
    (student) => student.id === id,
  );

  if (index === -1) {
    return false;
  }

  store.splice(index, 1);

  return true;
}