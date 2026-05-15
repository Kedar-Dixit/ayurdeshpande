import { Directive, ElementRef, HostListener, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NgControl, Validators } from '@angular/forms';

@Directive({
  selector: '[appPhoneMask]'
})
export class PhoneMaskDirective implements OnChanges {
  @Input('appPhoneMask') isEnabled: boolean = false;
  @Input('modeChanged') isModeChanged: boolean | Boolean = false;
  inputValue: string = '';
  formattedValue: string = '';
  constructor(private ngControl: NgControl) { }

  ngOnChanges(inputDecoratorValues: SimpleChanges): void {
    if (inputDecoratorValues['isModeChanged']?.currentValue) {
      this.inputValue = '';
      this.formattedValue = '';
    };
  }

  @HostListener('input', ['$event.target.value'])
  onInputChange(value: string) {
    if (this.isEnabled) {
      this.formattedValue = this.inputValue = value.replace(/\D/g, '');
      this.inputValue.length < 10 ? this.ngControl.control?.patchValue(this.inputValue, {
        emitEvent: false,
        emitModelToViewChange: true
      }) : '';
    }
  }

  @HostListener('blur', ['$event']) onBlur() {

    if (this.inputValue.length == 10) {
      this.formattedValue = this.inputValue.substring(0, 2) + '-' + this.inputValue.substring(2, 4) + '-'
        + this.inputValue.substring(4, 6) + '-' + this.inputValue.substring(6, 8) + '-'
        + this.inputValue.substring(8);
      this.ngControl.control?.setValidators([Validators.required, Validators.minLength(10), Validators.maxLength(14)]);
      this.ngControl.control?.updateValueAndValidity();
      this.ngControl.control?.patchValue(this.formattedValue);
    }
  }
} 