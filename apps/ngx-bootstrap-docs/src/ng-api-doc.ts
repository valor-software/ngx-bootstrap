/* tslint:disable */
export const ngdoc: any = {
  AccordionPanelComponent: {
    fileName: 'src/accordion/accordion-group.component.ts',
    className: 'AccordionPanelComponent',
    description:
      '<h3 id="accordion-heading">Accordion heading</h3>\n<p>Instead of using <code>heading</code> attribute on the <code>accordion-group</code>, you can use\nan <code>accordion-heading</code> attribute on <code>any</code> element inside of a group that\nwill be used as group&#39;s header template.</p>\n',
    selector: 'accordion-group, accordion-panel',
    inputs: [
      {
        name: 'heading',
        defaultValue: "''",
        type: 'string',
        description:
          '<p>Clickable text in accordion&#39;s group header, check <code>accordion heading</code> below for using html in header</p>\n'
      },
      {
        name: 'isDisabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if <code>true</code> — disables accordion group</p>\n'
      },
      {
        name: 'isOpen',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Input to set initial open state</p>\n'
      },
      {
        name: 'panelClass',
        defaultValue: 'panel-default',
        type: 'string',
        description:
          '<p>Provides an ability to use Bootstrap&#39;s contextual panel classes\n(<code>panel-primary</code>, <code>panel-success</code>, <code>panel-info</code>, etc...).\nList of all available classes [available here]\n(<a href="https://getbootstrap.com/docs/3.3/components/#panels-alternatives" target="_blank" title="undefined">https://getbootstrap.com/docs/3.3/components/#panels-alternatives</a>)</p>\n'
      }
    ],
    outputs: [
      {
        name: 'isOpenChange',
        type: 'boolean',
        description: '<p>Emits when the opened state changes</p>\n'
      }
    ],
    properties: [
      {
        name: 'isAnimated',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>turn on/off animation</p>\n'
      },
      {
        name: 'isOpen',
        type: 'boolean',
        description: '<p>Is accordion group open or closed. This property supports two-way binding</p>\n'
      }
    ],
    methods: []
  },
  AccordionComponent: {
    fileName: 'src/accordion/accordion.component.ts',
    className: 'AccordionComponent',
    description:
      '<p>Displays collapsible content panels for presenting information in a limited amount of space.</p>\n',
    selector: 'accordion',
    inputs: [
      {
        name: 'closeOthers',
        type: 'boolean',
        description: '<p>if <code>true</code> expanding one item will close all others</p>\n'
      },
      {
        name: 'isAnimated',
        type: 'boolean',
        description: '<p>turn on/off animation</p>\n'
      }
    ],
    outputs: [],
    properties: [],
    methods: []
  },
  AccordionConfig: {
    fileName: 'src/accordion/accordion.config.ts',
    className: 'AccordionConfig',
    description: '<p>Configuration service, provides default values for the AccordionComponent.</p>\n',
    methods: [],
    properties: [
      {
        name: 'closeOthers',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Whether the other panels should be closed when a panel is opened</p>\n'
      },
      {
        name: 'isAnimated',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>turn on/off animation</p>\n'
      }
    ]
  },
  AlertComponent: {
    fileName: 'src/alert/alert.component.ts',
    className: 'AlertComponent',
    description: '',
    selector: 'alert,bs-alert',
    inputs: [
      {
        name: 'dismissible',
        type: 'boolean',
        description: '<p>If set, displays an inline &quot;Close&quot; button</p>\n'
      },
      {
        name: 'dismissOnTimeout',
        type: 'string | number | undefined',
        description: '<p>Number in milliseconds, after which alert will be closed</p>\n'
      },
      {
        name: 'isOpen',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>Is alert visible</p>\n'
      },
      {
        name: 'type',
        type: 'string',
        description:
          '<p>Alert type.\nProvides one of four bootstrap supported contextual classes:\n<code>success</code>, <code>info</code>, <code>warning</code> and <code>danger</code></p>\n'
      }
    ],
    outputs: [
      {
        name: 'onClose',
        type: 'AlertComponent',
        description:
          '<p>This event fires immediately after close instance method is called,\n$event is an instance of Alert component.</p>\n'
      },
      {
        name: 'onClosed',
        type: 'AlertComponent',
        description: '<p>This event fires when alert closed, $event is an instance of Alert component</p>\n'
      }
    ],
    properties: [],
    methods: [
      {
        name: 'close',
        description: '<p>Closes an alert by removing it from the DOM.</p>\n',
        args: [],
        returnType: 'void'
      }
    ]
  },
  AlertConfig: {
    fileName: 'src/alert/alert.config.ts',
    className: 'AlertConfig',
    description: '',
    methods: [],
    properties: [
      {
        name: 'dismissible',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>is alerts are dismissible by default</p>\n'
      },
      {
        name: 'dismissOnTimeout',
        defaultValue: 'undefined',
        type: 'number | undefined',
        description: '<p>default time before alert will dismiss</p>\n'
      },
      {
        name: 'type',
        defaultValue: 'warning',
        type: 'string',
        description: '<p>default alert type</p>\n'
      }
    ]
  },
  ButtonCheckboxDirective: {
    fileName: 'src/buttons/button-checkbox.directive.ts',
    className: 'ButtonCheckboxDirective',
    description: '<p>Add checkbox functionality to any element</p>\n',
    selector: '[btnCheckbox]',
    inputs: [
      {
        name: 'btnCheckboxFalse',
        defaultValue: 'false',
        type: 'AvailableValues',
        description: '<p>Falsy value, will be set to ngModel</p>\n'
      },
      {
        name: 'btnCheckboxTrue',
        defaultValue: 'true',
        type: 'AvailableValues',
        description: '<p>Truthy value, will be set to ngModel</p>\n'
      }
    ],
    outputs: [],
    properties: [],
    methods: []
  },
  ButtonRadioGroupDirective: {
    fileName: 'src/buttons/button-radio-group.directive.ts',
    className: 'ButtonRadioGroupDirective',
    description:
      '<p>A group of radio buttons.\nA value of a selected button is bound to a variable specified via ngModel.</p>\n',
    selector: '[btnRadioGroup]',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  ButtonRadioDirective: {
    fileName: 'src/buttons/button-radio.directive.ts',
    className: 'ButtonRadioDirective',
    description:
      '<p>Create radio buttons or groups of buttons.\nA value of a selected button is bound to a variable specified via ngModel.</p>\n',
    selector: '[btnRadio]',
    inputs: [
      {
        name: 'btnRadio',
        type: 'unknown',
        description: '<p>Radio button value, will be set to <code>ngModel</code></p>\n'
      },
      {
        name: 'disabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>If <code>true</code> — radio button is disabled</p>\n'
      },
      {
        name: 'uncheckable',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>If <code>true</code> — radio button can be unchecked</p>\n'
      },
      {
        name: 'value',
        defaultValue: 'undefined',
        type: 'unknown',
        description: '<p>Current value of radio component or group</p>\n'
      }
    ],
    outputs: [],
    properties: [],
    methods: []
  },
  CarouselComponent: {
    fileName: 'src/carousel/carousel.component.ts',
    className: 'CarouselComponent',
    description: '<p>Base element to create carousel</p>\n',
    selector: 'carousel',
    inputs: [
      {
        name: 'activeSlide',
        defaultValue: '0',
        type: 'number',
        description: '<p>Index of currently displayed slide(started for 0)</p>\n'
      },
      {
        name: 'indicatorsByChunk',
        type: 'boolean',
        description:
          '<p>If <code>true</code> - carousel indicators indicate slides chunks\nworks ONLY if singleSlideOffset = FALSE</p>\n'
      },
      {
        name: 'interval',
        type: 'number',
        description:
          '<p>Delay of item cycling in milliseconds. If false, carousel won&#39;t cycle\nautomatically.</p>\n'
      },
      {
        name: 'isAnimated',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Turn on/off animation. Animation doesn&#39;t work for multilist carousel</p>\n'
      },
      {
        name: 'itemsPerSlide',
        type: 'number',
        description: '<p>If value more then 1 — carousel works in multilist mode</p>\n'
      },
      {
        name: 'noPause',
        type: 'boolean',
        description: '<p>If <code>true</code> — will disable pausing on carousel mouse hover</p>\n'
      },
      {
        name: 'noWrap',
        type: 'boolean',
        description:
          '<p>If <code>true</code> — carousel will not cycle continuously and will have hard stops (prevent looping)</p>\n'
      },
      {
        name: 'pauseOnFocus',
        type: 'boolean',
        description: '<p>If <code>true</code> - autoplay will be stopped on focus</p>\n'
      },
      {
        name: 'showIndicators',
        type: 'boolean',
        description: '<p>If <code>true</code> — carousel-indicators are visible</p>\n'
      },
      {
        name: 'singleSlideOffset',
        type: 'boolean',
        description:
          '<p>If <code>true</code> — carousel shifts by one element. By default carousel shifts by number\nof visible elements (itemsPerSlide field)</p>\n'
      },
      {
        name: 'startFromIndex',
        defaultValue: '0',
        type: 'number',
        description: '<p>Index to start display slides from it</p>\n'
      }
    ],
    outputs: [
      {
        name: 'activeSlideChange',
        type: 'number',
        description:
          '<p>Will be emitted when active slide has been changed. Part of two-way-bindable [(activeSlide)] property</p>\n'
      },
      {
        name: 'slideRangeChange',
        type: 'void | number[]',
        description: '<p>Will be emitted when active slides has been changed in multilist mode</p>\n'
      }
    ],
    properties: [],
    methods: [
      {
        name: 'addSlide',
        description:
          '<p>Adds new slide. If this slide is first in collection - set it as active\nand starts auto changing</p>\n',
        args: [
          {
            name: 'slide',
            type: 'SlideComponent'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'removeSlide',
        description: '<p>Removes specified slide. If this slide is active - will roll to another\nslide</p>\n',
        args: [
          {
            name: 'slide',
            type: 'SlideComponent'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'nextSlide',
        description: '<p>Rolling to next slide</p>\n',
        args: [
          {
            name: 'force',
            type: 'boolean'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'previousSlide',
        description: '<p>Rolling to previous slide</p>\n',
        args: [
          {
            name: 'force',
            type: 'boolean'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'selectSlide',
        description: '<p>Rolling to specified slide</p>\n',
        args: [
          {
            name: 'index',
            type: 'number'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'play',
        description: '<p>Starts a auto changing of slides</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'pause',
        description: '<p>Stops a auto changing of slides</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'getCurrentSlideIndex',
        description: '<p>Finds and returns index of currently displayed slide</p>\n',
        args: [],
        returnType: 'number'
      },
      {
        name: 'isLast',
        description: '<p>Defines, whether the specified index is last in collection</p>\n',
        args: [
          {
            name: 'index',
            type: 'number'
          }
        ],
        returnType: 'boolean'
      },
      {
        name: 'isFirst',
        description: '<p>Defines, whether the specified index is first in collection</p>\n',
        args: [
          {
            name: 'index',
            type: 'number'
          }
        ],
        returnType: 'boolean'
      }
    ]
  },
  CarouselConfig: {
    fileName: 'src/carousel/carousel.config.ts',
    className: 'CarouselConfig',
    description: '',
    methods: [],
    properties: [
      {
        name: 'indicatorsByChunk',
        defaultValue: 'false',
        type: 'boolean',
        description:
          '<p>If <code>true</code> - carousel indicators indicate slides chunks works ONLY if singleSlideOffset = FALSE</p>\n'
      },
      {
        name: 'interval',
        defaultValue: '5000',
        type: 'number',
        description: '<p>Default interval of auto changing of slides</p>\n'
      },
      {
        name: 'itemsPerSlide',
        defaultValue: '1',
        type: 'number',
        description: '<p>If value more then 1 — carousel works in multilist mode</p>\n'
      },
      {
        name: 'noPause',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Is loop of auto changing of slides can be paused</p>\n'
      },
      {
        name: 'noWrap',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Is slides can wrap from the last to the first slide</p>\n'
      },
      {
        name: 'pauseOnFocus',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Slides can be paused on focus</p>\n'
      },
      {
        name: 'showIndicators',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>Show carousel-indicators</p>\n'
      },
      {
        name: 'singleSlideOffset',
        defaultValue: 'false',
        type: 'boolean',
        description:
          '<p>If <code>true</code> — carousel shifts by one element. By default carousel shifts by number\nof visible elements (itemsPerSlide field)</p>\n'
      }
    ]
  },
  SlideWithIndex: {
    fileName: 'src/carousel/models/index.ts',
    className: 'SlideWithIndex',
    description: '',
    methods: [],
    properties: []
  },
  IndexedSlideList: {
    fileName: 'src/carousel/models/index.ts',
    className: 'IndexedSlideList',
    description: '',
    methods: [],
    properties: []
  },
  SlideComponent: {
    fileName: 'src/carousel/slide.component.ts',
    className: 'SlideComponent',
    description: '',
    selector: 'slide',
    inputs: [
      {
        name: 'active',
        defaultValue: 'undefined',
        type: 'boolean | undefined',
        description: ''
      }
    ],
    outputs: [],
    properties: [
      {
        name: 'active',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Is current slide active</p>\n'
      },
      {
        name: 'addClass',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>Wraps element by appropriate CSS classes</p>\n'
      },
      {
        name: 'carousel',
        type: 'CarouselComponent',
        description: '<p>Link to Parent(container-collection) component</p>\n'
      }
    ],
    methods: []
  },
  DateParsingConfig: {
    fileName: 'src/chronos/create/parsing.types.ts',
    className: 'DateParsingConfig',
    description: '',
    methods: [],
    properties: [
      {
        name: '_a',
        type: 'DateArray | undefined',
        description: '<p>DateArray [year, month, date, .....]</p>\n'
      },
      {
        name: '_changeInProgress',
        type: 'boolean | undefined',
        description: '<p>used in set offset</p>\n'
      },
      {
        name: '_d',
        type: 'Date | undefined',
        description: '<p>date value</p>\n'
      },
      {
        name: '_f',
        type: 'string | string[] | undefined',
        description: '<p>date format</p>\n'
      },
      {
        name: '_i',
        type: 'DateInput | undefined',
        description: '<p>input to parse: could be string, number[], number, Date, object</p>\n'
      },
      {
        name: '_isPm',
        type: 'boolean | undefined',
        description: '<p>is PM</p>\n'
      },
      {
        name: '_isValid',
        type: 'boolean | undefined',
        description: '<p>is valid</p>\n'
      },
      {
        name: '_l',
        type: 'string | undefined',
        description: '<p>locale key, &#39;en&#39; by default</p>\n'
      },
      {
        name: '_locale',
        type: 'Locale | undefined',
        description: '<p>date locale obj</p>\n'
      },
      {
        name: '_meridiem',
        type: 'string | undefined',
        description: '<p>date meridiem</p>\n'
      },
      {
        name: '_nextDay',
        type: 'boolean | undefined',
        description: '<p>add one day to result at the end of parsing</p>\n'
      },
      {
        name: '_offset',
        type: 'number | undefined',
        description: '<p>utc time offset</p>\n'
      },
      {
        name: '_pf',
        type: 'DateParsingFlags | undefined',
        description: '<p>date parsing flags</p>\n'
      },
      {
        name: '_strict',
        type: 'boolean | undefined',
        description: '<p>use strict parse format</p>\n'
      },
      {
        name: '_tzm',
        type: 'number | undefined',
        description: '<p>time zone</p>\n'
      },
      {
        name: '_w',
        type: 'WeekParsing | undefined',
        description: '<p>week</p>\n'
      }
    ]
  },
  DateParsingFlags: {
    fileName: 'src/chronos/create/parsing.types.ts',
    className: 'DateParsingFlags',
    description: '',
    methods: [],
    properties: []
  },
  LocaleOptionsFormat: {
    fileName: 'src/chronos/locale/locale.class.ts',
    className: 'LocaleOptionsFormat',
    description: '',
    methods: [],
    properties: []
  },
  LocaleData: {
    fileName: 'src/chronos/locale/locale.class.ts',
    className: 'LocaleData',
    description: '',
    methods: [],
    properties: []
  },
  CalendarSpec: {
    fileName: 'src/chronos/moment/calendar.ts',
    className: 'CalendarSpec',
    description: '',
    methods: [],
    properties: []
  },
  MomentFn: {
    fileName: 'src/chronos/testing/chain.ts',
    className: 'MomentFn',
    description: '',
    methods: [],
    properties: []
  },
  MomentInputObject: {
    fileName: 'src/chronos/testing/chain.ts',
    className: 'MomentInputObject',
    description: '',
    methods: [],
    properties: []
  },
  TimeUnit: {
    fileName: 'src/chronos/types.ts',
    className: 'TimeUnit',
    description: '',
    methods: [],
    properties: []
  },
  DateFormatterOptions: {
    fileName: 'src/chronos/types.ts',
    className: 'DateFormatterOptions',
    description: '',
    methods: [],
    properties: []
  },
  DateObject: {
    fileName: 'src/chronos/types.ts',
    className: 'DateObject',
    description: '',
    methods: [],
    properties: []
  },
  WeekParsing: {
    fileName: 'src/chronos/types.ts',
    className: 'WeekParsing',
    description: '',
    methods: [],
    properties: []
  },
  CollapseDirective: {
    fileName: 'src/collapse/collapse.directive.ts',
    className: 'CollapseDirective',
    description: '',
    selector: '[collapse]',
    exportAs: 'bs-collapse',
    inputs: [
      {
        name: 'collapse',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>A flag indicating visibility of content (shown or hidden)</p>\n'
      },
      {
        name: 'display',
        defaultValue: 'block',
        type: 'string',
        description: ''
      },
      {
        name: 'isAnimated',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>turn on/off animation</p>\n'
      }
    ],
    outputs: [
      {
        name: 'collapsed',
        type: 'CollapseDirective',
        description: '<p>This event fires as soon as content collapses</p>\n'
      },
      {
        name: 'collapses',
        type: 'CollapseDirective',
        description: '<p>This event fires when collapsing is started</p>\n'
      },
      {
        name: 'expanded',
        type: 'CollapseDirective',
        description: '<p>This event fires as soon as content becomes visible</p>\n'
      },
      {
        name: 'expands',
        type: 'CollapseDirective',
        description: '<p>This event fires when expansion is started</p>\n'
      }
    ],
    properties: [],
    methods: [
      {
        name: 'toggle',
        description: '<p>allows to manually toggle content visibility</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'hide',
        description: '<p>allows to manually hide content</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'show',
        description: '<p>allows to manually show collapsed content</p>\n',
        args: [],
        returnType: 'void'
      }
    ]
  },
  ComponentLoaderFactory: {
    fileName: 'src/component-loader/component-loader.factory.ts',
    className: 'ComponentLoaderFactory',
    description: '',
    methods: [],
    properties: []
  },
  ListenOptions: {
    fileName: 'src/utils/triggers.ts',
    className: 'ListenOptions',
    description: '',
    methods: [],
    properties: []
  },
  BsDatepickerInlineDirective: {
    fileName: 'src/datepicker/bs-datepicker-inline.component.ts',
    className: 'BsDatepickerInlineDirective',
    description: '',
    selector: 'bs-datepicker-inline',
    exportAs: 'bsDatepickerInline',
    inputs: [
      {
        name: 'bsConfig',
        type: 'Partial<BsDatepickerInlineConfig> | undefined',
        description: '<p>Config object for datepicker</p>\n'
      },
      {
        name: 'bsValue',
        type: 'Date | undefined',
        description: '<p>Initial value of datepicker</p>\n'
      },
      {
        name: 'dateCustomClasses',
        type: 'DatepickerDateCustomClasses[] | undefined',
        description: '<p>Date custom classes</p>\n'
      },
      {
        name: 'datesDisabled',
        type: 'Date[] | undefined',
        description: '<p>Enable specific dates</p>\n'
      },
      {
        name: 'datesEnabled',
        type: 'Date[] | undefined',
        description: '<p>Disable specific dates</p>\n'
      },
      {
        name: 'dateTooltipTexts',
        type: 'DatepickerDateTooltipText[] | undefined',
        description: '<p>Date tooltip text</p>\n'
      },
      {
        name: 'isDisabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Indicates whether datepicker is enabled or not</p>\n'
      },
      {
        name: 'maxDate',
        type: 'Date | undefined',
        description: '<p>Maximum date which is available for selection</p>\n'
      },
      {
        name: 'minDate',
        type: 'Date | undefined',
        description: '<p>Minimum date which is available for selection</p>\n'
      }
    ],
    outputs: [
      {
        name: 'bsValueChange',
        description: '<p>Emits when datepicker value has been changed</p>\n'
      }
    ],
    properties: [],
    methods: [
      {
        name: 'setConfig',
        description: '<p>Set config for datepicker</p>\n',
        args: [],
        returnType: 'void'
      }
    ]
  },
  BsDatepickerInlineConfig: {
    fileName: 'src/datepicker/bs-datepicker-inline.config.ts',
    className: 'BsDatepickerInlineConfig',
    description: '',
    methods: [],
    properties: [
      {
        name: 'adaptivePosition',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>sets use adaptive position</p>\n'
      },
      {
        name: 'allowedPositions',
        type: 'string[]',
        description: '<p>Set allowed positions of container.</p>\n'
      },
      {
        name: 'clearButtonLabel',
        defaultValue: 'Clear',
        type: 'string',
        description: '<p>Label for &#39;clear&#39; button</p>\n'
      },
      {
        name: 'clearPosition',
        defaultValue: 'right',
        type: 'string',
        description: '<p>Positioning of &#39;clear&#39; button</p>\n'
      },
      {
        name: 'containerClass',
        defaultValue: 'theme-green',
        type: 'string',
        description:
          '<p>CSS class which will be applied to datepicker container,\nusually used to set color theme</p>\n'
      },
      {
        name: 'customRangeButtonLabel',
        defaultValue: 'Custom Range',
        type: 'string',
        description: '<p>Label for &#39;custom range&#39; button</p>\n'
      },
      {
        name: 'customTodayClass',
        type: 'string | undefined',
        description: '<p>Add class to current day</p>\n'
      },
      {
        name: 'dateCustomClasses',
        type: 'DatepickerDateCustomClasses[] | undefined',
        description: '<p>Default date custom classes for all date/range pickers</p>\n'
      },
      {
        name: 'datesDisabled',
        type: 'Date[] | undefined',
        description: '<p>Disable specific dates</p>\n'
      },
      {
        name: 'datesEnabled',
        type: 'Date[] | undefined',
        description: '<p>Enable specific dates</p>\n'
      },
      {
        name: 'dateTooltipTexts',
        type: 'DatepickerDateTooltipText[] | undefined',
        description: '<p>Default tooltip text for all date/range pickers</p>\n'
      },
      {
        name: 'daysDisabled',
        type: 'number[] | undefined',
        description: '<p>Disable specific days, e.g. [0,6] will disable all Saturdays and Sundays</p>\n'
      },
      {
        name: 'displayOneMonthRange',
        type: 'boolean | undefined',
        description:
          '<p>Show one months for special cases (only for dateRangePicker)</p>\n<ol>\n<li>maxDate is equal to today&#39;s date</li>\n<li>minDate&#39;s month is equal to maxDate&#39;s month</li>\n</ol>\n'
      },
      {
        name: 'initCurrentTime',
        type: 'boolean | undefined',
        description: '<p>Set current hours, minutes, seconds and milliseconds for bsValue</p>\n'
      },
      {
        name: 'isAnimated',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>turn on/off animation</p>\n'
      },
      {
        name: 'keepDatepickerOpened',
        defaultValue: 'false',
        type: 'boolean',
        description:
          '<p>Set rule for datepicker closing. If value is true datepicker closes only if date is changed, if user changes only time datepicker doesn&#39;t close. It is available only if property withTimepicker is set true</p>\n'
      },
      {
        name: 'keepDatesOutOfRules',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Allows keep invalid dates in range. Can be used with minDate, maxDate</p>\n'
      },
      {
        name: 'maxDate',
        type: 'Date | undefined',
        description: '<p>Default max date for all date/range pickers</p>\n'
      },
      {
        name: 'maxDateRange',
        type: 'number | undefined',
        description: '<p>Max Date Range in days</p>\n'
      },
      {
        name: 'minDate',
        type: 'Date | undefined',
        description: '<p>Default min date for all date/range pickers</p>\n'
      },
      {
        name: 'minMode',
        type: 'BsDatepickerViewMode | undefined',
        description: '<p>Default mode for all date pickers</p>\n'
      },
      {
        name: 'preventChangeToNextMonth',
        type: 'boolean | undefined',
        description:
          '<p>Prevents change to next month for right calendar in two calendars view (dateRangePicker only)</p>\n'
      },
      {
        name: 'rangeInputFormat',
        defaultValue: 'L',
        type: 'string',
        description: '<p>Date format for date range input field</p>\n'
      },
      {
        name: 'ranges',
        type: 'BsCustomDates[] | undefined',
        description: '<p>Predefined ranges</p>\n'
      },
      {
        name: 'returnFocusToInput',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>If true, returns focus to the datepicker / daterangepicker input after date selection</p>\n'
      },
      {
        name: 'selectFromOtherMonth',
        type: 'boolean | undefined',
        description: '<p>Makes dates from other months active</p>\n'
      },
      {
        name: 'selectWeek',
        type: 'boolean | undefined',
        description: '<p>Allows select first date of the week by click on week number</p>\n'
      },
      {
        name: 'selectWeekDateRange',
        type: 'boolean | undefined',
        description:
          '<p>Allows select daterange as first and last day of week by click on week number (dateRangePicker only)</p>\n'
      },
      {
        name: 'showClearButton',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows clear button</p>\n'
      },
      {
        name: 'showPreviousMonth',
        type: 'boolean | undefined',
        description: '<p>Shows previous and current month, instead of current and next (dateRangePicker only)</p>\n'
      },
      {
        name: 'showTodayButton',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows &#39;today&#39; button</p>\n'
      },
      {
        name: 'showWeekNumbers',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>Allows to hide week numbers in datepicker</p>\n'
      },
      {
        name: 'startView',
        defaultValue: 'day',
        type: 'BsDatepickerViewMode',
        description: '<p>The view that the datepicker should start in</p>\n'
      },
      {
        name: 'todayButtonLabel',
        defaultValue: 'Today',
        type: 'string',
        description: '<p>Label for &#39;today&#39; button</p>\n'
      },
      {
        name: 'todayPosition',
        defaultValue: 'center',
        type: 'string',
        description: '<p>Positioning of &#39;today&#39; button</p>\n'
      },
      {
        name: 'useUtc',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>sets use UTC date time format</p>\n'
      },
      {
        name: 'withTimepicker',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows timepicker under datepicker</p>\n'
      }
    ]
  },
  BsDatepickerInputDirective: {
    fileName: 'src/datepicker/bs-datepicker-input.directive.ts',
    className: 'BsDatepickerInputDirective',
    description: '',
    selector: 'input[bsDatepicker]',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  BsDatepickerDirective: {
    fileName: 'src/datepicker/bs-datepicker.component.ts',
    className: 'BsDatepickerDirective',
    description: '',
    selector: '[bsDatepicker]',
    exportAs: 'bsDatepicker',
    inputs: [
      {
        name: 'bsConfig',
        type: 'Partial<BsDatepickerConfig> | undefined',
        description: '<p>Config object for datepicker</p>\n'
      },
      {
        name: 'bsValue',
        type: 'Date | undefined',
        description: '<p>Initial value of datepicker</p>\n'
      },
      {
        name: 'container',
        defaultValue: 'body',
        type: 'string',
        description: '<p>A selector specifying the element the datepicker should be appended to.</p>\n'
      },
      {
        name: 'dateCustomClasses',
        type: 'DatepickerDateCustomClasses[] | undefined',
        description: '<p>Date custom classes</p>\n'
      },
      {
        name: 'datesDisabled',
        type: 'Date[] | undefined',
        description: '<p>Disable specific dates</p>\n'
      },
      {
        name: 'datesEnabled',
        type: 'Date[] | undefined',
        description: '<p>Enable specific dates</p>\n'
      },
      {
        name: 'dateTooltipTexts',
        type: 'DatepickerDateTooltipText[] | undefined',
        description: '<p>Date tooltip text</p>\n'
      },
      {
        name: 'daysDisabled',
        type: 'number[] | undefined',
        description: '<p>Disable Certain days in the week</p>\n'
      },
      {
        name: 'ignoreMinMaxErrors',
        type: 'boolean | undefined',
        description: '<p>Ignore validation errors when you reset to minDate or maxDate</p>\n'
      },
      {
        name: 'isDisabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Indicates whether datepicker&#39;s content is enabled or not</p>\n'
      },
      {
        name: 'isOpen',
        type: 'boolean',
        description: '<p>Returns whether or not the datepicker is currently being shown</p>\n'
      },
      {
        name: 'maxDate',
        type: 'Date | undefined',
        description: '<p>Maximum date which is available for selection</p>\n'
      },
      {
        name: 'minDate',
        type: 'Date | undefined',
        description: '<p>Minimum date which is available for selection</p>\n'
      },
      {
        name: 'minMode',
        type: 'BsDatepickerViewMode | undefined',
        description: '<p>Minimum view mode : day, month, or year</p>\n'
      },
      {
        name: 'outsideClick',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>Close datepicker on outside click</p>\n'
      },
      {
        name: 'outsideEsc',
        defaultValue: 'true',
        type: 'boolean',
        description: ''
      },
      {
        name: 'placement',
        defaultValue: 'bottom',
        type: '"right" | "top" | "bottom" | "left"',
        description:
          '<p>Placement of a datepicker. Accepts: &quot;top&quot;, &quot;bottom&quot;, &quot;left&quot;, &quot;right&quot;</p>\n'
      },
      {
        name: 'triggers',
        defaultValue: 'click',
        type: 'string',
        description: '<p>Specifies events that should trigger. Supports a space separated list of\nevent names.</p>\n'
      }
    ],
    outputs: [
      {
        name: 'bsValueChange',
        description: '<p>Emits when datepicker value has been changed</p>\n'
      },
      {
        name: 'onHidden',
        description: '<p>Emits an event when the datepicker is hidden</p>\n'
      },
      {
        name: 'onShown',
        description: '<p>Emits an event when the datepicker is shown</p>\n'
      }
    ],
    properties: [],
    methods: [
      {
        name: 'show',
        description:
          '<p>Opens an element’s datepicker. This is considered a “manual” triggering of\nthe datepicker.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'hide',
        description:
          '<p>Closes an element’s datepicker. This is considered a “manual” triggering of\nthe datepicker.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'toggle',
        description:
          '<p>Toggles an element’s datepicker. This is considered a “manual” triggering\nof the datepicker.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'setConfig',
        description: '<p>Set config for datepicker</p>\n',
        args: [],
        returnType: 'void'
      }
    ]
  },
  BsDatepickerConfig: {
    fileName: 'src/datepicker/bs-datepicker.config.ts',
    className: 'BsDatepickerConfig',
    description:
      '<p>For date range picker there are <code>BsDaterangepickerConfig</code> which inherits all properties,\nexcept <code>displayMonths</code>, for range picker it default to <code>2</code></p>\n',
    methods: [],
    properties: [
      {
        name: 'adaptivePosition',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>sets use adaptive position</p>\n'
      },
      {
        name: 'allowedPositions',
        type: 'string[]',
        description: '<p>Set allowed positions of container.</p>\n'
      },
      {
        name: 'clearButtonLabel',
        defaultValue: 'Clear',
        type: 'string',
        description: '<p>Label for &#39;clear&#39; button</p>\n'
      },
      {
        name: 'clearPosition',
        defaultValue: 'right',
        type: 'string',
        description: '<p>Positioning of &#39;clear&#39; button</p>\n'
      },
      {
        name: 'containerClass',
        defaultValue: 'theme-green',
        type: 'string',
        description:
          '<p>CSS class which will be applied to datepicker container,\nusually used to set color theme</p>\n'
      },
      {
        name: 'customRangeButtonLabel',
        defaultValue: 'Custom Range',
        type: 'string',
        description: '<p>Label for &#39;custom range&#39; button</p>\n'
      },
      {
        name: 'customTodayClass',
        type: 'string | undefined',
        description: '<p>Add class to current day</p>\n'
      },
      {
        name: 'dateCustomClasses',
        type: 'DatepickerDateCustomClasses[] | undefined',
        description: '<p>Default date custom classes for all date/range pickers</p>\n'
      },
      {
        name: 'datesDisabled',
        type: 'Date[] | undefined',
        description: '<p>Disable specific dates</p>\n'
      },
      {
        name: 'datesEnabled',
        type: 'Date[] | undefined',
        description: '<p>Enable specific dates</p>\n'
      },
      {
        name: 'dateTooltipTexts',
        type: 'DatepickerDateTooltipText[] | undefined',
        description: '<p>Default tooltip text for all date/range pickers</p>\n'
      },
      {
        name: 'daysDisabled',
        type: 'number[] | undefined',
        description: '<p>Disable specific days, e.g. [0,6] will disable all Saturdays and Sundays</p>\n'
      },
      {
        name: 'displayOneMonthRange',
        type: 'boolean | undefined',
        description:
          '<p>Show one months for special cases (only for dateRangePicker)</p>\n<ol>\n<li>maxDate is equal to today&#39;s date</li>\n<li>minDate&#39;s month is equal to maxDate&#39;s month</li>\n</ol>\n'
      },
      {
        name: 'initCurrentTime',
        type: 'boolean | undefined',
        description: '<p>Set current hours, minutes, seconds and milliseconds for bsValue</p>\n'
      },
      {
        name: 'isAnimated',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>turn on/off animation</p>\n'
      },
      {
        name: 'keepDatepickerOpened',
        defaultValue: 'false',
        type: 'boolean',
        description:
          '<p>Set rule for datepicker closing. If value is true datepicker closes only if date is changed, if user changes only time datepicker doesn&#39;t close. It is available only if property withTimepicker is set true</p>\n'
      },
      {
        name: 'keepDatesOutOfRules',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Allows keep invalid dates in range. Can be used with minDate, maxDate</p>\n'
      },
      {
        name: 'maxDate',
        type: 'Date | undefined',
        description: '<p>Default max date for all date/range pickers</p>\n'
      },
      {
        name: 'maxDateRange',
        type: 'number | undefined',
        description: '<p>Max Date Range in days</p>\n'
      },
      {
        name: 'minDate',
        type: 'Date | undefined',
        description: '<p>Default min date for all date/range pickers</p>\n'
      },
      {
        name: 'minMode',
        type: 'BsDatepickerViewMode | undefined',
        description: '<p>Default mode for all date pickers</p>\n'
      },
      {
        name: 'preventChangeToNextMonth',
        type: 'boolean | undefined',
        description:
          '<p>Prevents change to next month for right calendar in two calendars view (dateRangePicker only)</p>\n'
      },
      {
        name: 'rangeInputFormat',
        defaultValue: 'L',
        type: 'string',
        description: '<p>Date format for date range input field</p>\n'
      },
      {
        name: 'ranges',
        type: 'BsCustomDates[] | undefined',
        description: '<p>Predefined ranges</p>\n'
      },
      {
        name: 'returnFocusToInput',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>If true, returns focus to the datepicker / daterangepicker input after date selection</p>\n'
      },
      {
        name: 'selectFromOtherMonth',
        type: 'boolean | undefined',
        description: '<p>Makes dates from other months active</p>\n'
      },
      {
        name: 'selectWeek',
        type: 'boolean | undefined',
        description: '<p>Allows select first date of the week by click on week number</p>\n'
      },
      {
        name: 'selectWeekDateRange',
        type: 'boolean | undefined',
        description:
          '<p>Allows select daterange as first and last day of week by click on week number (dateRangePicker only)</p>\n'
      },
      {
        name: 'showClearButton',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows clear button</p>\n'
      },
      {
        name: 'showPreviousMonth',
        type: 'boolean | undefined',
        description: '<p>Shows previous and current month, instead of current and next (dateRangePicker only)</p>\n'
      },
      {
        name: 'showTodayButton',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows &#39;today&#39; button</p>\n'
      },
      {
        name: 'showWeekNumbers',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>Allows to hide week numbers in datepicker</p>\n'
      },
      {
        name: 'startView',
        defaultValue: 'day',
        type: 'BsDatepickerViewMode',
        description: '<p>The view that the datepicker should start in</p>\n'
      },
      {
        name: 'todayButtonLabel',
        defaultValue: 'Today',
        type: 'string',
        description: '<p>Label for &#39;today&#39; button</p>\n'
      },
      {
        name: 'todayPosition',
        defaultValue: 'center',
        type: 'string',
        description: '<p>Positioning of &#39;today&#39; button</p>\n'
      },
      {
        name: 'unlinkedCalendars',
        defaultValue: 'false',
        type: 'boolean | undefined',
        description:
          '<p>Allow independent calendar navigation in a date range picker. Calendars are linked by default.</p>\n'
      },
      {
        name: 'useUtc',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>sets use UTC date time format</p>\n'
      },
      {
        name: 'withTimepicker',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows timepicker under datepicker</p>\n'
      }
    ]
  },
  BsDaterangepickerInlineDirective: {
    fileName: 'src/datepicker/bs-daterangepicker-inline.component.ts',
    className: 'BsDaterangepickerInlineDirective',
    description: '',
    selector: 'bs-daterangepicker-inline',
    exportAs: 'bsDaterangepickerInline',
    inputs: [
      {
        name: 'bsConfig',
        type: 'Partial<BsDaterangepickerInlineConfig> | undefined',
        description: '<p>Config object for datepicker</p>\n'
      },
      {
        name: 'bsValue',
        type: '(Date | undefined)[] | undefined',
        description: '<p>Initial value of datepicker</p>\n'
      },
      {
        name: 'dateCustomClasses',
        type: 'DatepickerDateCustomClasses[] | undefined',
        description: '<p>Date custom classes</p>\n'
      },
      {
        name: 'datesDisabled',
        type: 'Date[] | undefined',
        description: '<p>Disable specific dates</p>\n'
      },
      {
        name: 'datesEnabled',
        type: 'Date[] | undefined',
        description: '<p>Disable specific dates</p>\n'
      },
      {
        name: 'daysDisabled',
        type: 'number[] | undefined',
        description: '<p>Disable specific days, e.g. [0,6] will disable all Saturdays and Sundays</p>\n'
      },
      {
        name: 'isDisabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Indicates whether datepicker is enabled or not</p>\n'
      },
      {
        name: 'maxDate',
        type: 'Date | undefined',
        description: '<p>Maximum date which is available for selection</p>\n'
      },
      {
        name: 'minDate',
        type: 'Date | undefined',
        description: '<p>Minimum date which is available for selection</p>\n'
      }
    ],
    outputs: [
      {
        name: 'bsValueChange',
        description: '<p>Emits when daterangepicker value has been changed</p>\n'
      }
    ],
    properties: [],
    methods: [
      {
        name: 'setConfig',
        description: '<p>Set config for datepicker</p>\n',
        args: [],
        returnType: 'void'
      }
    ]
  },
  BsDaterangepickerInlineConfig: {
    fileName: 'src/datepicker/bs-daterangepicker-inline.config.ts',
    className: 'BsDaterangepickerInlineConfig',
    description: '',
    methods: [],
    properties: [
      {
        name: 'adaptivePosition',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>sets use adaptive position</p>\n'
      },
      {
        name: 'allowedPositions',
        type: 'string[]',
        description: '<p>Set allowed positions of container.</p>\n'
      },
      {
        name: 'clearButtonLabel',
        defaultValue: 'Clear',
        type: 'string',
        description: '<p>Label for &#39;clear&#39; button</p>\n'
      },
      {
        name: 'clearPosition',
        defaultValue: 'right',
        type: 'string',
        description: '<p>Positioning of &#39;clear&#39; button</p>\n'
      },
      {
        name: 'containerClass',
        defaultValue: 'theme-green',
        type: 'string',
        description:
          '<p>CSS class which will be applied to datepicker container,\nusually used to set color theme</p>\n'
      },
      {
        name: 'customRangeButtonLabel',
        defaultValue: 'Custom Range',
        type: 'string',
        description: '<p>Label for &#39;custom range&#39; button</p>\n'
      },
      {
        name: 'customTodayClass',
        type: 'string | undefined',
        description: '<p>Add class to current day</p>\n'
      },
      {
        name: 'dateCustomClasses',
        type: 'DatepickerDateCustomClasses[] | undefined',
        description: '<p>Default date custom classes for all date/range pickers</p>\n'
      },
      {
        name: 'datesDisabled',
        type: 'Date[] | undefined',
        description: '<p>Disable specific dates</p>\n'
      },
      {
        name: 'datesEnabled',
        type: 'Date[] | undefined',
        description: '<p>Enable specific dates</p>\n'
      },
      {
        name: 'dateTooltipTexts',
        type: 'DatepickerDateTooltipText[] | undefined',
        description: '<p>Default tooltip text for all date/range pickers</p>\n'
      },
      {
        name: 'daysDisabled',
        type: 'number[] | undefined',
        description: '<p>Disable specific days, e.g. [0,6] will disable all Saturdays and Sundays</p>\n'
      },
      {
        name: 'displayOneMonthRange',
        type: 'boolean | undefined',
        description:
          '<p>Show one months for special cases (only for dateRangePicker)</p>\n<ol>\n<li>maxDate is equal to today&#39;s date</li>\n<li>minDate&#39;s month is equal to maxDate&#39;s month</li>\n</ol>\n'
      },
      {
        name: 'initCurrentTime',
        type: 'boolean | undefined',
        description: '<p>Set current hours, minutes, seconds and milliseconds for bsValue</p>\n'
      },
      {
        name: 'isAnimated',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>turn on/off animation</p>\n'
      },
      {
        name: 'keepDatepickerOpened',
        defaultValue: 'false',
        type: 'boolean',
        description:
          '<p>Set rule for datepicker closing. If value is true datepicker closes only if date is changed, if user changes only time datepicker doesn&#39;t close. It is available only if property withTimepicker is set true</p>\n'
      },
      {
        name: 'keepDatesOutOfRules',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Allows keep invalid dates in range. Can be used with minDate, maxDate</p>\n'
      },
      {
        name: 'maxDate',
        type: 'Date | undefined',
        description: '<p>Default max date for all date/range pickers</p>\n'
      },
      {
        name: 'maxDateRange',
        type: 'number | undefined',
        description: '<p>Max Date Range in days</p>\n'
      },
      {
        name: 'minDate',
        type: 'Date | undefined',
        description: '<p>Default min date for all date/range pickers</p>\n'
      },
      {
        name: 'minMode',
        type: 'BsDatepickerViewMode | undefined',
        description: '<p>Default mode for all date pickers</p>\n'
      },
      {
        name: 'preventChangeToNextMonth',
        type: 'boolean | undefined',
        description:
          '<p>Prevents change to next month for right calendar in two calendars view (dateRangePicker only)</p>\n'
      },
      {
        name: 'rangeInputFormat',
        defaultValue: 'L',
        type: 'string',
        description: '<p>Date format for date range input field</p>\n'
      },
      {
        name: 'ranges',
        type: 'BsCustomDates[] | undefined',
        description: '<p>Predefined ranges</p>\n'
      },
      {
        name: 'returnFocusToInput',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>If true, returns focus to the datepicker / daterangepicker input after date selection</p>\n'
      },
      {
        name: 'selectFromOtherMonth',
        type: 'boolean | undefined',
        description: '<p>Makes dates from other months active</p>\n'
      },
      {
        name: 'selectWeek',
        type: 'boolean | undefined',
        description: '<p>Allows select first date of the week by click on week number</p>\n'
      },
      {
        name: 'selectWeekDateRange',
        type: 'boolean | undefined',
        description:
          '<p>Allows select daterange as first and last day of week by click on week number (dateRangePicker only)</p>\n'
      },
      {
        name: 'showClearButton',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows clear button</p>\n'
      },
      {
        name: 'showPreviousMonth',
        type: 'boolean | undefined',
        description: '<p>Shows previous and current month, instead of current and next (dateRangePicker only)</p>\n'
      },
      {
        name: 'showTodayButton',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows &#39;today&#39; button</p>\n'
      },
      {
        name: 'showWeekNumbers',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>Allows to hide week numbers in datepicker</p>\n'
      },
      {
        name: 'startView',
        defaultValue: 'day',
        type: 'BsDatepickerViewMode',
        description: '<p>The view that the datepicker should start in</p>\n'
      },
      {
        name: 'todayButtonLabel',
        defaultValue: 'Today',
        type: 'string',
        description: '<p>Label for &#39;today&#39; button</p>\n'
      },
      {
        name: 'todayPosition',
        defaultValue: 'center',
        type: 'string',
        description: '<p>Positioning of &#39;today&#39; button</p>\n'
      },
      {
        name: 'useUtc',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>sets use UTC date time format</p>\n'
      },
      {
        name: 'withTimepicker',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows timepicker under datepicker</p>\n'
      }
    ]
  },
  BsDaterangepickerInputDirective: {
    fileName: 'src/datepicker/bs-daterangepicker-input.directive.ts',
    className: 'BsDaterangepickerInputDirective',
    description: '',
    selector: 'input[bsDaterangepicker]',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  BsDaterangepickerDirective: {
    fileName: 'src/datepicker/bs-daterangepicker.component.ts',
    className: 'BsDaterangepickerDirective',
    description: '',
    selector: '[bsDaterangepicker]',
    exportAs: 'bsDaterangepicker',
    inputs: [
      {
        name: 'bsConfig',
        type: 'Partial<BsDaterangepickerConfig> | undefined',
        description: '<p>Config object for daterangepicker</p>\n'
      },
      {
        name: 'bsValue',
        type: '(Date | undefined)[] | undefined',
        description: '<p>Initial value of daterangepicker</p>\n'
      },
      {
        name: 'container',
        defaultValue: 'body',
        type: 'string',
        description: '<p>A selector specifying the element the daterangepicker should be appended to.</p>\n'
      },
      {
        name: 'dateCustomClasses',
        type: 'DatepickerDateCustomClasses[] | undefined',
        description: '<p>Date custom classes</p>\n'
      },
      {
        name: 'datesDisabled',
        type: 'Date[] | undefined',
        description: '<p>Disable specific dates</p>\n'
      },
      {
        name: 'datesEnabled',
        type: 'Date[] | undefined',
        description: '<p>Enable specific dates</p>\n'
      },
      {
        name: 'daysDisabled',
        type: 'number[] | undefined',
        description: '<p>Disable specific days, e.g. [0,6] will disable all Saturdays and Sundays</p>\n'
      },
      {
        name: 'isDisabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Indicates whether daterangepicker&#39;s content is enabled or not</p>\n'
      },
      {
        name: 'isOpen',
        type: 'boolean',
        description: '<p>Returns whether or not the daterangepicker is currently being shown</p>\n'
      },
      {
        name: 'maxDate',
        type: 'Date | undefined',
        description: '<p>Maximum date which is available for selection</p>\n'
      },
      {
        name: 'minDate',
        type: 'Date | undefined',
        description: '<p>Minimum date which is available for selection</p>\n'
      },
      {
        name: 'outsideClick',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>Close daterangepicker on outside click</p>\n'
      },
      {
        name: 'outsideEsc',
        defaultValue: 'true',
        type: 'boolean',
        description: ''
      },
      {
        name: 'placement',
        defaultValue: 'bottom',
        type: '"right" | "top" | "bottom" | "left"',
        description:
          '<p>Placement of a daterangepicker. Accepts: &quot;top&quot;, &quot;bottom&quot;, &quot;left&quot;, &quot;right&quot;</p>\n'
      },
      {
        name: 'triggers',
        defaultValue: 'click',
        type: 'string',
        description: '<p>Specifies events that should trigger. Supports a space separated list of\nevent names.</p>\n'
      }
    ],
    outputs: [
      {
        name: 'bsValueChange',
        description: '<p>Emits when daterangepicker value has been changed</p>\n'
      },
      {
        name: 'onHidden',
        description: '<p>Emits an event when the daterangepicker is hidden</p>\n'
      },
      {
        name: 'onShown',
        description: '<p>Emits an event when the daterangepicker is shown</p>\n'
      }
    ],
    properties: [],
    methods: [
      {
        name: 'show',
        description:
          '<p>Opens an element’s datepicker. This is considered a “manual” triggering of\nthe datepicker.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'setConfig',
        description: '<p>Set config for daterangepicker</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'hide',
        description:
          '<p>Closes an element’s datepicker. This is considered a “manual” triggering of\nthe datepicker.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'toggle',
        description:
          '<p>Toggles an element’s datepicker. This is considered a “manual” triggering\nof the datepicker.</p>\n',
        args: [],
        returnType: 'void'
      }
    ]
  },
  BsDaterangepickerConfig: {
    fileName: 'src/datepicker/bs-daterangepicker.config.ts',
    className: 'BsDaterangepickerConfig',
    description: '',
    methods: [],
    properties: [
      {
        name: 'adaptivePosition',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>sets use adaptive position</p>\n'
      },
      {
        name: 'allowedPositions',
        type: 'string[]',
        description: '<p>Set allowed positions of container.</p>\n'
      },
      {
        name: 'clearButtonLabel',
        defaultValue: 'Clear',
        type: 'string',
        description: '<p>Label for &#39;clear&#39; button</p>\n'
      },
      {
        name: 'clearPosition',
        defaultValue: 'right',
        type: 'string',
        description: '<p>Positioning of &#39;clear&#39; button</p>\n'
      },
      {
        name: 'containerClass',
        defaultValue: 'theme-green',
        type: 'string',
        description:
          '<p>CSS class which will be applied to datepicker container,\nusually used to set color theme</p>\n'
      },
      {
        name: 'customRangeButtonLabel',
        defaultValue: 'Custom Range',
        type: 'string',
        description: '<p>Label for &#39;custom range&#39; button</p>\n'
      },
      {
        name: 'customTodayClass',
        type: 'string | undefined',
        description: '<p>Add class to current day</p>\n'
      },
      {
        name: 'dateCustomClasses',
        type: 'DatepickerDateCustomClasses[] | undefined',
        description: '<p>Default date custom classes for all date/range pickers</p>\n'
      },
      {
        name: 'datesDisabled',
        type: 'Date[] | undefined',
        description: '<p>Disable specific dates</p>\n'
      },
      {
        name: 'datesEnabled',
        type: 'Date[] | undefined',
        description: '<p>Enable specific dates</p>\n'
      },
      {
        name: 'dateTooltipTexts',
        type: 'DatepickerDateTooltipText[] | undefined',
        description: '<p>Default tooltip text for all date/range pickers</p>\n'
      },
      {
        name: 'daysDisabled',
        type: 'number[] | undefined',
        description: '<p>Disable specific days, e.g. [0,6] will disable all Saturdays and Sundays</p>\n'
      },
      {
        name: 'displayOneMonthRange',
        type: 'boolean | undefined',
        description:
          '<p>Show one months for special cases (only for dateRangePicker)</p>\n<ol>\n<li>maxDate is equal to today&#39;s date</li>\n<li>minDate&#39;s month is equal to maxDate&#39;s month</li>\n</ol>\n'
      },
      {
        name: 'initCurrentTime',
        type: 'boolean | undefined',
        description: '<p>Set current hours, minutes, seconds and milliseconds for bsValue</p>\n'
      },
      {
        name: 'isAnimated',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>turn on/off animation</p>\n'
      },
      {
        name: 'keepDatepickerOpened',
        defaultValue: 'false',
        type: 'boolean',
        description:
          '<p>Set rule for datepicker closing. If value is true datepicker closes only if date is changed, if user changes only time datepicker doesn&#39;t close. It is available only if property withTimepicker is set true</p>\n'
      },
      {
        name: 'keepDatesOutOfRules',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Allows keep invalid dates in range. Can be used with minDate, maxDate</p>\n'
      },
      {
        name: 'maxDate',
        type: 'Date | undefined',
        description: '<p>Default max date for all date/range pickers</p>\n'
      },
      {
        name: 'maxDateRange',
        type: 'number | undefined',
        description: '<p>Max Date Range in days</p>\n'
      },
      {
        name: 'minDate',
        type: 'Date | undefined',
        description: '<p>Default min date for all date/range pickers</p>\n'
      },
      {
        name: 'minMode',
        type: 'BsDatepickerViewMode | undefined',
        description: '<p>Default mode for all date pickers</p>\n'
      },
      {
        name: 'preventChangeToNextMonth',
        type: 'boolean | undefined',
        description:
          '<p>Prevents change to next month for right calendar in two calendars view (dateRangePicker only)</p>\n'
      },
      {
        name: 'rangeInputFormat',
        defaultValue: 'L',
        type: 'string',
        description: '<p>Date format for date range input field</p>\n'
      },
      {
        name: 'ranges',
        type: 'BsCustomDates[] | undefined',
        description: '<p>Predefined ranges</p>\n'
      },
      {
        name: 'returnFocusToInput',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>If true, returns focus to the datepicker / daterangepicker input after date selection</p>\n'
      },
      {
        name: 'selectFromOtherMonth',
        type: 'boolean | undefined',
        description: '<p>Makes dates from other months active</p>\n'
      },
      {
        name: 'selectWeek',
        type: 'boolean | undefined',
        description: '<p>Allows select first date of the week by click on week number</p>\n'
      },
      {
        name: 'selectWeekDateRange',
        type: 'boolean | undefined',
        description:
          '<p>Allows select daterange as first and last day of week by click on week number (dateRangePicker only)</p>\n'
      },
      {
        name: 'showClearButton',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows clear button</p>\n'
      },
      {
        name: 'showPreviousMonth',
        type: 'boolean | undefined',
        description: '<p>Shows previous and current month, instead of current and next (dateRangePicker only)</p>\n'
      },
      {
        name: 'showTodayButton',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows &#39;today&#39; button</p>\n'
      },
      {
        name: 'showWeekNumbers',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>Allows to hide week numbers in datepicker</p>\n'
      },
      {
        name: 'startView',
        defaultValue: 'day',
        type: 'BsDatepickerViewMode',
        description: '<p>The view that the datepicker should start in</p>\n'
      },
      {
        name: 'todayButtonLabel',
        defaultValue: 'Today',
        type: 'string',
        description: '<p>Label for &#39;today&#39; button</p>\n'
      },
      {
        name: 'todayPosition',
        defaultValue: 'center',
        type: 'string',
        description: '<p>Positioning of &#39;today&#39; button</p>\n'
      },
      {
        name: 'useUtc',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>sets use UTC date time format</p>\n'
      },
      {
        name: 'withTimepicker',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Shows timepicker under datepicker</p>\n'
      }
    ]
  },
  BsLocaleService: {
    fileName: 'src/datepicker/bs-locale.service.ts',
    className: 'BsLocaleService',
    description: '',
    methods: [],
    properties: []
  },
  FlagDaysCalendarOptions: {
    fileName: 'src/datepicker/engine/flag-days-calendar.ts',
    className: 'FlagDaysCalendarOptions',
    description: '',
    methods: [],
    properties: []
  },
  FlagMonthCalendarOptions: {
    fileName: 'src/datepicker/engine/flag-months-calendar.ts',
    className: 'FlagMonthCalendarOptions',
    description: '',
    methods: [],
    properties: []
  },
  FlagYearsCalendarOptions: {
    fileName: 'src/datepicker/engine/flag-years-calendar.ts',
    className: 'FlagYearsCalendarOptions',
    description: '',
    methods: [],
    properties: []
  },
  NavigationViewModel: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'NavigationViewModel',
    description: '<hr>\n',
    methods: [],
    properties: []
  },
  CalendarCellViewModel: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'CalendarCellViewModel',
    description: '',
    methods: [],
    properties: []
  },
  DayViewModel: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'DayViewModel',
    description: '<hr>\n',
    methods: [],
    properties: []
  },
  WeekViewModel: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'WeekViewModel',
    description: '',
    methods: [],
    properties: []
  },
  DaysCalendarViewModel: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'DaysCalendarViewModel',
    description: '',
    methods: [],
    properties: []
  },
  MonthsCalendarViewModel: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'MonthsCalendarViewModel',
    description: '<hr>\n',
    methods: [],
    properties: []
  },
  YearsCalendarViewModel: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'YearsCalendarViewModel',
    description: '<hr>\n',
    methods: [],
    properties: []
  },
  DaysCalendarModel: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'DaysCalendarModel',
    description: '<hr>\n',
    methods: [],
    properties: []
  },
  MonthViewOptions: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'MonthViewOptions',
    description: '<hr>\n',
    methods: [],
    properties: []
  },
  DatepickerFormatOptions: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'DatepickerFormatOptions',
    description: '<hr>\n',
    methods: [],
    properties: []
  },
  DatepickerRenderOptions: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'DatepickerRenderOptions',
    description: '',
    methods: [],
    properties: []
  },
  DatepickerDateCustomClasses: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'DatepickerDateCustomClasses',
    description: '',
    methods: [],
    properties: []
  },
  DatepickerDateTooltipText: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'DatepickerDateTooltipText',
    description: '',
    methods: [],
    properties: []
  },
  BsNavigationEvent: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'BsNavigationEvent',
    description: '',
    methods: [],
    properties: []
  },
  BsViewNavigationEvent: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'BsViewNavigationEvent',
    description: '',
    methods: [],
    properties: []
  },
  CellHoverEvent: {
    fileName: 'src/datepicker/models/index.ts',
    className: 'CellHoverEvent',
    description: '',
    methods: [],
    properties: []
  },
  BsDatepickerActions: {
    fileName: 'src/datepicker/reducer/bs-datepicker.actions.ts',
    className: 'BsDatepickerActions',
    description: '',
    methods: [],
    properties: []
  },
  BsDatepickerEffects: {
    fileName: 'src/datepicker/reducer/bs-datepicker.effects.ts',
    className: 'BsDatepickerEffects',
    description: '',
    methods: [
      {
        name: 'setValue',
        description: '<p>setters</p>\n',
        args: [
          {
            name: 'value',
            type: 'Date | undefined'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'setBindings',
        description: '<p>view to mode bindings</p>\n',
        args: [
          {
            name: 'container',
            type: 'BsDatepickerAbstractComponent'
          }
        ],
        returnType: 'BsDatepickerEffects'
      },
      {
        name: 'setEventHandlers',
        description: '<p>event handlers</p>\n',
        args: [
          {
            name: 'container',
            type: 'BsDatepickerAbstractComponent'
          }
        ],
        returnType: 'BsDatepickerEffects'
      }
    ],
    properties: []
  },
  BsDatepickerViewState: {
    fileName: 'src/datepicker/reducer/bs-datepicker.state.ts',
    className: 'BsDatepickerViewState',
    description: '',
    methods: [],
    properties: []
  },
  BsDatepickerStore: {
    fileName: 'src/datepicker/reducer/bs-datepicker.store.ts',
    className: 'BsDatepickerStore',
    description: '',
    methods: [],
    properties: []
  },
  BsCalendarLayoutComponent: {
    fileName: 'src/datepicker/themes/bs/bs-calendar-layout.component.ts',
    className: 'BsCalendarLayoutComponent',
    description: '',
    selector: 'bs-calendar-layout',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  BsCurrentDateViewComponent: {
    fileName: 'src/datepicker/themes/bs/bs-current-date-view.component.ts',
    className: 'BsCurrentDateViewComponent',
    description: '',
    selector: 'bs-current-date',
    inputs: [
      {
        name: 'title',
        type: 'string | undefined',
        description: ''
      }
    ],
    outputs: [],
    properties: [],
    methods: []
  },
  BsCustomDates: {
    fileName: 'src/datepicker/themes/bs/bs-custom-dates-view.component.ts',
    className: 'BsCustomDates',
    description: '',
    methods: [],
    properties: []
  },
  BsCustomDatesViewComponent: {
    fileName: 'src/datepicker/themes/bs/bs-custom-dates-view.component.ts',
    className: 'BsCustomDatesViewComponent',
    description: '',
    selector: 'bs-custom-date-view',
    inputs: [
      {
        name: 'customRangeLabel',
        type: 'string | undefined',
        description: ''
      },
      {
        name: 'ranges',
        type: 'BsCustomDates[] | undefined',
        description: ''
      },
      {
        name: 'selectedRange',
        type: 'Date[] | undefined',
        description: ''
      }
    ],
    outputs: [
      {
        name: 'onSelect',
        description: ''
      }
    ],
    properties: [],
    methods: []
  },
  BsDatepickerContainerComponent: {
    fileName: 'src/datepicker/themes/bs/bs-datepicker-container.component.ts',
    className: 'BsDatepickerContainerComponent',
    description: '',
    selector: 'bs-datepicker-container',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  BsDatepickerDayDecoratorComponent: {
    fileName: 'src/datepicker/themes/bs/bs-datepicker-day-decorator.directive.ts',
    className: 'BsDatepickerDayDecoratorComponent',
    description: '',
    selector: '[bsDatepickerDayDecorator]',
    inputs: [
      {
        name: 'day',
        type: 'DayViewModel',
        description: ''
      }
    ],
    outputs: [],
    properties: [],
    methods: []
  },
  BsDatepickerInlineContainerComponent: {
    fileName: 'src/datepicker/themes/bs/bs-datepicker-inline-container.component.ts',
    className: 'BsDatepickerInlineContainerComponent',
    description: '',
    selector: 'bs-datepicker-inline-container',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  BsDatepickerNavigationViewComponent: {
    fileName: 'src/datepicker/themes/bs/bs-datepicker-navigation-view.component.ts',
    className: 'BsDatepickerNavigationViewComponent',
    description: '',
    selector: 'bs-datepicker-navigation-view',
    inputs: [
      {
        name: 'calendar',
        type: 'NavigationViewModel',
        description: ''
      },
      {
        name: 'isDisabled',
        defaultValue: 'false',
        type: 'boolean',
        description: ''
      }
    ],
    outputs: [
      {
        name: 'onNavigate',
        description: ''
      },
      {
        name: 'onViewMode',
        description: ''
      }
    ],
    properties: [],
    methods: []
  },
  BsDaterangepickerContainerComponent: {
    fileName: 'src/datepicker/themes/bs/bs-daterangepicker-container.component.ts',
    className: 'BsDaterangepickerContainerComponent',
    description: '',
    selector: 'bs-daterangepicker-container',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  BsDaterangepickerInlineContainerComponent: {
    fileName: 'src/datepicker/themes/bs/bs-daterangepicker-inline-container.component.ts',
    className: 'BsDaterangepickerInlineContainerComponent',
    description: '',
    selector: 'bs-daterangepicker-inline-container',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  BsDaysCalendarViewComponent: {
    fileName: 'src/datepicker/themes/bs/bs-days-calendar-view.component.ts',
    className: 'BsDaysCalendarViewComponent',
    description: '',
    selector: 'bs-days-calendar-view',
    inputs: [
      {
        name: 'calendar',
        type: 'DaysCalendarViewModel',
        description: ''
      },
      {
        name: 'isDisabled',
        type: 'boolean | undefined',
        description: ''
      },
      {
        name: 'options',
        type: 'DatepickerRenderOptions | null | undefined',
        description: ''
      }
    ],
    outputs: [
      {
        name: 'onHover',
        description: ''
      },
      {
        name: 'onHoverWeek',
        description: ''
      },
      {
        name: 'onNavigate',
        description: ''
      },
      {
        name: 'onSelect',
        description: ''
      },
      {
        name: 'onViewMode',
        description: ''
      }
    ],
    properties: [],
    methods: []
  },
  BsMonthCalendarViewComponent: {
    fileName: 'src/datepicker/themes/bs/bs-months-calendar-view.component.ts',
    className: 'BsMonthCalendarViewComponent',
    description: '',
    selector: 'bs-month-calendar-view',
    inputs: [
      {
        name: 'calendar',
        type: 'MonthsCalendarViewModel',
        description: ''
      }
    ],
    outputs: [
      {
        name: 'onHover',
        description: ''
      },
      {
        name: 'onNavigate',
        description: ''
      },
      {
        name: 'onSelect',
        description: ''
      },
      {
        name: 'onViewMode',
        description: ''
      }
    ],
    properties: [],
    methods: []
  },
  BsTimepickerViewComponent: {
    fileName: 'src/datepicker/themes/bs/bs-timepicker-view.component.ts',
    className: 'BsTimepickerViewComponent',
    description: '',
    selector: 'bs-timepicker',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  BsYearsCalendarViewComponent: {
    fileName: 'src/datepicker/themes/bs/bs-years-calendar-view.component.ts',
    className: 'BsYearsCalendarViewComponent',
    description: '',
    selector: 'bs-years-calendar-view',
    inputs: [
      {
        name: 'calendar',
        type: 'YearsCalendarViewModel',
        description: ''
      }
    ],
    outputs: [
      {
        name: 'onHover',
        description: ''
      },
      {
        name: 'onNavigate',
        description: ''
      },
      {
        name: 'onSelect',
        description: ''
      },
      {
        name: 'onViewMode',
        description: ''
      }
    ],
    properties: [],
    methods: []
  },
  MatrixOptions: {
    fileName: 'src/datepicker/utils/matrix-utils.ts',
    className: 'MatrixOptions',
    description: '',
    methods: [],
    properties: []
  },
  BsDropdownContainerComponent: {
    fileName: 'src/dropdown/bs-dropdown-container.component.ts',
    className: 'BsDropdownContainerComponent',
    description: '',
    selector: 'bs-dropdown-container',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  BsDropdownMenuDirective: {
    fileName: 'src/dropdown/bs-dropdown-menu.directive.ts',
    className: 'BsDropdownMenuDirective',
    description: '',
    selector: '[bsDropdownMenu],[dropdownMenu]',
    exportAs: 'bs-dropdown-menu',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  BsDropdownToggleDirective: {
    fileName: 'src/dropdown/bs-dropdown-toggle.directive.ts',
    className: 'BsDropdownToggleDirective',
    description: '',
    selector: '[bsDropdownToggle],[dropdownToggle]',
    exportAs: 'bs-dropdown-toggle',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  BsDropdownConfig: {
    fileName: 'src/dropdown/bs-dropdown.config.ts',
    className: 'BsDropdownConfig',
    description: '<p>Default dropdown configuration</p>\n',
    methods: [],
    properties: [
      {
        name: 'autoClose',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>default dropdown auto closing behavior</p>\n'
      },
      {
        name: 'insideClick',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>default dropdown auto closing behavior</p>\n'
      },
      {
        name: 'isAnimated',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>turn on/off animation</p>\n'
      },
      {
        name: 'stopOnClickPropagation',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>value true of stopOnClickPropagation allows event stopPropagation</p>\n'
      }
    ]
  },
  BsDropdownDirective: {
    fileName: 'src/dropdown/bs-dropdown.directive.ts',
    className: 'BsDropdownDirective',
    description: '',
    selector: '[bsDropdown], [dropdown]',
    exportAs: 'bs-dropdown',
    inputs: [
      {
        name: 'autoClose',
        defaultValue: 'undefined',
        type: 'boolean | undefined',
        description:
          '<p>Indicates that dropdown will be closed on item or document click,\nand after pressing ESC</p>\n'
      },
      {
        name: 'container',
        type: 'string | undefined',
        description: '<p>A selector specifying the element the popover should be appended to.</p>\n'
      },
      {
        name: 'dropup',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>This attribute indicates that the dropdown should be opened upwards</p>\n'
      },
      {
        name: 'insideClick',
        defaultValue: 'undefined',
        type: 'boolean | undefined',
        description:
          '<p>This attribute indicates that the dropdown shouldn&#39;t close on inside click when autoClose is set to true</p>\n'
      },
      {
        name: 'isAnimated',
        defaultValue: 'undefined',
        type: 'boolean | undefined',
        description: '<p>Indicates that dropdown will be animated</p>\n'
      },
      {
        name: 'isDisabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Disables dropdown toggle and hides dropdown menu if opened</p>\n'
      },
      {
        name: 'isOpen',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Returns whether or not the popover is currently being shown</p>\n'
      },
      {
        name: 'placement',
        type: 'string | undefined',
        description:
          '<p>Placement of a popover. Accepts: &quot;top&quot;, &quot;bottom&quot;, &quot;left&quot;, &quot;right&quot;</p>\n'
      },
      {
        name: 'triggers',
        type: 'string | undefined',
        description: '<p>Specifies events that should trigger. Supports a space separated list of\nevent names.</p>\n'
      }
    ],
    outputs: [
      {
        name: 'isOpenChange',
        type: 'boolean',
        description: '<p>Emits an event when isOpen change</p>\n'
      },
      {
        name: 'onHidden',
        type: 'boolean',
        description: '<p>Emits an event when the popover is hidden</p>\n'
      },
      {
        name: 'onShown',
        type: 'boolean',
        description: '<p>Emits an event when the popover is shown</p>\n'
      }
    ],
    properties: [],
    methods: [
      {
        name: 'show',
        description: '<p>Opens an element’s popover. This is considered a “manual” triggering of\nthe popover.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'hide',
        description: '<p>Closes an element’s popover. This is considered a “manual” triggering of\nthe popover.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'toggle',
        description:
          '<p>Toggles an element’s popover. This is considered a “manual” triggering of\nthe popover. With parameter <code>true</code> allows toggling, with parameter <code>false</code>\nonly hides opened dropdown. Parameter usage will be removed in ngx-bootstrap v3</p>\n',
        args: [
          {
            name: 'value',
            type: 'boolean | undefined'
          }
        ],
        returnType: 'void'
      }
    ]
  },
  BsDropdownState: {
    fileName: 'src/dropdown/bs-dropdown.state.ts',
    className: 'BsDropdownState',
    description: '',
    methods: [],
    properties: [
      {
        name: 'dropdownMenu',
        type: 'Promise<BsComponentRef<BsDropdownMenuDirective>>',
        description: '<p>Content to be displayed as popover.</p>\n'
      }
    ]
  },
  ConfigurableFocusTrapConfig: {
    fileName: 'src/focus-trap/configurable-focus-trap-config.ts',
    className: 'ConfigurableFocusTrapConfig',
    description: '<p>Configuration for creating a ConfigurableFocusTrap.</p>\n',
    methods: [],
    properties: [
      {
        name: 'defer',
        defaultValue: 'false',
        type: 'boolean',
        description:
          '<p>Whether to defer the creation of FocusTrap elements to be\ndone manually by the user. Default is to create them\nautomatically.</p>\n'
      }
    ]
  },
  ConfigurableFocusTrapFactory: {
    fileName: 'src/focus-trap/configurable-focus-trap-factory.ts',
    className: 'ConfigurableFocusTrapFactory',
    description: '<p>Factory that allows easy instantiation of configurable focus traps.</p>\n',
    methods: [
      {
        name: 'create',
        description: '<p>Creates a focus-trapped region around the given element.</p>\n',
        args: [
          {
            name: 'element',
            type: 'HTMLElement'
          },
          {
            name: 'config',
            type: 'ConfigurableFocusTrapConfig | undefined'
          }
        ],
        returnType: 'ConfigurableFocusTrap'
      },
      {
        name: 'create',
        description: '<p>Creates a focus-trapped region around the given element.</p>\n',
        args: [
          {
            name: 'element',
            type: 'HTMLElement'
          },
          {
            name: 'deferCaptureElements',
            type: 'boolean'
          }
        ],
        returnType: 'ConfigurableFocusTrap'
      },
      {
        name: 'create',
        description: '<p>Creates a focus-trapped region around the given element.</p>\n',
        args: [
          {
            name: 'element',
            type: 'HTMLElement'
          },
          {
            name: 'config',
            type: 'boolean | ConfigurableFocusTrapConfig'
          }
        ],
        returnType: 'ConfigurableFocusTrap'
      }
    ],
    properties: []
  },
  ConfigurableFocusTrap: {
    fileName: 'src/focus-trap/configurable-focus-trap.ts',
    className: 'ConfigurableFocusTrap',
    description:
      '<p>Class that allows for trapping focus within a DOM element.</p>\n<p>This class uses a strategy pattern that determines how it traps focus.\nSee FocusTrapInertStrategy.</p>\n',
    methods: [
      {
        name: 'attachAnchors',
        description:
          '<p>Inserts the anchors into the DOM. This is usually done automatically\nin the constructor, but can be deferred for cases like directives with <code>*ngIf</code>.</p>\n',
        args: [],
        returnType: 'boolean'
      },
      {
        name: 'destroy',
        description: '<p>Notifies the FocusTrapManager that this FocusTrap will be destroyed.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'focusFirstTabbableElement',
        description: '<p>Focuses the first tabbable element within the focus trap region.</p>\n',
        args: [],
        returnType: 'boolean'
      },
      {
        name: 'focusFirstTabbableElementWhenReady',
        description:
          '<p>Waits for the next render cycle, then focuses\nthe first tabbable element within the focus trap region.</p>\n',
        args: [],
        returnType: 'Promise<boolean>'
      },
      {
        name: 'focusInitialElement',
        description: '<p>Focuses the element that should be focused when the focus trap is initialized.</p>\n',
        args: [],
        returnType: 'boolean'
      },
      {
        name: 'focusInitialElementWhenReady',
        description:
          '<p>Waits for the next render cycle, then either focuses the first element that the\nuser specified, or the first tabbable element.</p>\n',
        args: [],
        returnType: 'Promise<boolean>'
      },
      {
        name: 'focusLastTabbableElement',
        description: '<p>Focuses the last tabbable element within the focus trap region.</p>\n',
        args: [],
        returnType: 'boolean'
      },
      {
        name: 'focusLastTabbableElementWhenReady',
        description:
          '<p>Waits for the next render cycle, then focuses\nthe last tabbable element within the focus trap region.</p>\n',
        args: [],
        returnType: 'Promise<boolean>'
      },
      {
        name: 'hasAttached',
        description: '<p>Checks whether the focus trap has successfully been attached.</p>\n',
        args: [],
        returnType: 'boolean'
      },
      {
        name: 'toggleAnchors',
        description:
          '<p>Toggles the<code>tabindex</code> of both anchors to either trap Tab focus or allow it to escape.</p>\n',
        args: [
          {
            name: 'enabled',
            type: 'boolean'
          }
        ],
        returnType: 'void'
      }
    ],
    properties: [
      {
        name: 'enabled',
        type: 'boolean',
        description: '<p>Whether the FocusTrap is enabled.</p>\n'
      }
    ]
  },
  EventListenerFocusTrapInertStrategy: {
    fileName: 'src/focus-trap/event-listener-inert-strategy.ts',
    className: 'EventListenerFocusTrapInertStrategy',
    description:
      '<p>Lightweight FocusTrapInertStrategy that adds a document focus event\nlistener to redirect focus back inside the FocusTrap.</p>\n',
    methods: [
      {
        name: 'preventFocus',
        description: '<p>Adds a document event listener that keeps focus inside the FocusTrap.</p>\n',
        args: [
          {
            name: 'focusTrap',
            type: 'ConfigurableFocusTrap'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'allowFocus',
        description: '<p>Removes the event listener added in preventFocus.</p>\n',
        args: [
          {
            name: 'focusTrap',
            type: 'ConfigurableFocusTrap'
          }
        ],
        returnType: 'void'
      }
    ],
    properties: []
  },
  FocusTrapInertStrategy: {
    fileName: 'src/focus-trap/focus-trap-inert-strategy.ts',
    className: 'FocusTrapInertStrategy',
    description:
      '<p>A strategy that dictates how FocusTrap should prevent elements\noutside of the FocusTrap from being focused.</p>\n',
    methods: [
      {
        name: 'preventFocus',
        description: '<p>Makes all elements outside focusTrap unfocusable.</p>\n',
        args: [
          {
            name: 'focusTrap',
            type: 'FocusTrap'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'allowFocus',
        description: '<p>Reverts elements made unfocusable by preventFocus to their previous state.</p>\n',
        args: [
          {
            name: 'focusTrap',
            type: 'FocusTrap'
          }
        ],
        returnType: 'void'
      }
    ],
    properties: []
  },
  ManagedFocusTrap: {
    fileName: 'src/focus-trap/focus-trap-manager.ts',
    className: 'ManagedFocusTrap',
    description:
      '<p>A FocusTrap managed by FocusTrapManager.\nImplemented by ConfigurableFocusTrap to avoid circular dependency.</p>\n',
    methods: [],
    properties: []
  },
  FocusTrapManager: {
    fileName: 'src/focus-trap/focus-trap-manager.ts',
    className: 'FocusTrapManager',
    description: '<p>Injectable that ensures only the most recently enabled FocusTrap is active.</p>\n',
    methods: [
      {
        name: 'register',
        description:
          '<p>Disables the FocusTrap at the top of the stack, and then pushes\nthe new FocusTrap onto the stack.</p>\n',
        args: [
          {
            name: 'focusTrap',
            type: 'ManagedFocusTrap'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'deregister',
        description:
          '<p>Removes the FocusTrap from the stack, and activates the\nFocusTrap that is the new top of the stack.</p>\n',
        args: [
          {
            name: 'focusTrap',
            type: 'ManagedFocusTrap'
          }
        ],
        returnType: 'void'
      }
    ],
    properties: []
  },
  FocusTrap: {
    fileName: 'src/focus-trap/focus-trap.ts',
    className: 'FocusTrap',
    description:
      '<p>Class that allows for trapping focus within a DOM element.</p>\n<p>This class currently uses a relatively simple approach to focus trapping.\nIt assumes that the tab order is the same as DOM order, which is not necessarily true.\nThings like <code>tabIndex &gt; 0</code>, flex <code>order</code>, and shadow roots can cause the two to misalign.</p>\n',
    methods: [
      {
        name: 'destroy',
        description: '<p>Destroys the focus trap by cleaning up the anchors.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'attachAnchors',
        description:
          '<p>Inserts the anchors into the DOM. This is usually done automatically\nin the constructor, but can be deferred for cases like directives with <code>*ngIf</code>.</p>\n',
        args: [],
        returnType: 'boolean'
      },
      {
        name: 'focusInitialElementWhenReady',
        description:
          '<p>Waits for the next render cycle, then either focuses the first element that the\nuser specified, or the first tabbable element.</p>\n',
        args: [],
        returnType: 'Promise<boolean>'
      },
      {
        name: 'focusFirstTabbableElementWhenReady',
        description:
          '<p>Waits for the next render cycle, then focuses\nthe first tabbable element within the focus trap region.</p>\n',
        args: [],
        returnType: 'Promise<boolean>'
      },
      {
        name: 'focusLastTabbableElementWhenReady',
        description:
          '<p>Waits for the next render cycle, then focuses\nthe last tabbable element within the focus trap region.</p>\n',
        args: [],
        returnType: 'Promise<boolean>'
      },
      {
        name: 'focusInitialElement',
        description: '<p>Focuses the element that should be focused when the focus trap is initialized.</p>\n',
        args: [],
        returnType: 'boolean'
      },
      {
        name: 'focusFirstTabbableElement',
        description: '<p>Focuses the first tabbable element within the focus trap region.</p>\n',
        args: [],
        returnType: 'boolean'
      },
      {
        name: 'focusLastTabbableElement',
        description: '<p>Focuses the last tabbable element within the focus trap region.</p>\n',
        args: [],
        returnType: 'boolean'
      },
      {
        name: 'hasAttached',
        description: '<p>Checks whether the focus trap has successfully been attached.</p>\n',
        args: [],
        returnType: 'boolean'
      },
      {
        name: 'toggleAnchors',
        description:
          '<p>Toggles the<code>tabindex</code> of both anchors to either trap Tab focus or allow it to escape.</p>\n',
        args: [
          {
            name: 'enabled',
            type: 'boolean'
          }
        ],
        returnType: 'void'
      }
    ],
    properties: [
      {
        name: 'enabled',
        type: 'boolean',
        description: '<p>Whether the focus trap is active.</p>\n'
      }
    ]
  },
  FocusTrapFactory: {
    fileName: 'src/focus-trap/focus-trap.ts',
    className: 'FocusTrapFactory',
    description: '<p>Factory that allows easy instantiation of focus traps.</p>\n',
    methods: [
      {
        name: 'create',
        description: '<p>Creates a focus-trapped region around the given element.</p>\n',
        args: [
          {
            name: 'element',
            type: 'HTMLElement'
          },
          {
            name: 'deferCaptureElements',
            type: 'boolean'
          }
        ],
        returnType: 'FocusTrap'
      }
    ],
    properties: []
  },
  FocusTrapDirective: {
    fileName: 'src/focus-trap/focus-trap.ts',
    className: 'FocusTrapDirective',
    description: '<p>Directive for trapping focus within a region.</p>\n',
    selector: '[focusTrap]',
    exportAs: 'focusTrap',
    inputs: [
      {
        name: 'cdkTrapFocus',
        type: 'boolean',
        description: '<p>Whether the focus trap is active.</p>\n'
      },
      {
        name: 'cdkTrapFocusAutoCapture',
        type: 'boolean',
        description:
          '<p>Whether the directive should automatically move focus into the trapped region upon\ninitialization and return focus to the previous activeElement upon destruction.</p>\n'
      }
    ],
    outputs: [],
    properties: [
      {
        name: 'focusTrap',
        type: 'FocusTrap',
        description: '<p>Underlying FocusTrap instance.</p>\n'
      }
    ],
    methods: []
  },
  IsFocusableConfig: {
    fileName: 'src/focus-trap/interactivity-checker.ts',
    className: 'IsFocusableConfig',
    description: '<p>Configuration for the isFocusable method.</p>\n',
    methods: [],
    properties: [
      {
        name: 'ignoreVisibility',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Whether to count an element as focusable even if it is not currently visible.</p>\n'
      }
    ]
  },
  InteractivityChecker: {
    fileName: 'src/focus-trap/interactivity-checker.ts',
    className: 'InteractivityChecker',
    description:
      '<p>Utility for checking the interactivity of an element, such as whether is is focusable or\ntabbable.</p>\n',
    methods: [
      {
        name: 'isDisabled',
        description: '<p>Gets whether an element is disabled.</p>\n',
        args: [
          {
            name: 'element',
            type: 'HTMLElement'
          }
        ],
        returnType: 'boolean'
      },
      {
        name: 'isVisible',
        description:
          '<p>Gets whether an element is visible for the purposes of interactivity.</p>\n<p>This will capture states like <code>display: none</code> and <code>visibility: hidden</code>, but not things like\nbeing clipped by an <code>overflow: hidden</code> parent or being outside the viewport.</p>\n',
        args: [
          {
            name: 'element',
            type: 'HTMLElement'
          }
        ],
        returnType: 'boolean'
      },
      {
        name: 'isTabbable',
        description:
          '<p>Gets whether an element can be reached via Tab key.\nAssumes that the element has already been checked with isFocusable.</p>\n',
        args: [
          {
            name: 'element',
            type: 'HTMLElement'
          }
        ],
        returnType: 'boolean'
      },
      {
        name: 'isFocusable',
        description: '<p>Gets whether an element can be focused by the user.</p>\n',
        args: [
          {
            name: 'element',
            type: 'HTMLElement'
          },
          {
            name: 'config',
            type: 'IsFocusableConfig | undefined'
          }
        ],
        returnType: 'boolean'
      }
    ],
    properties: []
  },
  Platform: {
    fileName: 'src/focus-trap/platform.ts',
    className: 'Platform',
    description:
      '<p>Service to detect the current platform by comparing the userAgent strings and\nchecking browser-specific global properties.</p>\n',
    methods: [],
    properties: [
      {
        name: 'ANDROID',
        type: 'boolean',
        description: '<p>Whether the current platform is Android.</p>\n'
      },
      {
        name: 'BLINK',
        type: 'boolean',
        description: '<p>Whether the current rendering engine is Blink.</p>\n'
      },
      {
        name: 'EDGE',
        type: 'boolean',
        description: '<p>Whether the current browser is Microsoft Edge.</p>\n'
      },
      {
        name: 'FIREFOX',
        type: 'boolean',
        description: '<p>Whether the current browser is Firefox.</p>\n'
      },
      {
        name: 'IOS',
        type: 'boolean',
        description: '<p>Whether the current platform is Apple iOS.</p>\n'
      },
      {
        name: 'isBrowser',
        type: 'boolean',
        description: '<p>Whether the Angular application is being rendered in the browser.</p>\n'
      },
      {
        name: 'SAFARI',
        type: 'boolean',
        description: '<p>Whether the current browser is Safari.</p>\n'
      },
      {
        name: 'TRIDENT',
        type: 'boolean',
        description: '<p>Whether the current rendering engine is Microsoft Trident.</p>\n'
      },
      {
        name: 'WEBKIT',
        type: 'boolean',
        description: '<p>Whether the current rendering engine is WebKit.</p>\n'
      }
    ]
  },
  Action: {
    fileName: 'src/mini-ngrx/public_api.ts',
    className: 'Action',
    description: '',
    methods: [],
    properties: []
  },
  BsModalRef: {
    fileName: 'src/modal/bs-modal-ref.service.ts',
    className: 'BsModalRef',
    description: '',
    methods: [],
    properties: [
      {
        name: 'content',
        type: 'T | undefined',
        description:
          '<p>Reference to a component inside the modal. Null if modal&#39;s been created with TemplateRef</p>\n'
      },
      {
        name: 'hide',
        type: '() => void',
        description: '<p>Hides the modal</p>\n'
      },
      {
        name: 'id',
        type: 'string | number | undefined',
        description: '<p>Allow user to ID for the modal. Otherwise, a unique number will be given</p>\n'
      },
      {
        name: 'onHidden',
        type: 'EventEmitter<unknown> | undefined',
        description: '<p>Event that is fired when the modal behind the ref finishes hiding</p>\n'
      },
      {
        name: 'onHide',
        type: 'EventEmitter<unknown> | undefined',
        description: '<p>Event that is fired when the modal behind the ref starts hiding</p>\n'
      },
      {
        name: 'setClass',
        type: '(newClass: string) => void',
        description: '<p>Sets new class to modal window</p>\n'
      }
    ]
  },
  BsModalService: {
    fileName: 'src/modal/bs-modal.service.ts',
    className: 'BsModalService',
    description: '',
    methods: [
      {
        name: 'show',
        description: '<p>Shows a modal</p>\n',
        args: [
          {
            name: 'content',
            type: 'string | TemplateRef<any> | (new (...args: any[]) => T)'
          },
          {
            name: 'config',
            type: 'ModalOptions<T> | undefined'
          }
        ],
        returnType: 'BsModalRef<T>'
      }
    ],
    properties: []
  },
  ModalBackdropComponent: {
    fileName: 'src/modal/modal-backdrop.component.ts',
    className: 'ModalBackdropComponent',
    description: '<p>This component will be added as background layout for modals if enabled</p>\n',
    selector: 'bs-modal-backdrop',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  ModalContainerComponent: {
    fileName: 'src/modal/modal-container.component.ts',
    className: 'ModalContainerComponent',
    description: '',
    selector: 'modal-container',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  ModalOptions: {
    fileName: 'src/modal/modal-options.class.ts',
    className: 'ModalOptions',
    description: '',
    methods: [],
    properties: [
      {
        name: 'animated',
        type: 'boolean | undefined',
        description: '<p>Toggle animation</p>\n'
      },
      {
        name: 'ariaDescribedby',
        type: 'string | undefined',
        description: '<p>aria-describedby attribute value to set on the modal window</p>\n'
      },
      {
        name: 'ariaLabelledBy',
        type: 'string | undefined',
        description: '<p>aria-labelledby attribute value to set on the modal window</p>\n'
      },
      {
        name: 'backdrop',
        type: 'boolean | "static" | undefined',
        description:
          '<p>Includes a modal-backdrop element. Alternatively,\nspecify static for a backdrop which doesn&#39;t close the modal on click.</p>\n'
      },
      {
        name: 'class',
        type: 'string | undefined',
        description: '<p>Css class for opened modal</p>\n'
      },
      {
        name: 'closeInterceptor',
        type: 'CloseInterceptorFn | undefined',
        description: '<p>Function to intercept the closure</p>\n'
      },
      {
        name: 'id',
        type: 'string | number | undefined',
        description: '<p>Allow user to ID for the modal. Otherwise, a unique number will be given</p>\n'
      },
      {
        name: 'ignoreBackdropClick',
        type: 'boolean | undefined',
        description: '<p>Ignore the backdrop click</p>\n'
      },
      {
        name: 'initialState',
        type: 'Partial<T> | undefined',
        description: '<p>Modal data</p>\n'
      },
      {
        name: 'keyboard',
        type: 'boolean | undefined',
        description: '<p>Closes the modal when escape key is pressed.</p>\n'
      },
      {
        name: 'providers',
        type: 'StaticProvider[] | undefined',
        description: '<p>Modal providers</p>\n'
      },
      {
        name: 'show',
        type: 'boolean | undefined',
        description: '<p>Shows the modal when initialized.</p>\n'
      }
    ]
  },
  ModalDirective: {
    fileName: 'src/modal/modal.directive.ts',
    className: 'ModalDirective',
    description: '<p>Mark any code with directive to show it&#39;s content in modal</p>\n',
    selector: '[bsModal]',
    exportAs: 'bs-modal',
    inputs: [
      {
        name: 'closeInterceptor',
        type: 'CloseInterceptorFn | undefined',
        description: '<p>allows to provide a callback to intercept the closure of the modal</p>\n'
      },
      {
        name: 'config',
        defaultValue: 'undefined',
        type: 'ModalOptions<Record<string, unknown>> | undefined',
        description: '<p>allows to set modal configuration via element property</p>\n'
      }
    ],
    outputs: [
      {
        name: 'onHidden',
        type: 'ModalDirective',
        description:
          '<p>This event is fired when the modal has finished being\nhidden from the user (will wait for CSS transitions to complete).</p>\n'
      },
      {
        name: 'onHide',
        type: 'ModalDirective',
        description: '<p>This event is fired immediately when\nthe hide instance method has been called.</p>\n'
      },
      {
        name: 'onShow',
        type: 'ModalDirective',
        description: '<p>This event fires immediately when the <code>show</code> instance method is called.</p>\n'
      },
      {
        name: 'onShown',
        type: 'ModalDirective',
        description:
          '<p>This event is fired when the modal has been made visible to the user\n(will wait for CSS transitions to complete)</p>\n'
      }
    ],
    properties: [
      {
        name: 'dismissReason',
        type: 'string | undefined',
        description:
          '<p>This field contains last dismiss reason.\nPossible values: <code>backdrop-click</code>, <code>esc</code> and <code>id: number</code>\n(if modal was closed by direct call of <code>.hide()</code>).</p>\n'
      }
    ],
    methods: [
      {
        name: 'toggle',
        description: '<p>Allows to manually toggle modal visibility</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'show',
        description: '<p>Allows to manually open modal</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'hide',
        description: '<p>Check if we can close the modal</p>\n',
        args: [
          {
            name: 'event',
            type: 'Event | undefined'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'focusOtherModal',
        description: '<p>Events tricks</p>\n',
        args: [],
        returnType: 'void'
      }
    ]
  },
  ClassName: {
    fileName: 'src/modal/models/index.ts',
    className: 'ClassName',
    description: '',
    methods: [],
    properties: []
  },
  Selector: {
    fileName: 'src/modal/models/index.ts',
    className: 'Selector',
    description: '',
    methods: [],
    properties: []
  },
  TransitionDurations: {
    fileName: 'src/modal/models/index.ts',
    className: 'TransitionDurations',
    description: '',
    methods: [],
    properties: []
  },
  DismissReasons: {
    fileName: 'src/modal/models/index.ts',
    className: 'DismissReasons',
    description: '',
    methods: [],
    properties: []
  },
  ConfigModel: {
    fileName: 'src/pagination/models/index.ts',
    className: 'ConfigModel',
    description: '',
    methods: [],
    properties: []
  },
  PagesModel: {
    fileName: 'src/pagination/models/index.ts',
    className: 'PagesModel',
    description: '<p>Contain information about the page</p>\n',
    methods: [],
    properties: [
      {
        name: 'active',
        type: 'boolean',
        description: '<p>If <code>true</code>, then this is the current page</p>\n'
      },
      {
        name: 'number',
        type: 'number',
        description: '<p>Page number</p>\n'
      },
      {
        name: 'text',
        type: 'string',
        description: '<p>Text, which is displayed in the link</p>\n'
      }
    ]
  },
  PagerModel: {
    fileName: 'src/pagination/models/index.ts',
    className: 'PagerModel',
    description: '',
    methods: [],
    properties: []
  },
  PaginationLinkContext: {
    fileName: 'src/pagination/models/index.ts',
    className: 'PaginationLinkContext',
    description:
      '<p>A context for the</p>\n<ul>\n<li><code>customPageTemplate</code></li>\n<li><code>customNextTemplate</code></li>\n<li><code>customPreviousTemplate</code></li>\n<li><code>customFirstTemplate</code></li>\n<li><code>customLastTemplate</code>\ninputs for link templates in case you want to override one</li>\n</ul>\n',
    methods: [],
    properties: [
      {
        name: 'currentPage',
        type: 'number',
        description: '<p>The currently selected page number</p>\n'
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: '<p>If <code>true</code>, the current link is disabled</p>\n'
      }
    ]
  },
  PaginationNumberLinkContext: {
    fileName: 'src/pagination/models/index.ts',
    className: 'PaginationNumberLinkContext',
    description: '<p>A context for the <code>pageTemplate</code> inputs for link template</p>\n',
    methods: [],
    properties: [
      {
        name: '$implicit',
        type: 'PagesModel',
        description: '<p>Contain the page information</p>\n'
      }
    ]
  },
  PagerComponent: {
    fileName: 'src/pagination/pager.component.ts',
    className: 'PagerComponent',
    description: '',
    selector: 'pager',
    inputs: [
      {
        name: 'align',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if <code>true</code> aligns each link to the sides of pager</p>\n'
      },
      {
        name: 'boundaryLinks',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if false first and last buttons will be hidden</p>\n'
      },
      {
        name: 'directionLinks',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>if false previous and next buttons will be hidden</p>\n'
      },
      {
        name: 'disabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if true pagination component will be disabled</p>\n'
      },
      {
        name: 'firstText',
        defaultValue: 'First',
        type: 'string',
        description: '<p>first button text</p>\n'
      },
      {
        name: 'itemsPerPage',
        defaultValue: '15',
        type: 'number',
        description:
          '<p>maximum number of items per page. If value less than 1 will display all items on one page</p>\n'
      },
      {
        name: 'lastText',
        defaultValue: 'Last',
        type: 'string',
        description: '<p>last button text</p>\n'
      },
      {
        name: 'maxSize',
        type: 'number | undefined',
        description: '<p>limit number for page links in pager</p>\n'
      },
      {
        name: 'nextText',
        defaultValue: 'Next »',
        type: 'string',
        description: '<p>next button text</p>\n'
      },
      {
        name: 'pageBtnClass',
        defaultValue: "''",
        type: 'string',
        description: '<p>add class to <code><li&gt;</code></p>\n'
      },
      {
        name: 'previousText',
        defaultValue: '« Previous',
        type: 'string',
        description: '<p>previous button text</p>\n'
      },
      {
        name: 'rotate',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>if true current page will in the middle of pages list</p>\n'
      },
      {
        name: 'totalItems',
        defaultValue: '0',
        type: 'number',
        description: '<p>total number of items in all pages</p>\n'
      }
    ],
    outputs: [
      {
        name: 'numPages',
        type: 'number',
        description: '<p>fired when total pages count changes, $event:number equals to total pages count</p>\n'
      },
      {
        name: 'pageChanged',
        type: 'PageChangedEvent',
        description:
          '<p>fired when page was changed, $event:{page, itemsPerPage} equals to\nobject with current page index and number of items per page</p>\n'
      }
    ],
    properties: [],
    methods: []
  },
  PageChangedEvent: {
    fileName: 'src/pagination/pagination.component.ts',
    className: 'PageChangedEvent',
    description: '',
    methods: [],
    properties: []
  },
  PaginationComponent: {
    fileName: 'src/pagination/pagination.component.ts',
    className: 'PaginationComponent',
    description: '',
    selector: 'pagination',
    inputs: [
      {
        name: 'align',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>if <code>true</code> aligns each link to the sides of pager</p>\n'
      },
      {
        name: 'boundaryLinks',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if false first and last buttons will be hidden</p>\n'
      },
      {
        name: 'customFirstTemplate',
        type: 'TemplateRef<PaginationLinkContext> | undefined',
        description: '<p>custom template for first link</p>\n'
      },
      {
        name: 'customLastTemplate',
        type: 'TemplateRef<PaginationLinkContext> | undefined',
        description: '<p>custom template for last link</p>\n'
      },
      {
        name: 'customNextTemplate',
        type: 'TemplateRef<PaginationLinkContext> | undefined',
        description: '<p>custom template for next link</p>\n'
      },
      {
        name: 'customPageTemplate',
        type: 'TemplateRef<PaginationNumberLinkContext> | undefined',
        description: '<p>custom template for page link</p>\n'
      },
      {
        name: 'customPreviousTemplate',
        type: 'TemplateRef<PaginationLinkContext> | undefined',
        description: '<p>custom template for previous link</p>\n'
      },
      {
        name: 'directionLinks',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>if false previous and next buttons will be hidden</p>\n'
      },
      {
        name: 'disabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if true pagination component will be disabled</p>\n'
      },
      {
        name: 'firstText',
        type: 'string | undefined',
        description: '<p>first button text</p>\n'
      },
      {
        name: 'itemsPerPage',
        defaultValue: '10',
        type: 'number',
        description:
          '<p>maximum number of items per page. If value less than 1 will display all items on one page</p>\n'
      },
      {
        name: 'lastText',
        type: 'string | undefined',
        description: '<p>last button text</p>\n'
      },
      {
        name: 'maxSize',
        type: 'number | undefined',
        description: '<p>limit number for page links in pager</p>\n'
      },
      {
        name: 'nextText',
        type: 'string | undefined',
        description: '<p>next button text</p>\n'
      },
      {
        name: 'pageBtnClass',
        defaultValue: "''",
        type: 'string',
        description: '<p>add class to <code><li&gt;</code></p>\n'
      },
      {
        name: 'previousText',
        type: 'string | undefined',
        description: '<p>previous button text</p>\n'
      },
      {
        name: 'rotate',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>if true current page will in the middle of pages list</p>\n'
      },
      {
        name: 'totalItems',
        defaultValue: '0',
        type: 'number',
        description: '<p>total number of items in all pages</p>\n'
      }
    ],
    outputs: [
      {
        name: 'numPages',
        type: 'number',
        description: '<p>fired when total pages count changes, $event:number equals to total pages count</p>\n'
      },
      {
        name: 'pageChanged',
        type: 'PageChangedEvent',
        description:
          '<p>fired when page was changed, $event:{page, itemsPerPage} equals to object\nwith current page index and number of items per page</p>\n'
      }
    ],
    properties: [],
    methods: []
  },
  PaginationConfig: {
    fileName: 'src/pagination/pagination.config.ts',
    className: 'PaginationConfig',
    description: '<p>Provides default values for Pagination and pager components</p>\n',
    methods: [],
    properties: [
      {
        name: 'main.boundaryLinks',
        defaultValue: 'false',
        type: 'boolean',
        description: ''
      },
      {
        name: 'main.directionLinks',
        defaultValue: 'true',
        type: 'boolean',
        description: ''
      },
      {
        name: 'main.firstText',
        defaultValue: 'First',
        type: 'string',
        description: ''
      },
      {
        name: 'main.itemsPerPage',
        defaultValue: '10',
        type: 'number',
        description: ''
      },
      {
        name: 'main.lastText',
        defaultValue: 'Last',
        type: 'string',
        description: ''
      },
      {
        name: 'main.nextText',
        defaultValue: 'Next',
        type: 'string',
        description: ''
      },
      {
        name: 'main.pageBtnClass',
        defaultValue: "''",
        type: 'string',
        description: ''
      },
      {
        name: 'main.previousText',
        defaultValue: 'Previous',
        type: 'string',
        description: ''
      },
      {
        name: 'main.rotate',
        defaultValue: 'true',
        type: 'boolean',
        description: ''
      },
      {
        name: 'pager.align',
        defaultValue: 'true',
        type: 'boolean',
        description: ''
      },
      {
        name: 'pager.itemsPerPage',
        defaultValue: '15',
        type: 'number',
        description: ''
      },
      {
        name: 'pager.nextText',
        defaultValue: 'Next »',
        type: 'string',
        description: ''
      },
      {
        name: 'pager.pageBtnClass',
        defaultValue: "''",
        type: 'string',
        description: ''
      },
      {
        name: 'pager.previousText',
        defaultValue: '« Previous',
        type: 'string',
        description: ''
      }
    ]
  },
  PopoverContainerComponent: {
    fileName: 'src/popover/popover-container.component.ts',
    className: 'PopoverContainerComponent',
    description: '',
    selector: 'popover-container',
    inputs: [
      {
        name: 'placement',
        defaultValue: 'undefined',
        type: 'any',
        description: ''
      }
    ],
    outputs: [],
    properties: [],
    methods: []
  },
  PopoverConfig: {
    fileName: 'src/popover/popover.config.ts',
    className: 'PopoverConfig',
    description:
      '<p>Configuration service for the Popover directive.\nYou can inject this service, typically in your root component, and customize\nthe values of its properties in order to provide default values for all the\npopovers used in the application.</p>\n',
    methods: [],
    properties: [
      {
        name: 'adaptivePosition',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>sets disable adaptive position</p>\n'
      },
      {
        name: 'container',
        type: 'string | undefined',
        description: '<p>A selector specifying the element the popover should be appended to.</p>\n'
      },
      {
        name: 'delay',
        defaultValue: '0',
        type: 'number',
        description: '<p>delay before showing the tooltip</p>\n'
      },
      {
        name: 'placement',
        defaultValue: 'top',
        type: 'string',
        description:
          '<p>Placement of a popover. Accepts: &quot;top&quot;, &quot;bottom&quot;, &quot;left&quot;, &quot;right&quot;, &quot;auto&quot;</p>\n'
      },
      {
        name: 'triggers',
        defaultValue: 'click',
        type: 'string',
        description: '<p>Specifies events that should trigger. Supports a space separated list of\nevent names.</p>\n'
      }
    ]
  },
  PopoverDirective: {
    fileName: 'src/popover/popover.directive.ts',
    className: 'PopoverDirective',
    description: '<p>A lightweight, extensible directive for fancy popover creation.</p>\n',
    selector: '[popover]',
    exportAs: 'bs-popover',
    inputs: [
      {
        name: 'adaptivePosition',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>sets disable adaptive position</p>\n'
      },
      {
        name: 'boundariesElement',
        type: '"viewport" | "scrollParent" | "window" | undefined',
        description: ''
      },
      {
        name: 'container',
        type: 'string | undefined',
        description: '<p>A selector specifying the element the popover should be appended to.</p>\n'
      },
      {
        name: 'containerClass',
        type: 'string',
        description: '<p>Css class for popover container</p>\n'
      },
      {
        name: 'delay',
        defaultValue: '0',
        type: 'number',
        description: '<p>Delay before showing the tooltip</p>\n'
      },
      {
        name: 'isOpen',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Returns whether or not the popover is currently being shown</p>\n'
      },
      {
        name: 'outsideClick',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Close popover on outside click</p>\n'
      },
      {
        name: 'placement',
        defaultValue: 'top',
        type: 'AvailableBSPositions',
        description:
          '<p>Placement of a popover. Accepts: &quot;top&quot;, &quot;bottom&quot;, &quot;left&quot;, &quot;right&quot;</p>\n'
      },
      {
        name: 'popover',
        type: 'string | TemplateRef<any> | undefined',
        description: '<p>Content to be displayed as popover.</p>\n'
      },
      {
        name: 'popoverContext',
        type: 'any',
        description: '<p>Context to be used if popover is a template.</p>\n'
      },
      {
        name: 'popoverTitle',
        type: 'string | undefined',
        description: '<p>Title of a popover.</p>\n'
      },
      {
        name: 'triggers',
        defaultValue: 'click',
        type: 'string',
        description: '<p>Specifies events that should trigger. Supports a space separated list of\nevent names.</p>\n'
      }
    ],
    outputs: [
      {
        name: 'isOpenChange',
        type: 'boolean',
        description: '<p>Returns whether or not the popover is currently being shown</p>\n'
      },
      {
        name: 'onHidden',
        type: 'unknown',
        description: '<p>Emits an event when the popover is hidden</p>\n'
      },
      {
        name: 'onShown',
        type: 'unknown',
        description: '<p>Emits an event when the popover is shown</p>\n'
      }
    ],
    properties: [
      {
        name: 'popoverId',
        type: 'number',
        description: '<p>unique id popover - use for aria-describedby</p>\n'
      }
    ],
    methods: [
      {
        name: 'setAriaDescribedBy',
        description: '<p>Set attribute aria-describedBy for element directive and\nset id for the popover</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'show',
        description: '<p>Opens an element’s popover. This is considered a “manual” triggering of\nthe popover.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'hide',
        description: '<p>Closes an element’s popover. This is considered a “manual” triggering of\nthe popover.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'toggle',
        description: '<p>Toggles an element’s popover. This is considered a “manual” triggering of\nthe popover.</p>\n',
        args: [],
        returnType: 'void'
      }
    ]
  },
  Offsets: {
    fileName: 'src/positioning/models/index.ts',
    className: 'Offsets',
    description: '',
    methods: [],
    properties: []
  },
  Data: {
    fileName: 'src/positioning/models/index.ts',
    className: 'Data',
    description: '',
    methods: [],
    properties: []
  },
  Options: {
    fileName: 'src/positioning/models/index.ts',
    className: 'Options',
    description: '',
    methods: [],
    properties: []
  },
  PositioningOptions: {
    fileName: 'src/positioning/positioning.service.ts',
    className: 'PositioningOptions',
    description: '',
    methods: [],
    properties: [
      {
        name: 'appendToBody',
        type: 'boolean | undefined',
        description: '<p>If true component will be attached to body</p>\n'
      },
      {
        name: 'attachment',
        type: 'string | undefined',
        description:
          '<p>A string of the form &#39;vert-attachment horiz-attachment&#39; or &#39;placement&#39;</p>\n<ul>\n<li>placement can be &quot;top&quot;, &quot;bottom&quot;, &quot;left&quot;, &quot;right&quot;\nnot yet supported:</li>\n<li>vert-attachment can be any of &#39;top&#39;, &#39;middle&#39;, &#39;bottom&#39;</li>\n<li>horiz-attachment can be any of &#39;left&#39;, &#39;center&#39;, &#39;right&#39;</li>\n</ul>\n'
      },
      {
        name: 'element',
        type: 'string | HTMLElement | ElementRef<any> | undefined',
        description: '<p>The DOM element, ElementRef, or a selector string of an element which will be moved</p>\n'
      },
      {
        name: 'offset',
        type: 'string | undefined',
        description:
          '<p>A string of the form &#39;vert-offset horiz-offset&#39;</p>\n<ul>\n<li>vert-offset and horiz-offset can be of the form &quot;20px&quot; or &quot;55%&quot;</li>\n</ul>\n'
      },
      {
        name: 'target',
        type: 'string | HTMLElement | ElementRef<any> | undefined',
        description:
          '<p>The DOM element, ElementRef, or a selector string of an element which the element will be attached to</p>\n'
      },
      {
        name: 'targetAttachment',
        type: 'string | undefined',
        description:
          '<p>A string similar to <code>attachment</code>. The one difference is that, if it&#39;s not provided,\n<code>targetAttachment</code> will assume the mirror image of <code>attachment</code>.</p>\n'
      },
      {
        name: 'targetOffset',
        type: 'string | undefined',
        description: '<p>A string similar to <code>offset</code>, but referring to the offset of the target</p>\n'
      }
    ]
  },
  PositioningService: {
    fileName: 'src/positioning/positioning.service.ts',
    className: 'PositioningService',
    description: '',
    methods: [],
    properties: []
  },
  BarComponent: {
    fileName: 'src/progressbar/bar.component.ts',
    className: 'BarComponent',
    description: '',
    selector: 'bar',
    inputs: [
      {
        name: 'animate',
        defaultValue: 'false',
        type: 'boolean | undefined',
        description: '<p>if <code>true</code> changing value of progress bar will be animated</p>\n'
      },
      {
        name: 'max',
        defaultValue: '100',
        type: 'number',
        description: '<p>maximum total value of progress element</p>\n'
      },
      {
        name: 'striped',
        defaultValue: 'false',
        type: 'boolean | undefined',
        description: '<p>If <code>true</code>, striped classes are applied</p>\n'
      },
      {
        name: 'type',
        defaultValue: 'info',
        type: 'ProgressbarType | undefined',
        description:
          '<p>provide one of the four supported contextual classes: <code>success</code>, <code>info</code>, <code>warning</code>, <code>danger</code></p>\n'
      },
      {
        name: 'value',
        defaultValue: '0',
        type: 'number | undefined',
        description: '<p>current value of progress bar</p>\n'
      }
    ],
    outputs: [],
    properties: [],
    methods: []
  },
  BarValue: {
    fileName: 'src/progressbar/progressbar-type.interface.ts',
    className: 'BarValue',
    description: '',
    methods: [],
    properties: []
  },
  ProgressbarComponent: {
    fileName: 'src/progressbar/progressbar.component.ts',
    className: 'ProgressbarComponent',
    description: '',
    selector: 'progressbar',
    inputs: [
      {
        name: 'animate',
        type: 'boolean',
        description: '<p>if <code>true</code> changing value of progress bar will be animated</p>\n'
      },
      {
        name: 'max',
        type: 'number',
        description: '<p>maximum total value of progress element</p>\n'
      },
      {
        name: 'striped',
        type: 'boolean',
        description: '<p>If <code>true</code>, striped classes are applied</p>\n'
      },
      {
        name: 'type',
        type: 'ProgressbarType | undefined',
        description:
          '<p>provide one of the four supported contextual classes: <code>success</code>, <code>info</code>, <code>warning</code>, <code>danger</code></p>\n'
      },
      {
        name: 'value',
        defaultValue: '0',
        type: 'number | BarValue[]',
        description:
          '<p>current value of progress bar. Could be a number or array of objects\nlike {&quot;value&quot;:15,&quot;type&quot;:&quot;info&quot;,&quot;label&quot;:&quot;15 %&quot;}</p>\n'
      }
    ],
    outputs: [],
    properties: [],
    methods: []
  },
  ProgressbarConfig: {
    fileName: 'src/progressbar/progressbar.config.ts',
    className: 'ProgressbarConfig',
    description: '',
    methods: [],
    properties: [
      {
        name: 'animate',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if <code>true</code> changing value of progress bar will be animated</p>\n'
      },
      {
        name: 'max',
        defaultValue: '100',
        type: 'number',
        description: '<p>maximum total value of progress element</p>\n'
      },
      {
        name: 'striped',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>If <code>true</code>, striped classes are applied</p>\n'
      }
    ]
  },
  RatingResults: {
    fileName: 'src/rating/models/index.ts',
    className: 'RatingResults',
    description: '',
    methods: [],
    properties: []
  },
  RatingComponent: {
    fileName: 'src/rating/rating.component.ts',
    className: 'RatingComponent',
    description: '',
    selector: 'rating',
    inputs: [
      {
        name: 'customTemplate',
        type: 'TemplateRef<any> | undefined',
        description: '<p>custom template for icons</p>\n'
      },
      {
        name: 'max',
        defaultValue: '5',
        type: 'number',
        description: '<p>number of icons</p>\n'
      },
      {
        name: 'readonly',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if true will not react on any user events</p>\n'
      },
      {
        name: 'titles',
        defaultValue: '[]',
        type: 'string[]',
        description:
          '<p>array of icons titles, default: ([&quot;one&quot;, &quot;two&quot;, &quot;three&quot;, &quot;four&quot;, &quot;five&quot;])</p>\n'
      }
    ],
    outputs: [
      {
        name: 'onHover',
        type: 'number',
        description: '<p>fired when icon selected, $event:number equals to selected rating</p>\n'
      },
      {
        name: 'onLeave',
        type: 'number',
        description: '<p>fired when icon selected, $event:number equals to previous rating value</p>\n'
      }
    ],
    properties: [
      {
        name: 'ariaLabel',
        defaultValue: 'rating',
        type: 'string',
        description: '<p>aria label for rating</p>\n'
      }
    ],
    methods: []
  },
  RatingConfig: {
    fileName: 'src/rating/rating.config.ts',
    className: 'RatingConfig',
    description: '<p>Default values provider for rating</p>\n',
    methods: [],
    properties: [
      {
        name: 'ariaLabel',
        defaultValue: 'rating',
        type: 'string',
        description: '<p>aria label for rating</p>\n'
      }
    ]
  },
  Schema: {
    fileName: 'src/schematics/src/ng-add/schema.ts',
    className: 'Schema',
    description: '',
    methods: [],
    properties: []
  },
  availablePaths: {
    fileName: 'src/schematics/src/utils/addStyles.ts',
    className: 'availablePaths',
    description: '',
    methods: [],
    properties: []
  },
  DraggableItemService: {
    fileName: 'src/sortable/draggable-item.service.ts',
    className: 'DraggableItemService',
    description: '',
    methods: [],
    properties: []
  },
  DraggableItem: {
    fileName: 'src/sortable/draggable-item.ts',
    className: 'DraggableItem',
    description: '',
    methods: [],
    properties: []
  },
  SortableComponent: {
    fileName: 'src/sortable/sortable.component.ts',
    className: 'SortableComponent',
    description: '',
    selector: 'bs-sortable',
    exportAs: 'bs-sortable',
    inputs: [
      {
        name: 'fieldName',
        type: 'string | undefined',
        description: '<p>field name if input array consists of objects</p>\n'
      },
      {
        name: 'itemActiveClass',
        defaultValue: "''",
        type: 'string',
        description: '<p>class name for active item</p>\n'
      },
      {
        name: 'itemActiveStyle',
        defaultValue: '{}',
        type: 'Record<string, string>',
        description: '<p>style object for active item</p>\n'
      },
      {
        name: 'itemClass',
        defaultValue: "''",
        type: 'string',
        description: '<p>class name for item</p>\n'
      },
      {
        name: 'itemStyle',
        defaultValue: '{}',
        type: 'Record<string, string>',
        description: '<p>style object for item</p>\n'
      },
      {
        name: 'itemTemplate',
        type: 'TemplateRef<unknown> | undefined',
        description: '<p>used to specify a custom item template. Template variables: item and index;</p>\n'
      },
      {
        name: 'placeholderClass',
        defaultValue: "''",
        type: 'string',
        description: '<p>class name for placeholder</p>\n'
      },
      {
        name: 'placeholderItem',
        defaultValue: "''",
        type: 'string',
        description: '<p>placeholder item which will be shown if collection is empty</p>\n'
      },
      {
        name: 'placeholderStyle',
        defaultValue: '{}',
        type: 'Record<string, string>',
        description: '<p>style object for placeholder</p>\n'
      },
      {
        name: 'wrapperClass',
        defaultValue: "''",
        type: 'string',
        description: '<p>class name for items wrapper</p>\n'
      },
      {
        name: 'wrapperStyle',
        defaultValue: '{}',
        type: 'Record<string, string>',
        description: '<p>style object for items wrapper</p>\n'
      }
    ],
    outputs: [
      {
        name: 'onChange',
        type: 'unknown[]',
        description:
          '<p>fired on array change (reordering, insert, remove), same as <code>ngModelChange</code>.\nReturns new items collection as a payload.</p>\n'
      }
    ],
    properties: [],
    methods: []
  },
  SortableItem: {
    fileName: 'src/sortable/sortable.component.ts',
    className: 'SortableItem',
    description: '',
    methods: [],
    properties: []
  },
  NgTranscludeDirective: {
    fileName: 'src/tabs/ng-transclude.directive.ts',
    className: 'NgTranscludeDirective',
    description: '',
    selector: '[ngTransclude]',
    inputs: [
      {
        name: 'ngTransclude',
        type: 'TemplateRef<any> | undefined',
        description: ''
      }
    ],
    outputs: [],
    properties: [],
    methods: []
  },
  TabHeadingDirective: {
    fileName: 'src/tabs/tab-heading.directive.ts',
    className: 'TabHeadingDirective',
    description: '<p>Should be used to mark <ng-template> element as a template for tab heading</p>\n',
    selector: '[tabHeading]',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  TabDirective: {
    fileName: 'src/tabs/tab.directive.ts',
    className: 'TabDirective',
    description: '',
    selector: 'tab, [tab]',
    exportAs: 'tab',
    inputs: [
      {
        name: 'active',
        defaultValue: 'undefined',
        type: 'boolean | undefined',
        description: '<p>tab active state - can be set via input</p>\n'
      },
      {
        name: 'customClass',
        defaultValue: 'undefined',
        type: 'string | undefined',
        description: '<p>if set, will be added to the tab&#39;s class attribute. Multiple classes are supported.</p>\n'
      },
      {
        name: 'disabled',
        defaultValue: 'false',
        type: 'boolean',
        description: ''
      },
      {
        name: 'heading',
        type: 'string | undefined',
        description: '<p>tab header text</p>\n'
      },
      {
        name: 'id',
        defaultValue: 'undefined',
        type: 'string | undefined',
        description: ''
      },
      {
        name: 'removable',
        defaultValue: 'false',
        type: 'boolean',
        description: ''
      },
      {
        name: 'tabOrder',
        defaultValue: 'undefined',
        type: 'number | undefined',
        description: ''
      }
    ],
    outputs: [
      {
        name: 'deselect',
        type: 'TabDirective',
        description:
          '<p>fired when tab became inactive, $event:Tab equals to deselected instance of Tab component</p>\n'
      },
      {
        name: 'removed',
        type: 'TabDirective',
        description: '<p>fired before tab will be removed, $event:Tab equals to instance of removed tab</p>\n'
      },
      {
        name: 'selectTab',
        type: 'TabDirective',
        description: '<p>fired when tab became active, $event:Tab equals to selected instance of Tab component</p>\n'
      }
    ],
    properties: [
      {
        name: 'active',
        type: 'boolean | undefined',
        description: '<p>tab active state toggle</p>\n'
      },
      {
        name: 'disabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if true tab can not be activated</p>\n'
      },
      {
        name: 'id',
        type: 'string | undefined',
        description:
          '<p>tab id. The same id with suffix &#39;-link&#39; will be added to the corresponding &lt;li&gt; element</p>\n'
      },
      {
        name: 'removable',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if true tab can be removable, additional button will appear</p>\n'
      },
      {
        name: 'tabOrder',
        type: 'number | undefined',
        description: '<p>tab order for sorting when using dynamic tabs with *ngIf</p>\n'
      }
    ],
    methods: []
  },
  TabsetComponent: {
    fileName: 'src/tabs/tabset.component.ts',
    className: 'TabsetComponent',
    description: '',
    selector: 'tabset',
    inputs: [
      {
        name: 'justified',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if true tabs fill the container and have a consistent width</p>\n'
      },
      {
        name: 'type',
        type: 'string',
        description: '<p>navigation context class: &#39;tabs&#39; or &#39;pills&#39;</p>\n'
      },
      {
        name: 'vertical',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if true tabs will be placed vertically</p>\n'
      }
    ],
    outputs: [],
    properties: [
      {
        name: 'ariaLabel',
        defaultValue: 'Tabs',
        type: 'string',
        description: '<p>aria label for tab list</p>\n'
      }
    ],
    methods: []
  },
  TabsetConfig: {
    fileName: 'src/tabs/tabset.config.ts',
    className: 'TabsetConfig',
    description: '',
    methods: [],
    properties: [
      {
        name: 'ariaLabel',
        defaultValue: 'Tabs',
        type: 'string',
        description: '<p>aria label for tab list</p>\n'
      },
      {
        name: 'isKeysAllowed',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>provides possibility to set keyNavigations enable or disable, by default is enable</p>\n'
      },
      {
        name: 'type',
        defaultValue: 'tabs',
        type: 'string',
        description: '<p>provides default navigation context class: &#39;tabs&#39; or &#39;pills&#39;</p>\n'
      }
    ]
  },
  ControlValueAccessorModel: {
    fileName: 'src/timepicker/models/index.ts',
    className: 'ControlValueAccessorModel',
    description: '',
    methods: [],
    properties: []
  },
  TimepickerActions: {
    fileName: 'src/timepicker/reducer/timepicker.actions.ts',
    className: 'TimepickerActions',
    description: '',
    methods: [],
    properties: []
  },
  TimepickerState: {
    fileName: 'src/timepicker/reducer/timepicker.reducer.ts',
    className: 'TimepickerState',
    description: '',
    methods: [],
    properties: []
  },
  TimepickerStore: {
    fileName: 'src/timepicker/reducer/timepicker.store.ts',
    className: 'TimepickerStore',
    description: '',
    methods: [],
    properties: []
  },
  TimepickerComponent: {
    fileName: 'src/timepicker/timepicker.component.ts',
    className: 'TimepickerComponent',
    description: '',
    selector: 'timepicker',
    inputs: [
      {
        name: 'arrowkeys',
        type: 'boolean',
        description:
          '<p>if true the values of hours and minutes can be changed using the up/down arrow keys on the keyboard</p>\n'
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: '<p>if true hours and minutes fields will be disabled</p>\n'
      },
      {
        name: 'hoursPlaceholder',
        type: 'string',
        description: '<p>placeholder for hours field in timepicker</p>\n'
      },
      {
        name: 'hourStep',
        type: 'number',
        description: '<p>hours change step</p>\n'
      },
      {
        name: 'max',
        type: 'Date | undefined',
        description: '<p>maximum time user can select</p>\n'
      },
      {
        name: 'meridians',
        type: 'string[]',
        description: '<p>meridian labels based on locale</p>\n'
      },
      {
        name: 'min',
        type: 'Date | undefined',
        description: '<p>minimum time user can select</p>\n'
      },
      {
        name: 'minutesPlaceholder',
        type: 'string',
        description: '<p>placeholder for minutes field in timepicker</p>\n'
      },
      {
        name: 'minuteStep',
        type: 'number',
        description: '<p>minutes change step</p>\n'
      },
      {
        name: 'mousewheel',
        type: 'boolean',
        description: '<p>if true scroll inside hours and minutes inputs will change time</p>\n'
      },
      {
        name: 'readonlyInput',
        type: 'boolean',
        description: '<p>if true hours and minutes fields will be readonly</p>\n'
      },
      {
        name: 'secondsPlaceholder',
        type: 'string',
        description: '<p>placeholder for seconds field in timepicker</p>\n'
      },
      {
        name: 'secondsStep',
        type: 'number',
        description: '<p>seconds change step</p>\n'
      },
      {
        name: 'showMeridian',
        type: 'boolean',
        description: '<p>if true meridian button will be shown</p>\n'
      },
      {
        name: 'showMinutes',
        type: 'boolean',
        description: '<p>show minutes in timepicker</p>\n'
      },
      {
        name: 'showSeconds',
        type: 'boolean',
        description: '<p>show seconds in timepicker</p>\n'
      },
      {
        name: 'showSpinners',
        type: 'boolean',
        description: '<p>if true spinner arrows above and below the inputs will be shown</p>\n'
      }
    ],
    outputs: [
      {
        name: 'isValid',
        type: 'boolean',
        description: '<p>emits true if value is a valid date</p>\n'
      },
      {
        name: 'meridianChange',
        type: 'string',
        description: '<p>emits value of meridian</p>\n'
      }
    ],
    properties: [],
    methods: []
  },
  TimepickerConfig: {
    fileName: 'src/timepicker/timepicker.config.ts',
    className: 'TimepickerConfig',
    description: '<p>Provides default configuration values for timepicker</p>\n',
    methods: [],
    properties: [
      {
        name: 'allowEmptyTime',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if true emptyTime is not marked as invalid</p>\n'
      },
      {
        name: 'ariaLabelHours',
        defaultValue: 'hours',
        type: 'string',
        description: '<p>hours aria label</p>\n'
      },
      {
        name: 'ariaLabelMinutes',
        defaultValue: 'minutes',
        type: 'string',
        description: '<p>minutes aria label</p>\n'
      },
      {
        name: 'ariaLabelSeconds',
        defaultValue: 'seconds',
        type: 'string',
        description: '<p>seconds aria label</p>\n'
      },
      {
        name: 'arrowkeys',
        defaultValue: 'true',
        type: 'boolean',
        description:
          '<p>if true the values of hours and minutes can be changed using the up/down arrow keys on the keyboard</p>\n'
      },
      {
        name: 'disabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if true hours and minutes fields will be disabled</p>\n'
      },
      {
        name: 'hoursPlaceholder',
        defaultValue: 'HH',
        type: 'string',
        description: '<p>placeholder for hours field in timepicker</p>\n'
      },
      {
        name: 'hourStep',
        defaultValue: '1',
        type: 'number',
        description: '<p>hours change step</p>\n'
      },
      {
        name: 'max',
        type: 'Date | undefined',
        description: '<p>maximum time user can select</p>\n'
      },
      {
        name: 'meridians',
        type: 'string[]',
        description: '<p>meridian labels based on locale</p>\n'
      },
      {
        name: 'min',
        type: 'Date | undefined',
        description: '<p>minimum time user can select</p>\n'
      },
      {
        name: 'minutesPlaceholder',
        defaultValue: 'MM',
        type: 'string',
        description: '<p>placeholder for minutes field in timepicker</p>\n'
      },
      {
        name: 'minuteStep',
        defaultValue: '5',
        type: 'number',
        description: '<p>minutes change step</p>\n'
      },
      {
        name: 'mousewheel',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>if true scroll inside hours and minutes inputs will change time</p>\n'
      },
      {
        name: 'readonlyInput',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if true hours and minutes fields will be readonly</p>\n'
      },
      {
        name: 'secondsPlaceholder',
        defaultValue: 'SS',
        type: 'string',
        description: '<p>placeholder for seconds field in timepicker</p>\n'
      },
      {
        name: 'secondsStep',
        defaultValue: '10',
        type: 'number',
        description: '<p>seconds changes step</p>\n'
      },
      {
        name: 'showMeridian',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>if true works in 12H mode and displays AM/PM. If false works in 24H mode and hides AM/PM</p>\n'
      },
      {
        name: 'showMinutes',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>show minutes in timepicker</p>\n'
      },
      {
        name: 'showSeconds',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>show seconds in timepicker</p>\n'
      },
      {
        name: 'showSpinners',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>if true spinner arrows above and below the inputs will be shown</p>\n'
      }
    ]
  },
  Time: {
    fileName: 'src/timepicker/timepicker.models.ts',
    className: 'Time',
    description: '',
    methods: [],
    properties: []
  },
  TimepickerControls: {
    fileName: 'src/timepicker/timepicker.models.ts',
    className: 'TimepickerControls',
    description: '',
    methods: [],
    properties: []
  },
  TimepickerComponentState: {
    fileName: 'src/timepicker/timepicker.models.ts',
    className: 'TimepickerComponentState',
    description: '',
    methods: [],
    properties: []
  },
  TimeChangeEvent: {
    fileName: 'src/timepicker/timepicker.models.ts',
    className: 'TimeChangeEvent',
    description: '',
    methods: [],
    properties: []
  },
  TooltipContainerComponent: {
    fileName: 'src/tooltip/tooltip-container.component.ts',
    className: 'TooltipContainerComponent',
    description: '',
    selector: 'bs-tooltip-container',
    inputs: [],
    outputs: [],
    properties: [],
    methods: []
  },
  TooltipConfig: {
    fileName: 'src/tooltip/tooltip.config.ts',
    className: 'TooltipConfig',
    description: '<p>Default values provider for tooltip</p>\n',
    methods: [],
    properties: [
      {
        name: 'adaptivePosition',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>sets disable adaptive position</p>\n'
      },
      {
        name: 'container',
        type: 'string | undefined',
        description: '<p>a selector specifying the element the tooltip should be appended to.</p>\n'
      },
      {
        name: 'delay',
        defaultValue: '0',
        type: 'number',
        description: '<p>delay before showing the tooltip</p>\n'
      },
      {
        name: 'placement',
        defaultValue: 'top',
        type: 'string',
        description:
          '<p>tooltip placement, supported positions: &#39;top&#39;, &#39;bottom&#39;, &#39;left&#39;, &#39;right&#39;</p>\n'
      },
      {
        name: 'triggers',
        defaultValue: 'hover focus',
        type: 'string',
        description: '<p>array of event names which triggers tooltip opening</p>\n'
      }
    ]
  },
  TooltipDirective: {
    fileName: 'src/tooltip/tooltip.directive.ts',
    className: 'TooltipDirective',
    description: '',
    selector: '[tooltip], [tooltipHtml]',
    exportAs: 'bs-tooltip',
    inputs: [
      {
        name: 'adaptivePosition',
        type: 'boolean',
        description: '<p>sets disable adaptive position</p>\n'
      },
      {
        name: 'boundariesElement',
        type: '"viewport" | "scrollParent" | "window" | undefined',
        description: ''
      },
      {
        name: 'container',
        type: 'string | undefined',
        description: '<p>A selector specifying the element the tooltip should be appended to.</p>\n'
      },
      {
        name: 'containerClass',
        defaultValue: "''",
        type: 'string',
        description: '<p>Css class for tooltip container</p>\n'
      },
      {
        name: 'delay',
        type: 'number',
        description: '<p>Delay before showing the tooltip</p>\n'
      },
      {
        name: 'isDisabled',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>Allows to disable tooltip</p>\n'
      },
      {
        name: 'placement',
        type: 'AvailableBSPositions',
        description:
          '<p>Placement of a tooltip. Accepts: &quot;top&quot;, &quot;bottom&quot;, &quot;left&quot;, &quot;right&quot;</p>\n'
      },
      {
        name: 'tooltip',
        type: 'string | TemplateRef<unknown> | undefined',
        description: '<p>Content to be displayed as tooltip.</p>\n'
      },
      {
        name: 'tooltipAnimation',
        defaultValue: 'true',
        type: 'boolean',
        description: ''
      },
      {
        name: 'tooltipAppendToBody',
        defaultValue: 'undefined',
        type: 'boolean | undefined',
        description: ''
      },
      {
        name: 'tooltipClass',
        defaultValue: 'undefined',
        type: 'string | undefined',
        description: ''
      },
      {
        name: 'tooltipContext',
        defaultValue: 'undefined',
        type: 'undefined',
        description: ''
      },
      {
        name: 'tooltipEnable',
        defaultValue: 'undefined',
        type: 'boolean | undefined',
        description: ''
      },
      {
        name: 'tooltipFadeDuration',
        defaultValue: '150',
        type: 'number',
        description: ''
      },
      {
        name: 'tooltipHtml',
        defaultValue: 'undefined',
        type: 'string | TemplateRef<unknown> | undefined',
        description: ''
      },
      {
        name: 'tooltipIsOpen',
        defaultValue: 'undefined',
        type: 'boolean | undefined',
        description: ''
      },
      {
        name: 'tooltipPlacement',
        defaultValue: 'undefined',
        type: 'any',
        description: ''
      },
      {
        name: 'tooltipPopupDelay',
        defaultValue: 'undefined',
        type: 'number | undefined',
        description: ''
      },
      {
        name: 'tooltipTrigger',
        defaultValue: 'undefined',
        type: 'string | string[] | undefined',
        description: ''
      },
      {
        name: 'triggers',
        type: 'string',
        description: '<p>Specifies events that should trigger. Supports a space separated list of\nevent names.</p>\n'
      }
    ],
    outputs: [
      {
        name: 'tooltipChange',
        type: 'string | TemplateRef<unknown> | undefined',
        description: '<p>Content to be displayed as tooltip.</p>\n'
      },
      {
        name: 'tooltipStateChanged',
        type: 'boolean',
        description: ''
      }
    ],
    properties: [
      {
        name: 'isOpen',
        type: 'boolean',
        description: '<p>Returns whether or not the tooltip is currently being shown</p>\n'
      },
      {
        name: 'onHidden',
        type: 'EventEmitter<unknown>',
        description: '<p>Emits an event when the tooltip is hidden</p>\n'
      },
      {
        name: 'onShown',
        type: 'EventEmitter<unknown>',
        description: '<p>Emits an event when the tooltip is shown</p>\n'
      }
    ],
    methods: [
      {
        name: 'toggle',
        description:
          '<p>Toggles an element&#39;s tooltip. This is considered a &quot;manual&quot; triggering of\nthe tooltip.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'show',
        description:
          '<p>Opens an element&#39;s tooltip. This is considered a &quot;manual&quot; triggering of\nthe tooltip.</p>\n',
        args: [],
        returnType: 'void'
      },
      {
        name: 'hide',
        description:
          '<p>Closes an element&#39;s tooltip. This is considered a &quot;manual&quot; triggering of\nthe tooltip.</p>\n',
        args: [],
        returnType: 'void'
      }
    ]
  },
  TypeaheadOptionListContext: {
    fileName: 'src/typeahead/models/index.ts',
    className: 'TypeaheadOptionListContext',
    description:
      '<p>A context for the <code>optionsListTemplate</code>\ninput template in case you want to override default one</p>\n',
    methods: [],
    properties: [
      {
        name: '$implicit',
        type: 'TypeaheadTemplateMethods',
        description: '<p>Typeahead template methods</p>\n'
      },
      {
        name: 'itemTemplate',
        type: 'TemplateRef<TypeaheadOptionItemContext>',
        description: '<p>Item template</p>\n'
      },
      {
        name: 'matches',
        type: 'TypeaheadMatch<any>[]',
        description: '<p>All matches</p>\n'
      },
      {
        name: 'query',
        type: 'string | string[]',
        description: '<p>Search query</p>\n'
      }
    ]
  },
  TypeaheadOptionItemContext: {
    fileName: 'src/typeahead/models/index.ts',
    className: 'TypeaheadOptionItemContext',
    description:
      '<p>A context for the <code>typeaheadItemTemplate</code>\ninput template in case you want to override default one</p>\n',
    methods: [],
    properties: [
      {
        name: 'index',
        type: 'number',
        description: '<p>Item index</p>\n'
      },
      {
        name: 'item',
        type: 'unknown',
        description: '<p>Item</p>\n'
      },
      {
        name: 'match',
        type: 'TypeaheadMatch<any>',
        description: '<p>Typeahead match</p>\n'
      },
      {
        name: 'query',
        type: 'string | string[]',
        description: '<p>Search query</p>\n'
      }
    ]
  },
  TypeaheadTemplateMethods: {
    fileName: 'src/typeahead/models/index.ts',
    className: 'TypeaheadTemplateMethods',
    description: '<p>Methods for <code>optionsListTemplate</code> context</p>\n',
    methods: [
      {
        name: 'selectMatch',
        description: '<p>Function to select an option by click event</p>\n',
        args: [
          {
            name: 'value',
            type: 'TypeaheadMatch<any>'
          },
          {
            name: 'e',
            type: 'Event | undefined'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'selectActive',
        description: '<p>Function to select an option by mouseenter event</p>\n',
        args: [
          {
            name: 'value',
            type: 'TypeaheadMatch<any>'
          }
        ],
        returnType: 'void'
      },
      {
        name: 'isActive',
        description: '<p>Function to check if an option is active</p>\n',
        args: [
          {
            name: 'value',
            type: 'TypeaheadMatch<any>'
          }
        ],
        returnType: 'boolean'
      }
    ],
    properties: []
  },
  TypeaheadContainerComponent: {
    fileName: 'src/typeahead/typeahead-container.component.ts',
    className: 'TypeaheadContainerComponent',
    description: '',
    selector: 'typeahead-container',
    inputs: [],
    outputs: [
      {
        name: 'activeChange',
        type: 'string',
        description: ''
      }
    ],
    properties: [],
    methods: []
  },
  TypeaheadOrder: {
    fileName: 'src/typeahead/typeahead-order.class.ts',
    className: 'TypeaheadOrder',
    description: '',
    methods: [],
    properties: [
      {
        name: 'direction',
        type: '"asc" | "desc"',
        description: '<p>ordering direction, could be &#39;asc&#39; or &#39;desc&#39;</p>\n'
      },
      {
        name: 'field',
        type: 'string | undefined',
        description: '<p>field for sorting</p>\n'
      }
    ]
  },
  TypeaheadConfig: {
    fileName: 'src/typeahead/typeahead.config.ts',
    className: 'TypeaheadConfig',
    description: '<p>Default values provider for typeahead</p>\n',
    methods: [],
    properties: [
      {
        name: 'adaptivePosition',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>sets use adaptive position</p>\n'
      },
      {
        name: 'cancelRequestOnFocusLost',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>if true, typeahead will cancel async request on blur</p>\n'
      },
      {
        name: 'hideResultsOnBlur',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>used to hide results on blur</p>\n'
      },
      {
        name: 'isAnimated',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>turn on/off animation</p>\n'
      },
      {
        name: 'isFirstItemActive',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>used to active/inactive the first item in typeahead container</p>\n'
      },
      {
        name: 'minLength',
        defaultValue: '1',
        type: 'number',
        description:
          '<p>used to choose set minimal no of characters that needs to\nbe entered before typeahead kicks-in</p>\n'
      },
      {
        name: 'selectFirstItem',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>used to choose the first item in typeahead container</p>\n'
      },
      {
        name: 'selectItemOnBlur',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>used to choose item on blur event</p>\n'
      }
    ]
  },
  TypeaheadDirective: {
    fileName: 'src/typeahead/typeahead.directive.ts',
    className: 'TypeaheadDirective',
    description: '',
    selector: '[typeahead]',
    exportAs: 'bs-typeahead',
    inputs: [
      {
        name: 'adaptivePosition',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>sets use adaptive position</p>\n'
      },
      {
        name: 'container',
        type: 'string | undefined',
        description: '<p>A selector specifying the element the typeahead should be appended to.</p>\n'
      },
      {
        name: 'dropup',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>This attribute indicates that the dropdown should be opened upwards</p>\n'
      },
      {
        name: 'isAnimated',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>turn on/off animation</p>\n'
      },
      {
        name: 'optionsListTemplate',
        type: 'TemplateRef<TypeaheadOptionListContext> | undefined',
        description:
          '<p>used to specify a custom options list template.\nTemplate variables: matches, itemTemplate, query</p>\n'
      },
      {
        name: 'typeahead',
        type: 'TypeaheadOptionArr | undefined',
        description:
          '<p>options source, can be Array of strings, objects or\nan Observable for external matching process</p>\n'
      },
      {
        name: 'typeaheadAsync',
        type: 'boolean | undefined',
        description:
          '<p>should be used only in case of typeahead attribute is Observable of array.\nIf true - loading of options will be async, otherwise - sync.\ntrue make sense if options array is large.</p>\n'
      },
      {
        name: 'typeaheadGroupField',
        type: 'string | undefined',
        description:
          '<p>when options source is an array of objects, the name of field that\ncontains the group value, matches are grouped by this field when set.</p>\n'
      },
      {
        name: 'typeaheadHideResultsOnBlur',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>used to hide result on blur</p>\n'
      },
      {
        name: 'typeaheadIsFirstItemActive',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>makes active first item in a list</p>\n'
      },
      {
        name: 'typeaheadItemTemplate',
        type: 'TemplateRef<TypeaheadOptionItemContext> | undefined',
        description:
          '<p>used to specify a custom item template.\nTemplate variables exposed are called item and index;</p>\n'
      },
      {
        name: 'typeaheadLatinize',
        defaultValue: 'true',
        type: 'boolean',
        description: '<p>match latin symbols.\nIf true the word súper would match super and vice versa.</p>\n'
      },
      {
        name: 'typeaheadMinLength',
        defaultValue: '1',
        type: 'number',
        description:
          '<p>minimal no of characters that needs to be entered before\ntypeahead kicks-in. When set to 0, typeahead shows on focus with full\nlist of options (limited as normal by typeaheadOptionsLimit)</p>\n'
      },
      {
        name: 'typeaheadMultipleSearch',
        type: 'boolean | undefined',
        description:
          '<p>Can be used to conduct a search of multiple items and have suggestion not for the\nwhole value of the input but for the value that comes after a delimiter provided via\ntypeaheadMultipleSearchDelimiters attribute. This option can only be used together with\ntypeaheadSingleWords option if typeaheadWordDelimiters and typeaheadPhraseDelimiters\nare different from typeaheadMultipleSearchDelimiters to avoid conflict in determining\nwhen to delimit multiple searches and when a single word.</p>\n'
      },
      {
        name: 'typeaheadMultipleSearchDelimiters',
        defaultValue: ',',
        type: 'string',
        description:
          '<p>should be used only in case typeaheadMultipleSearch attribute is true.\nSets the multiple search delimiter to know when to start a new search. Defaults to comma.\nIf space needs to be used, then explicitly set typeaheadWordDelimiters to something else than space\nbecause space is used by default OR set typeaheadSingleWords attribute to false if you don&#39;t need\nto use it together with multiple search.</p>\n'
      },
      {
        name: 'typeaheadOptionField',
        type: 'string | undefined',
        description:
          '<p>when options source is an array of objects, the name of field\nthat contains the options value, we use array item as option in case\nof this field is missing. Supports nested properties and methods.</p>\n'
      },
      {
        name: 'typeaheadOptionsInScrollableView',
        defaultValue: '5',
        type: 'number',
        description: '<p>specifies number of options to show in scroll view</p>\n'
      },
      {
        name: 'typeaheadOptionsLimit',
        type: 'number | undefined',
        description: '<p>maximum length of options items list. The default value is 20</p>\n'
      },
      {
        name: 'typeaheadOrderBy',
        type: 'TypeaheadOrder | undefined',
        description:
          '<p>Used to specify a custom order of matches. When options source is an array of objects\na field for sorting has to be set up. In case of options source is an array of string,\na field for sorting is absent. The ordering direction could be changed to ascending or descending.</p>\n'
      },
      {
        name: 'typeaheadPhraseDelimiters',
        defaultValue: '\'"',
        type: 'string',
        description:
          '<p>should be used only in case typeaheadSingleWords attribute is true.\nSets the word delimiter to match exact phrase.\nDefaults to simple and double quotes.</p>\n'
      },
      {
        name: 'typeaheadScrollable',
        defaultValue: 'false',
        type: 'boolean',
        description: '<p>specifies if typeahead is scrollable</p>\n'
      },
      {
        name: 'typeaheadSelectFirstItem',
        defaultValue: 'true',
        type: 'boolean',
        description:
          '<p>fired when an options list was opened and the user clicked Tab\nIf a value equal true, it will be chosen first or active item in the list\nIf value equal false, it will be chosen an active item in the list or nothing</p>\n'
      },
      {
        name: 'typeaheadSingleWords',
        defaultValue: 'true',
        type: 'boolean',
        description:
          '<p>Can be use to search words by inserting a single white space between each characters\nfor example &#39;C a l i f o r n i a&#39; will match &#39;California&#39;.</p>\n'
      },
      {
        name: 'typeaheadWaitMs',
        defaultValue: '0',
        type: 'number',
        description: '<p>minimal wait time after last character typed before typeahead kicks-in</p>\n'
      },
      {
        name: 'typeaheadWordDelimiters',
        defaultValue: ' ',
        type: 'string',
        description:
          '<p>should be used only in case typeaheadSingleWords attribute is true.\nSets the word delimiter to break words. Defaults to space.</p>\n'
      }
    ],
    outputs: [
      {
        name: 'typeaheadLoading',
        type: 'boolean',
        description:
          '<p>fired when &#39;busy&#39; state of this component was changed,\nfired on async mode only, returns boolean</p>\n'
      },
      {
        name: 'typeaheadNoResults',
        type: 'boolean',
        description: '<p>fired on every key event and returns true\nin case of matches are not detected</p>\n'
      },
      {
        name: 'typeaheadOnBlur',
        type: 'TypeaheadMatch<any> | undefined',
        description: '<p>fired when blur event occurs. returns the active item</p>\n'
      },
      {
        name: 'typeaheadOnPreview',
        type: 'TypeaheadMatch<any> | undefined',
        description: '<p>fired when option was previewed, return object with data of this option.</p>\n'
      },
      {
        name: 'typeaheadOnSelect',
        type: 'TypeaheadMatch<any>',
        description: '<p>fired when option was selected, return object with data of this option.</p>\n'
      }
    ],
    properties: [
      {
        name: 'activeDescendant',
        type: 'string | undefined',
        description:
          '<p>if false don&#39;t focus the input element the typeahead directive is associated with on selection</p>\n'
      }
    ],
    methods: []
  },
  ListNode: {
    fileName: 'src/utils/linked-list.class.ts',
    className: 'ListNode',
    description: '',
    methods: [],
    properties: []
  },
  IObjectKeys: {
    fileName: 'src/utils/theme-provider.ts',
    className: 'IObjectKeys',
    description: '',
    methods: [],
    properties: []
  },
  IBsVersion: {
    fileName: 'src/utils/theme-provider.ts',
    className: 'IBsVersion',
    description: '',
    methods: [],
    properties: []
  },
  TransitionFinishedRef: {
    fileName: 'src/utils/transition-animation.ts',
    className: 'TransitionFinishedRef',
    description: '',
    methods: [
      {
        name: 'cancel',
        description:
          '<p>Removes the transitionend listener and clears the fallback timeout. Never calls onFinish. Idempotent.</p>\n',
        args: [],
        returnType: 'void'
      }
    ],
    properties: []
  },
  ExpandAnimationOptions: {
    fileName: 'src/utils/transition-animation.ts',
    className: 'ExpandAnimationOptions',
    description: '',
    methods: [],
    properties: [
      {
        name: 'durationMs',
        type: 'number',
        description: '<p>Transition duration in ms; drives the fallback timeout.</p>\n'
      },
      {
        name: 'manageDisplay',
        type: 'boolean | undefined',
        description: '<p>Set <code>display: block</code> before animating and remove it when finished.</p>\n'
      },
      {
        name: 'onDone',
        type: '(() => void) | undefined',
        description:
          '<p>Called after the inline styles are cleaned up. Not called when the animation is cancelled.</p>\n'
      },
      {
        name: 'property',
        type: '"height" | "max-height" | undefined',
        description:
          '<p>CSS property to animate. <code>max-height</code> avoids conflicts with <code>height</code> bindings. Default: <code>height</code>.</p>\n'
      },
      {
        name: 'timing',
        type: 'string',
        description: '<p>CSS transition timing, e.g. <code>&#39;220ms cubic-bezier(0, 0, 0.2, 1)&#39;</code>.</p>\n'
      },
      {
        name: 'useRaf',
        type: 'boolean | undefined',
        description:
          '<p>Set the target size inside a requestAnimationFrame instead of synchronously after the reflow.</p>\n'
      }
    ]
  },
  ZoneStatic: {
    fileName: 'src/utils/zone-root.ts',
    className: 'ZoneStatic',
    description: '',
    methods: [],
    properties: []
  }
};
