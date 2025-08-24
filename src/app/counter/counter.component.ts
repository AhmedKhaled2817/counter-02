import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: false,
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.scss'
})
export class CounterComponent {
  counter:number=5;
  increment(){
    this.counter++;
  }
  decrement(){
    this.counter--;
  }
  getCounterStatus():string{
    return (this.counter>0)? 'positive' : (this.counter<0)? 'negative' : 'natural';
  }
}
