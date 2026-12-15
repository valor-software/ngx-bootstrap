import {
  ChangeDetectionStrategy,
  Component,
  ErrorHandler,
  provideZonelessChangeDetection,
  signal,
  TemplateRef,
  viewChild
} from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { TypeaheadDirective } from '../index';

@Component({
  selector: 'unrelated-clock',
  template: '{{ time() }}',
  changeDetection: ChangeDetectionStrategy.Eager
})
class UnrelatedClockComponent {
  time = signal(0);
}

// #6735: in a zoneless application the open popup threw
// ExpressionChangedAfterItHasBeenCheckedError (NG0100) in dev mode: state that
// is bound in a template was changed from a timer and Angular was never told.
@Component({
  template: `
    <ng-template #customItem let-model="item"><em>{{ model }}</em></ng-template>
    <ng-template #customList let-matches="matches" let-methods>
      <ul class="custom-list">
        @for (match of matches; track match.value) {
          <li (click)="methods.selectMatch(match, $event)">{{ match.value }}</li>
        }
      </ul>
    </ng-template>
    <input
      [(ngModel)]="selected"
      [typeahead]="states"
      [typeaheadScrollable]="scrollable()"
      [typeaheadOptionsInScrollableView]="2"
      [typeaheadItemTemplate]="useItemTemplate() ? itemTemplate() : undefined"
      [optionsListTemplate]="useListTemplate() ? listTemplate() : undefined"
      [container]="container()"
      [isAnimated]="animated()"
      [adaptivePosition]="adaptive()"
      [typeaheadWaitMs]="waitMs()"
    />
    <unrelated-clock />
    <span class="model">{{ selected }}</span>
    <span class="unrelated">{{ unrelated() }}</span>
  `,
  imports: [FormsModule, TypeaheadDirective, UnrelatedClockComponent],
  changeDetection: ChangeDetectionStrategy.Eager
})
class ZonelessHostComponent {
  selected = '';
  states = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California'];
  scrollable = signal(false);
  useItemTemplate = signal(false);
  useListTemplate = signal(false);
  container = signal<string | undefined>(undefined);
  animated = signal(false);
  adaptive = signal(false);
  unrelated = signal(0);
  waitMs = signal(0);
  clock = viewChild.required(UnrelatedClockComponent);
  itemTemplate = viewChild<TemplateRef<unknown>>('customItem');
  listTemplate = viewChild<TemplateRef<unknown>>('customList');
}

class CollectingErrorHandler implements ErrorHandler {
  errors: unknown[] = [];

  handleError(error: unknown): void {
    this.errors.push(error);
  }
}

const macrotask = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

describe('Typeahead in a zoneless application', () => {
  let fixture: ComponentFixture<ZonelessHostComponent>;
  let host: ZonelessHostComponent;
  let input: HTMLInputElement;
  let errorHandler: CollectingErrorHandler;

  /** lets the debounce timer, the scheduled change detection and the positioning run */
  async function settle(): Promise<void> {
    for (let i = 0; i < 3; i++) {
      await macrotask();
      await fixture.whenStable();
    }
  }

  /** types the way a user does: the input already has the focus */
  async function type(value: string): Promise<void> {
    input.focus();
    await settle();
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await settle();
  }

  async function keyup(key: string): Promise<void> {
    input.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true }));
    await settle();
  }

  function popup(): HTMLElement | null {
    return document.querySelector('typeahead-container');
  }

  function optionTexts(): string[] {
    return Array.from(document.querySelectorAll('typeahead-container .dropdown-item, .custom-list li')).map(
      (el) => el.textContent?.trim() ?? ''
    );
  }

  function errorMessages(): string[] {
    return errorHandler.errors.map((e) => (e instanceof Error ? e.message : String(e)));
  }

  beforeEach(async () => {
    errorHandler = new CollectingErrorHandler();
    TestBed.configureTestingModule({
      rethrowApplicationErrors: false,
      providers: [provideZonelessChangeDetection(), { provide: ErrorHandler, useValue: errorHandler }]
    });
    fixture = TestBed.createComponent(ZonelessHostComponent);
    fixture.autoDetectChanges();
    host = fixture.componentInstance;
    await fixture.whenStable();
    input = fixture.nativeElement.querySelector('input');
  });

  afterEach(() => {
    fixture.destroy();
    document.querySelectorAll('typeahead-container').forEach((el) => el.remove());
  });

  it('opens the popup with the matches and reports no change detection error', async () => {
    await type('Ala');

    expect(optionTexts()).toEqual(['Alabama', 'Alaska']);
    expect(input.getAttribute('aria-expanded')).toBe('true');
    expect(errorMessages()).toEqual([]);
  });

  it('narrows the open popup while typing without a change detection error', async () => {
    await type('A');
    await type('Ari');

    expect(optionTexts()).toEqual(['Arizona']);
    expect(errorMessages()).toEqual([]);
  });

  it('moves the active option with the arrow keys without a change detection error', async () => {
    await type('Ala');
    await keyup('ArrowDown');

    const active = document.querySelector('typeahead-container .dropdown-item.active');

    expect(active?.textContent?.trim()).toBe('Alaska');
    expect(input.getAttribute('aria-activedescendant')).toBe(active?.id);
    expect(errorMessages()).toEqual([]);
  });

  it('selects the clicked option, updates the model and closes without a change detection error', async () => {
    await type('Ala');
    (document.querySelectorAll('typeahead-container .dropdown-item')[1] as HTMLElement).click();
    await settle();

    expect(fixture.nativeElement.querySelector('.model').textContent).toBe('Alaska');
    expect(popup()).toBeNull();
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(errorMessages()).toEqual([]);
  });

  it('closes on Escape without a change detection error', async () => {
    await type('Ala');
    await keyup('Escape');

    expect(popup()).toBeNull();
    expect(errorMessages()).toEqual([]);
  });

  describe('when the matches arrive after the application has rendered', () => {
    const delay = () => new Promise<void>((resolve) => setTimeout(resolve, 30));

    beforeEach(async () => {
      host.waitMs.set(10);
      await type('Ala');
      await delay();
      await settle();
    });

    it('announces the open popup on the input', () => {
      expect(optionTexts()).toEqual(['Alabama', 'Alaska']);
      expect(input.getAttribute('aria-expanded')).toBe('true');
      expect(input.getAttribute('aria-controls')).toBe(popup()?.id);
    });

    it('reports no change detection error when another component updates', async () => {
      host.clock().time.set(1);
      await settle();

      expect(fixture.nativeElement.querySelector('unrelated-clock').textContent).toBe('1');
      expect(errorMessages()).toEqual([]);
    });
  });

  describe('scrollable', () => {
    beforeEach(() => {
      // jsdom has no layout: every option is 30px high, the list has 8px padding
      jest
        .spyOn(window, 'getComputedStyle')
        .mockReturnValue({ height: '30px', 'padding-top': '8px', 'padding-bottom': '8px' } as never);
      host.scrollable.set(true);
    });

    afterEach(() => jest.restoreAllMocks());

    it('limits the popup height to the options in the scrollable view', async () => {
      await type('A');

      expect(optionTexts()).toEqual(['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California']);
      expect(popup()?.style.height).toBe('76px');
      expect(errorMessages()).toEqual([]);
    });

    it('reports no change detection error when the application updates while the popup is open', async () => {
      await type('A');
      host.unrelated.set(1);
      await settle();

      expect(fixture.nativeElement.querySelector('.unrelated').textContent).toBe('1');
      expect(errorMessages()).toEqual([]);
    });
  });

  it('opens with a custom item template without a change detection error', async () => {
    host.useItemTemplate.set(true);
    await type('Ala');

    expect(document.querySelectorAll('typeahead-container .dropdown-item em').length).toBe(2);
    expect(errorMessages()).toEqual([]);
  });

  it('opens with a custom list template without a change detection error', async () => {
    host.useListTemplate.set(true);
    await type('Ala');

    expect(optionTexts()).toEqual(['Alabama', 'Alaska']);
    expect(errorMessages()).toEqual([]);
  });

  it('opens in the body container without a change detection error', async () => {
    host.container.set('body');
    await type('Ala');

    expect(popup()?.parentElement).toBe(document.body);
    expect(errorMessages()).toEqual([]);
  });

  it('opens animated with adaptive position without a change detection error', async () => {
    host.animated.set(true);
    host.adaptive.set(true);
    await type('Ala');

    expect(optionTexts()).toEqual(['Alabama', 'Alaska']);
    expect(errorMessages()).toEqual([]);
  });
});
