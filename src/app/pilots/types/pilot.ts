import { Spaceship } from '../../spaceships/types/spaceship';

export interface PilotAttrs {
  id: string;
  firstName: string;
  lastName: string;
  infoUrl: string;
  imageUrl: string;
  description: string;
  active: boolean;
  spaceshipId?: string;
  spaceship?: Spaceship;
}

export class Pilot {
  attrs: PilotAttrs;

  constructor(attrs: Partial<PilotAttrs> = {}) {
    this.attrs = {
      id: '',
      firstName: '',
      lastName: '',
      infoUrl: '',
      imageUrl: '',
      description: '',
      active: true,
      ...attrs
    }
  }

  get id() {
    return this.attrs.id;
  }

  get fullName(): string {
    return `${this.attrs.firstName} ${this.attrs.lastName}`.trim();
  }

  set fullName(value: string) {
    const [firstName, ...lastNameFragments] = value.split(' ');
    this.attrs.firstName = firstName || '';
    this.attrs.lastName = lastNameFragments.join(' ') || '';
  }
}
