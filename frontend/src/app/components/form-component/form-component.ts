import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';

@Component({
  selector: 'app-form-component',
  templateUrl: './form-component.html',
  standalone: true,
  imports: [FormsModule, CommonModule],
})
export class FormComponent {
  studentObj: any = {
    studentId: 0,
    studName: '',
    mobileNo: '',
    email: '',
    city: '',
    state: '',
    pincode: '',
    addressLine1: '',
    addressLine2: '',
  };

  // Use @Inject for both parameters
  constructor(
    @Inject(DialogRef) private dialogRef: DialogRef<FormComponent>,
    @Inject(DIALOG_DATA) public data: { student: any }
  ) {
    // If editing existing student, populate the form
    if (data?.student) {
      this.studentObj = { ...data.student };
    }
  }

  onSaveStudent() {
    // Close the dialog and pass the student data back
    this.dialogRef.close(this.studentObj);
  }

  onCancel() {
    // Close without saving
    this.dialogRef.close();
  }

  clearForm() {
    this.studentObj = {
      studentId: 0,
      studName: '',
      mobileNo: '',
      email: '',
      city: '',
      state: '',
      pincode: '',
      addressLine1: '',
      addressLine2: '',
    };
  }
}