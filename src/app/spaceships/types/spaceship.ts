import { PilotAttrs } from '../../pilots/types/pilot';
import { SpaceshipType } from './spaceship-type';

export interface Spaceship {
  id: string;
  type: SpaceshipType;
  health: number;
  activeShields: boolean;
  activeWeapons: boolean;
  pilots?: PilotAttrs[];
}
