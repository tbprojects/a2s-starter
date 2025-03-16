import { Component, computed, inject, input } from '@angular/core';
import { Pilot } from '../../types/pilot';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pilot-info',
  imports: [RouterLink],
  templateUrl: './pilot-info.component.html',
  styleUrl: './pilot-info.component.scss'
})
export class PilotInfoComponent {
  private domSanitizer = inject(DomSanitizer);

  pilot = input.required<Pilot>();

  infoUrl = computed(() =>
    this.domSanitizer.bypassSecurityTrustResourceUrl(this.pilot().attrs.infoUrl)
  );
}
