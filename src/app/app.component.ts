import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, ViewEncapsulation, OnDestroy, inject, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UpdateService } from './update-service';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatSidenavContainer, MatSidenav, MatSidenavContent } from '@angular/material/sidenav';
import { MatNavList, MatListItem } from '@angular/material/list';
import { RouterLink, RouterOutlet } from '@angular/router';

const MOBILE_QUERY = '(max-width: 600px)';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatToolbar, MatIconButton, MatIcon, MatSidenavContainer, MatSidenav, MatNavList, MatListItem, RouterLink, MatSidenavContent, RouterOutlet]
})
export class AppComponent implements OnDestroy {
  private serviceWorker = inject(UpdateService);

  isMobile: boolean;

  constructor() {
    const breakpointObserver = inject(BreakpointObserver);

    this.isMobile = breakpointObserver.isMatched(MOBILE_QUERY);
    breakpointObserver.observe(MOBILE_QUERY)
      .pipe(takeUntilDestroyed())
      .subscribe(state => this.isMobile = state.matches);

    this.serviceWorker.checkForUpdates();
  }

  ngOnDestroy(): void {
    this.serviceWorker.ngOnDestroy();
  }
}
