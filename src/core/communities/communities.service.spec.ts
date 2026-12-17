
import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service.js';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommunitiesService],
    }).compile();

    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all communities', () => {
    const result = service.findAll();

    expect(result).toHaveLength(2);
  });

  it('should filter communities by name', () => {
    const result = service.findAll('Tech');

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Tech Community');
  });

  it('should return a community by ID', () => {
    const result = service.findOne(1);

    expect(result.name).toBe('Tech Community');
  });

  it('should throw NotFoundException for a missing community', () => {
    expect(() => service.findOne(999)).toThrow(NotFoundException);
  });

  it('should create a community with an ID and timestamp', () => {
    const result = service.create({
      name: 'Coding Community',
      description: 'A community for software developers.',
      type: 'Technology',
    });

    expect(result.id).toBe(3);
    expect(result.name).toBe('Coding Community');
    expect(result.createdAt).toBeInstanceOf(Date);
  });
});
