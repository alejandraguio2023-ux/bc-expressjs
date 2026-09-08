import * as repo from '../repositories/children.repository';
import { AppError } from '../errors/AppError';
import { Child, PaginatedResponse } from '../types';

export async function list(
  page: number,
  limit: number,
): Promise<PaginatedResponse<Child>> {
  const children = await repo.findAll();

  const total = children.length;
  const start = (page - 1) * limit;
  const data = children.slice(start, start + limit);

  return {
    data,
    total,
    page,
    limit,
  };
}

export async function getById(id: number): Promise<Child> {
  const child = await repo.findById(id);

  if (!child) {
    throw new AppError(404, `Niño con id ${id} no encontrado`);
  }

  return child;
}

export async function create(
  dto: repo.CreateChildRepoDto,
): Promise<Child> {
  return repo.create(dto);
}

export async function update(
  id: number,
  dto: repo.UpdateChildRepoDto,
): Promise<Child> {
  const existingChild = await repo.findById(id);

  if (!existingChild) {
    throw new AppError(404, `Niño con id ${id} no encontrado`);
  }

  const updatedChild = await repo.update(id, dto);

  if (!updatedChild) {
    throw new AppError(404, `Niño con id ${id} no encontrado`);
  }

  return updatedChild;
}

export async function remove(id: number): Promise<void> {
  const existingChild = await repo.findById(id);

  if (!existingChild) {
    throw new AppError(404, `Niño con id ${id} no encontrado`);
  }

  await repo.remove(id);
}