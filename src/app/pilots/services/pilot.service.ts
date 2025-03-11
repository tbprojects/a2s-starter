import { inject, Service } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable, of, switchMap, tap } from 'rxjs';
import { Pilot, PilotAttrs } from '../types/pilot';
import { HttpClient } from '@angular/common/http';
import { copyWithDelete, copyWithPush, copyWithUpdate } from '../../common/utils/copy-with.utils';

@Service()
export class PilotService {
  private httpClient = inject(HttpClient);

  selectedPilotId = new BehaviorSubject<string>('');

  pilots = new BehaviorSubject<Pilot[]>([]);

  pilotsCount = this.pilots.pipe(map(pilots => pilots.length));

  selectedPilot = combineLatest([this.pilots, this.selectedPilotId]).pipe(
    map(([pilots, selectedPilotId]) => pilots.find(pilot => pilot.id === selectedPilotId) ?? null),
  )

  selectPilotById(id: string) {
    this.selectedPilotId.next(id);
  }

  getPilots(): Observable<Pilot[]> {
    return this.httpClient.get<PilotAttrs[]>('/api/pilots', {params: {_embed: 'spaceship'}}).pipe(
      map((pilotAttrs) => pilotAttrs.map((attrs) => new Pilot(attrs))),
      tap((pilots) => this.pilots.next(pilots))
    );
  }

  getPilot(id: string): Observable<Pilot> {
    return this.httpClient.get<PilotAttrs>(`/api/pilots/${id}`, {params: {_embed: 'spaceship'}}).pipe(
      map((attrs) => new Pilot(attrs))
    );
  }

  createPilot(attrs: Omit<PilotAttrs, 'id'>): Observable<Pilot> {
    return this.httpClient.post<PilotAttrs>('/api/pilots', attrs).pipe(
      map((attrs) => new Pilot(attrs)),
      tap((createdPilot) => this.pilots.next(copyWithPush(this.pilots.value, createdPilot)))
    );
  }

  updatePilot(pilot: Pilot, changes: Partial<PilotAttrs>): Observable<Pilot> {
    const id = pilot.id;
    return this.httpClient.patch<PilotAttrs>(`/api/pilots/${id}`, changes).pipe(
      switchMap(() => this.getPilot(id)),
      tap((updatedPilot) => this.pilots.next(copyWithUpdate(this.pilots.value, updatedPilot)))
    );
  }

  deletePilot(id: string): Observable<void> {
    return this.httpClient.delete<void>(`/api/pilots/${id}`).pipe(
      tap(() => this.pilots.next(copyWithDelete(this.pilots.value, id)))
    );
  }
}
