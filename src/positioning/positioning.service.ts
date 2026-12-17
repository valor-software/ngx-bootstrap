import { Injectable, ElementRef, RendererFactory2, Inject, PLATFORM_ID } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { isPlatformBrowser } from '@angular/common';

import { runInZoneRootIfPresent } from 'ngx-bootstrap/utils';

import { positionElements } from './ng-positioning';
import { getParentNode, getScrollParent } from './utils';

import { fromEvent, merge, of, animationFrameScheduler, Subject, Observable } from 'rxjs';
import { Options } from './models';

export interface PositioningOptions {
  /** The DOM element, ElementRef, or a selector string of an element which will be moved */
  element?: HTMLElement | ElementRef | string;

  /** The DOM element, ElementRef, or a selector string of an element which the element will be attached to  */
  target?: HTMLElement | ElementRef | string;

  /**
   * A string of the form 'vert-attachment horiz-attachment' or 'placement'
   * - placement can be "top", "bottom", "left", "right"
   * not yet supported:
   * - vert-attachment can be any of 'top', 'middle', 'bottom'
   * - horiz-attachment can be any of 'left', 'center', 'right'
   */
  attachment?: string;

  /** A string similar to `attachment`. The one difference is that, if it's not provided,
   * `targetAttachment` will assume the mirror image of `attachment`.
   */
  targetAttachment?: string;

  /** A string of the form 'vert-offset horiz-offset'
   * - vert-offset and horiz-offset can be of the form "20px" or "55%"
   */
  offset?: string;

  /** A string similar to `offset`, but referring to the offset of the target */
  targetOffset?: string;

  /** If true component will be attached to body */
  appendToBody?: boolean;
}


@Injectable({providedIn: 'root'})
export class PositioningService {
  private options?: Options;
  private update$$ = new Subject<null>();
  private positionElements = new Map();
  /** what each element was positioned from the last time, see `getPositionInputs` */
  private positionedFrom = new WeakMap<HTMLElement, string>();
  private triggerEvent$?: Observable<number|Event|null>;
  private isDisabled = false;

  constructor(
    rendererFactory: RendererFactory2,
    @Inject(PLATFORM_ID) platformId: number
  ) {

    if (isPlatformBrowser(platformId)) {
      this.triggerEvent$ = merge(
        fromEvent(window, 'scroll', { passive: true }),
        fromEvent(window, 'resize', { passive: true }),
        of(0, animationFrameScheduler),
        this.update$$
      );

      runInZoneRootIfPresent(() => {
        this.triggerEvent$?.pipe(takeUntilDestroyed()).subscribe(() => {
          if (this.isDisabled) {
            return;
          }

          this.positionElements
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
            .forEach((positionElement: any) => {
              const host = _getHtmlElement(positionElement.target);
              const element = _getHtmlElement(positionElement.element);

              // an open element is positioned on every animation frame. When nothing its position is computed
              // from has changed it is in place already: positioning it again only writes the same classes and
              // styles, which calls every MutationObserver of the application back on every frame
              if (host && element) {
                const positionInputs = getPositionInputs(host, element, positionElement.attachment, this.options);
                if (this.positionedFrom.get(element) === positionInputs) {
                  return;
                }
                this.positionedFrom.set(element, positionInputs);
              }

              positionElements(
                host,
                element,
                positionElement.attachment,
                positionElement.appendToBody,
                this.options,
                rendererFactory.createRenderer(null, null)
              );
            });
        });
      });
    }
  }

  position(options: PositioningOptions): void {
    this.addPositionElement(options);
  }

  get event$(): Observable<number|Event|null>|undefined {
    return this.triggerEvent$;
  }

  disable(): void {
    this.isDisabled = true;
  }

  enable(): void {
    this.isDisabled = false;
  }

  addPositionElement(options: PositioningOptions): void {
    const element = _getHtmlElement(options.element);
    if (element) {
      this.positionedFrom.delete(element);
    }
    this.positionElements.set(element, options);
  }

  calcPosition(): void {
    this.update$$.next(null);
  }

  deletePositionElement(elRef: ElementRef): void {
    this.positionElements.delete(_getHtmlElement(elRef));
  }

  setOptions(options: Options) {
    this.options = options;
  }
}

/**
 * Everything the position of an element is computed from, as a string to compare two animation frames with:
 * the placement asked for, the boxes of the host, of the element and of what bounds them, the scroll position
 * and the sizes of the window and of the document
 */
function getPositionInputs(host: HTMLElement, element: HTMLElement, attachment?: string, options?: Options): string {
  const documentElement = element.ownerDocument.documentElement;
  const view = element.ownerDocument.defaultView;
  const boxes = [
    host,
    element.offsetParent,
    getScrollParent(getParentNode(host)),
    getScrollParent(getParentNode(element))
  ].map((box?: Element | null) => {
    const rect = box?.getBoundingClientRect();

    return [rect?.left, rect?.top, rect?.width, rect?.height];
  });

  return JSON.stringify([
    attachment,
    options,
    boxes,
    [element.offsetWidth, element.offsetHeight, element.style.cssText, element.className.trim().split(/\s+/)],
    [view?.innerWidth, view?.innerHeight, view?.pageXOffset, view?.pageYOffset],
    [documentElement.clientWidth, documentElement.clientHeight, documentElement.scrollWidth, documentElement.scrollHeight]
  ]);
}

function _getHtmlElement(element?: HTMLElement | ElementRef | string): HTMLElement | null {
  // it means that we got a selector
  if (typeof element === 'string') {
    return document.querySelector(element);
  }

  if (element instanceof ElementRef) {
    return element.nativeElement;
  }

  return element ?? null;
}
