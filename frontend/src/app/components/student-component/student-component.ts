import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Dialog, DialogModule } from '@angular/cdk/dialog';
import { FormComponent } from '../form-component/form-component';

@Component({
  selector: 'app-student-component',
  templateUrl: './student-component.html',
  styleUrls: ['./student-component.css'],
  standalone: true,
  imports: [
    FormsModule,
  ],
})
export class StudentComponent implements OnInit {
  http = inject(HttpClient);
  cd = inject(ChangeDetectorRef);
  private dialog = inject(Dialog);

  studentList: any[] = [];

  ngOnInit(): void {
    this.getAllStudents();
  }

  // Open modal for adding new student
  openAddModal() {
    const dialogRef = this.dialog.open(FormComponent, {
      width: '600px',
      data: { student: null }
    });

    dialogRef.closed.subscribe(result => {
      if (result) {
        this.saveStudent(result);
      }
    });
  }

  // Open modal for editing existing student
  openEditModal(student: any) {
    const dialogRef = this.dialog.open(FormComponent, {
      width: '600px',
      data: { student: { ...student } }
    });

    dialogRef.closed.subscribe(result => {
      if (result) {
        this.saveStudent(result);
      }
    });
  }

  saveStudent(studentData: any) {
    if (studentData.studentId === 0) {
      // Add new student
      this.http.post('https://localhost:7294/api/StudentMaster', studentData).subscribe({
        next: () => {
          this.getAllStudents();
        },
        error: (err) => console.error(err),
      });
    } else {
      // Update existing student
      this.http.put('https://localhost:7294/api/StudentMaster', studentData).subscribe({
        next: () => {
          this.getAllStudents();
        },
        error: (err) => console.error(err),
      });
    }
  }

  getAllStudents() {
    this.http.get('https://localhost:7294/api/StudentMaster').subscribe({
      next: (result: any) => {
        this.studentList = result;
        this.cd.detectChanges();
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  onDeleteStudent(id: number) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    this.http.delete(`https://localhost:7294/api/StudentMaster/${id}`).subscribe({
      next: () => this.getAllStudents(),
      error: (err) => console.error(err),
    });
  }
}