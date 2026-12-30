import {
  AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck,
  EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges,
} from '@angular/core';
import { Student } from './student.service';

// Child component and reusable StudentCard
@Component({
  selector: 'app-student-card',
  template: `
    <div style="border: 1px solid gray; padding: 8px; margin: 6px 0">
      <b>{{ student.name }}</b> - {{ student.department }} - {{ student.marks }}
      <button (click)="picked.emit(student)">Select</button>
    </div>
  `,
})
export class StudentCard implements OnChanges, OnInit, DoCheck, AfterContentInit,
  AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input({ required: true }) student!: Student;            // parent to child
  @Output() picked = new EventEmitter<Student>();          // child to parent

  ngOnChanges(changes: SimpleChanges) { console.log('1 ngOnChanges', changes['student'].currentValue); }
  ngOnInit() { console.log('2 ngOnInit', this.student.name); }
  ngDoCheck() { console.log('3 ngDoCheck', this.student.name); }
  ngAfterContentInit() { console.log('4 ngAfterContentInit', this.student.name); }
  ngAfterContentChecked() { console.log('5 ngAfterContentChecked', this.student.name); }
  ngAfterViewInit() { console.log('6 ngAfterViewInit', this.student.name); }
  ngAfterViewChecked() { console.log('7 ngAfterViewChecked', this.student.name); }
  ngOnDestroy() { console.log('8 ngOnDestroy', this.student.name); }
}
