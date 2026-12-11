import {
  Component,
  ElementRef,
  TemplateRef,
  contentChild,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'po-dropdown',
  imports: [NgTemplateOutlet],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
  host: {
    '(document:click)': 'dismiss($event)',
  },
})
export class DropdownComponent {
  readonly items = input.required<unknown[]>();
  readonly currentValue = input.required<unknown>();
  readonly hasMinWidth = input<boolean>(true);
  readonly onChangeValue = output<any>();

  private readonly hostRef = inject(ElementRef<HTMLElement>);

  readonly listRowTemplate = contentChild<TemplateRef<unknown>>('row');

  readonly isOpened = signal<boolean>(false);

  toggleDropdown(): void {
    this.isOpened.update((val) => !val);
  }

  changeValue(value: any): void {
    this.onChangeValue.emit(value);
    this.isOpened.set(false);
  }

  dismiss(event: MouseEvent): void {
    if (!this.isOpened()) {
      return;
    }

    const target = event.target as Node | null;
    if (target && !this.hostRef.nativeElement.contains(target)) {
      this.isOpened.set(false);
    }
  }
}
