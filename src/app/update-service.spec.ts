import { TestBed } from '@angular/core/testing';
import { SwUpdate, VersionEvent } from '@angular/service-worker';
import { Subject } from 'rxjs';

import { UpdateService } from './update-service';

describe('UpdateService', () => {
  let versionUpdates: Subject<VersionEvent>;
  let swUpdate: { isEnabled: boolean; versionUpdates: Subject<VersionEvent>; checkForUpdate: jest.Mock; activateUpdate: jest.Mock };
  let service: UpdateService;

  beforeEach(() => {
    jest.useFakeTimers();
    versionUpdates = new Subject<VersionEvent>();
    swUpdate = {
      isEnabled: true,
      versionUpdates,
      checkForUpdate: jest.fn().mockResolvedValue(false),
      activateUpdate: jest.fn().mockResolvedValue(true),
    };

    TestBed.configureTestingModule({
      providers: [{ provide: SwUpdate, useValue: swUpdate }]
    });
    service = TestBed.inject(UpdateService);
  });

  afterEach(() => {
    service.ngOnDestroy();
    jest.useRealTimers();
  });

  it('checkForUpdates_Started_ChecksEverySixHours', () => {
    service.checkForUpdates();

    jest.advanceTimersByTime(6 * 60 * 60 * 1000 - 1);
    expect(swUpdate.checkForUpdate).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(swUpdate.checkForUpdate).toHaveBeenCalledTimes(1);
  });

  it.each(['NO_NEW_VERSION_DETECTED', 'VERSION_DETECTED', 'VERSION_INSTALLATION_FAILED'])(
    'checkForUpdates_%s_DoesNotActivate', (type) => {
      service.checkForUpdates();

      versionUpdates.next({ type } as VersionEvent);

      expect(swUpdate.activateUpdate).not.toHaveBeenCalled();
    });

  it('checkForUpdates_VersionReady_Activates', () => {
    service.checkForUpdates();

    versionUpdates.next({ type: 'VERSION_READY' } as VersionEvent);

    expect(swUpdate.activateUpdate).toHaveBeenCalledTimes(1);
  });

  it('checkForUpdates_Disabled_DoesNothing', () => {
    swUpdate.isEnabled = false;
    service.checkForUpdates();

    jest.advanceTimersByTime(6 * 60 * 60 * 1000);
    versionUpdates.next({ type: 'VERSION_READY' } as VersionEvent);

    expect(swUpdate.checkForUpdate).not.toHaveBeenCalled();
    expect(swUpdate.activateUpdate).not.toHaveBeenCalled();
  });
});
