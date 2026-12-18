import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DecimalGridComponent } from './decimal-grid.component';

describe('DecimalGridComponent', () => {
  let component: DecimalGridComponent;
  let fixture: ComponentFixture<DecimalGridComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ DecimalGridComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DecimalGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('highlightIndex_Set_ReturnsFirstHighlightedIndex', () => {
    component.highlightIndex = 3;

    expect(component.highlightIndex).toBe(3);
    expect(component.highlightIndices).toEqual([3]);
  });

  it('highlightIndex_SetNull_ReturnsNull', () => {
    component.highlightIndex = null;

    expect(component.highlightIndex).toBeNull();
    expect(component.highlightIndices).toEqual([]);
  });
});
