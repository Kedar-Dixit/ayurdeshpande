import { NgModule } from "@angular/core";
import { PhoneMaskDirective } from "./directives/phone-mask.directive";

@NgModule({
    declarations: [PhoneMaskDirective],
    exports: [PhoneMaskDirective]
})

export class SharedModule { } 