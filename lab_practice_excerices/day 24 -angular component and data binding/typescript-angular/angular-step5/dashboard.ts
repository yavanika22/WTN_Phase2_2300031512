import { AfterViewInit, ChangeDetectorRef, Component, inject, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ApiStudent, StudentApiService } from './student-api.service';
import { StudentDialog } from './student-dialog';

@Component({
  selector: 'app-dashboard',
  imports: [MatButtonModule, MatFormFieldModule, MatInputModule, MatPaginatorModule, MatSortModule, MatTableModule],
  template: `
    <h2>Dashboard: {{ source.data.length }} students</h2>
    <p style="color:red">{{ error }}</p>
    <button mat-flat-button (click)="open()">Add Student</button>
    <mat-form-field><mat-label>Search</mat-label>
      <input matInput #q (input)="source.filter = q.value.trim().toLowerCase()" /></mat-form-field>

    <table mat-table [dataSource]="source" matSort>
      @for (c of fields; track c) {
        <ng-container [matColumnDef]="c">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>{{ c }}</th>
          <td mat-cell *matCellDef="let s">{{ s[c] }}</td>
        </ng-container>
      }
      <ng-container matColumnDef="actions">
        <th mat-header-cell *matHeaderCellDef>actions</th>
        <td mat-cell *matCellDef="let s">
          <button mat-button (click)="open(s)">Edit</button>
          <button mat-button (click)="remove(s)">Delete</button>
        </td>
      </ng-container>
      <tr mat-header-row *matHeaderRowDef="columns"></tr>
      <tr mat-row *matRowDef="let row; columns: columns"></tr>
    </table>
    <mat-paginator [pageSize]="5" [pageSizeOptions]="[5, 10, 20]" />
  `,
})
export class Dashboard implements AfterViewInit {
  private api = inject(StudentApiService);
  private dialog = inject(MatDialog);
  private cdr = inject(ChangeDetectorRef);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  fields = ['studentId', 'studentName', 'department', 'email', 'marks'];
  columns = [...this.fields, 'actions'];
  source = new MatTableDataSource<ApiStudent>();
  error = '';

  ngAfterViewInit() {
    this.source.paginator = this.paginator;
    this.source.sort = this.sort;
    this.load();
  }

  load() {
    this.api.getAll().subscribe({
      next: (data) => { this.source.data = data; this.error = ''; this.cdr.markForCheck(); },
      error: () => this.fail('Could not load students'),
    });
  }

  open(student?: ApiStudent) {
    this.dialog.open(StudentDialog, { data: student ?? null }).afterClosed().subscribe((value) => {
      if (!value) return;
      const call = student ? this.api.update({ ...value, studentId: student.studentId }) : this.api.add(value);
      call.subscribe({ next: () => this.load(), error: () => this.fail('Could not save (is the email already used?)') });
    });
  }

  remove(student: ApiStudent) {
    if (!confirm('Delete ' + student.studentName + '?')) return;
    this.api.remove(student.studentId!).subscribe({ next: () => this.load(), error: () => this.fail('Could not delete') });
  }

  private fail(message: string) { this.error = message; this.cdr.markForCheck(); }
}
