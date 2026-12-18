import { Injectable, OnDestroy, inject } from "@angular/core";
import { SwUpdate, VersionReadyEvent } from "@angular/service-worker";
import { filter, interval, Subscription } from "rxjs";

const UPDATE_CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000; // 6 hours

@Injectable({
  providedIn: 'root'
})
export class UpdateService implements OnDestroy {
  private updates = inject(SwUpdate);

  private updateSubscription?: Subscription;
  private availableSubscription?: Subscription;

  public checkForUpdates(): void {
    if (this.updates.isEnabled) {
      this.updateSubscription = interval(UPDATE_CHECK_INTERVAL_MS).subscribe(() => this.updates.checkForUpdate());

      // versionUpdates also emits VERSION_DETECTED, NO_NEW_VERSION_DETECTED and VERSION_INSTALLATION_FAILED.
      // Only reload once a new version is downloaded and ready to activate.
      this.availableSubscription = this.updates.versionUpdates.pipe(
        filter((evt): evt is VersionReadyEvent => evt.type === 'VERSION_READY')
      ).subscribe(() => {
        this.updates.activateUpdate().then(() => document.location.reload());
      });
    }
  }

  ngOnDestroy() {
    this.updateSubscription?.unsubscribe();
    this.updateSubscription = undefined;

    this.availableSubscription?.unsubscribe();
    this.availableSubscription = undefined;
  }
}
