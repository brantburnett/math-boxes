import { DestroyRef, Directive, inject } from '@angular/core';

const PYRO_DURATION_MS = 3000;

@Directive()
export class ProblemTypeComponent {
  currentEmoji = '😁';
  pyroVisible = false;

  private pyroTimeout?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.pyroTimeout));
  }

  onEmojiChange(value: string) {
    this.currentEmoji = value;
  }

  showPyro() {
    this.pyroVisible = true;

    // Restart the timer so back-to-back correct answers each get the full animation.
    clearTimeout(this.pyroTimeout);
    this.pyroTimeout = setTimeout(() => this.pyroVisible = false, PYRO_DURATION_MS);
  }
}
