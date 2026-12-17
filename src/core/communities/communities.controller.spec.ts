
import { Test, TestingModule } from '@nestjs/testing';
import { CommunitiesController } from './communities.controller.js';
import { CommunitiesService } from './communities.service.js';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [CommunitiesService],
    }).compile();

    controller = module.get<CommunitiesController>(CommunitiesController);
    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all communities', () => {
    const result = controller.findAll();

    expect(result).toHaveLength(2);
    expect(result[0].name).toBe('Tech Community');
  });

  it('should search communities by name', () => {
    const result = controller.findAll('Tech');

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Tech Community');
  });

  it('should return a community by ID', () => {
    const result = controller.findOne(1);

    expect(result.name).toBe('Tech Community');
  });

  it('should create a new community', () => {
    const result = controller.create({
      name: 'Coding Community',
      description: 'A community for software developers.',
      type: 'Technology',
    });

    expect(result.id).toBe(3);
    expect(result.name).toBe('Coding Community');
  });
});
