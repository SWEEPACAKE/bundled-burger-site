import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BandeauBoutons } from './bandeau-boutons';

describe('BandeauBoutons', () => {
  let component: BandeauBoutons;
  let fixture: ComponentFixture<BandeauBoutons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BandeauBoutons]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BandeauBoutons);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
