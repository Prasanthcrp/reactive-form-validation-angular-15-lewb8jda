import { Component } from '@angular/core';
import { FormGroup, FormArray, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'my-app',
    templateUrl: './app.component.html',
      styleUrls: ['./app.component.scss']
      })
      export class AppComponent {

        mainForm: FormGroup;

          constructor(private fb: FormBuilder) {
              this.mainForm = this.fb.group({
                    formsArray: this.fb.array([this.createForm()])
                        });
                          }

                            get formsArray(): FormArray {
                                return this.mainForm.get('formsArray') as FormArray;
                                  }

                                    createForm(): FormGroup {
                                        return this.fb.group({
                                              firstName: ['', Validators.required],
                                                    lastName: ['', Validators.required],
                                                          dob: ['', Validators.required],
                                                                email: ['', [Validators.required, Validators.email]],
                                                                      mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
                                                                            address: ['', Validators.required],
                                                                                  pincode: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]],
                                                                                        course: ['', Validators.required],
                                                                                              skills: this.fb.group({
                                                                                                      java: [false],
                                                                                                              react: [false],
                                                                                                                      angular: [false]
                                                                                                                            })
                                                                                                                                });
                                                                                                                                  }

                                                                                                                                    addForm() {
                                                                                                                                        this.formsArray.push(this.createForm());
                                                                                                                                          }

                                                                                                                                            removeForm(index: number) {
                                                                                                                                                this.formsArray.removeAt(index);
                                                                                                                                                  }

                                                                                                                                                    submit() {
                                                                                                                                                        if (this.mainForm.valid) {
                                                                                                                                                              console.log("FORM SUBMITTED:", this.mainForm.value);
                                                                                                                                                                  } else {
                                                                                                                                                                        this.mainForm.markAllAsTouched();
                                                                                                                                                                            }
                                                                                                                                                                              }
                                                                                                                                                                              }
                                                                                                                                                                              



                                                                                                                                                                                                                            

