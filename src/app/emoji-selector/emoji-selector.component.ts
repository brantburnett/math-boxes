import { Component, OnInit, Output, EventEmitter, Input, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonToggleGroup, MatButtonToggle } from '@angular/material/button-toggle';

@Component({
    selector: 'app-emoji-selector',
    templateUrl: './emoji-selector.component.html',
    styleUrls: ['./emoji-selector.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatButtonToggleGroup, MatButtonToggle]
})
export class EmojiSelectorComponent {
  options = [
    '😁',
    '👻',
    '👽',
    '🤖',
    '😺',
    '👮‍♀️',
    '👩‍🚀',
    '👑',
    '👶🏽',
    '🐰',
    '🍏',
    '⚽️',
    '🚌',
    '🚀',
    '❤️'
  ];

  @Input() currentValue = '😁';
  @Output() currentValueChange = new EventEmitter<string>();

  constructor() { }

}
