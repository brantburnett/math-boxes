import { Component, Input, OnChanges, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { DecimalGridComponent } from '../decimal-grid/decimal-grid.component';

@Component({
    selector: 'app-decimal-grid-set',
    templateUrl: './decimal-grid-set.component.html',
    styleUrls: ['./decimal-grid-set.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [DecimalGridComponent]
})
export class DecimalGridSetComponent implements OnChanges {

  @Input() count = 2;
  @Input() currentValue = '😁';

  values: string[] = [];
  indexes: number[] = [];

  constructor() { }

  ngOnChanges(changes: SimpleChanges) {
    const length = this.count * 10;

    if (this.values.length < length) {
      this.values = [...this.values, ...new Array<string | null>(length - this.values.length).fill(null)];
    } else if (this.values.length > length) {
      this.values = this.values.slice(0, length);
    }

    if (changes.count) {
      this.indexes = Array.from(new Array(this.count).keys());
    }
  }

  onClick(index: number) {
    this.values[index] = this.values[index] === this.currentValue ? null : this.currentValue;
  }

  public clear() {
    this.values.fill(null, 0, this.values.length);
  }
}
