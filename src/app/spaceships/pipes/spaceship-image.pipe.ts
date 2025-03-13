import { Pipe, PipeTransform } from '@angular/core';
import { SpaceshipType } from '../types/spaceship-type';

@Pipe({
  name: 'spaceshipImage'
})
export class SpaceshipImagePipe implements PipeTransform {

  transform(type: SpaceshipType): string {
    switch (type) {
      case SpaceshipType.Viper: return '/assets/viper.png';
      case SpaceshipType.Raptor: return '/assets/raptor.png';
      default: return '/assets/unknown-spaceship.png';
    }
  }

}
