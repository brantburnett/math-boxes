import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { DecimalGridComponent } from '../decimal-grid/decimal-grid.component';

import { DecimalGridSetComponent } from './decimal-grid-set.component';

describe('DecimalGridSetComponent', () => {
  let component: DecimalGridSetComponent;
  let fixture: ComponentFixture<DecimalGridSetComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ DecimalGridSetComponent, DecimalGridComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DecimalGridSetComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('count', 2);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('ngOnChanges_CountTwo_SizesValuesToTenPerGrid', () => {
    expect(component.values.length).toBe(20);
    expect(component.values.every(v => v === null)).toBe(true);
  });

  it('ngOnChanges_CountReduced_TrimsToExactLength', () => {
    fixture.componentRef.setInput('count', 1);
    fixture.detectChanges();

    expect(component.values.length).toBe(10);
    expect(component.indexes).toEqual([0]);
  });

  it('clear_AfterClicks_ResetsEveryCell', () => {
    component.onClick(0);
    component.onClick(19);

    component.clear();

    expect(component.values.length).toBe(20);
    expect(component.values.every(v => v === null)).toBe(true);
  });
});
