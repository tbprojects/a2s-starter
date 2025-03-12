import { PilotAttrs } from '../../pilots/types/pilot';

export interface Spaceship {
  id: string;
  type: string;
  health: number;
  activeShields: boolean;
  activeWeapons: boolean;
  pilots?: PilotAttrs[];
}
