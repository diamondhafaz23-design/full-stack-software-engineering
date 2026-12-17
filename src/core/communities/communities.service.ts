
import { Injectable, NotFoundException } from '@nestjs/common';
import type { Community } from './community.interface.js';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [
    {
      id: 1,
      name: 'Tech Community',
      description: 'A community for technology enthusiasts.',
      type: 'Technology',
      createdAt: new Date(),
    },
    {
      id: 2,
      name: 'Sports Community',
      description: 'A community for sports lovers.',
      type: 'Sports',
      createdAt: new Date(),
    },
  ];

  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: number): Community {
    const community = this.communities.find((item) => item.id === id);

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    return community;
  }

  create(data: Omit<Community, 'id' | 'createdAt'>): Community {
    const community: Community = {
      id: this.communities.length + 1,
      ...data,
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}
