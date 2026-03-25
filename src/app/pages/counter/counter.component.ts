
import { Component } from '@angular/core';

@Component({
    templateUrl: './counter.component.html',
})

export class CounterPageComponent {

    counter = 15;

    incrase(value: number) {
        this.counter += value;
    }

    decrese(value: number) {
        this.counter -= value;
    }

    resetcounter(value: number) {
        this.counter = value;
    }

}