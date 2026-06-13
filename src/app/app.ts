import { Component,  } from '@angular/core';
import { JsonPipe, CommonModule } from '@angular/common';
import {
  FormsModule,
  NgForm
} from '@angular/forms';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [FormsModule, JsonPipe, ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App {

  // =====================================================
  // TEMPLATE DRIVEN FORM MODEL
  // =====================================================

  vehicleModel = {
    vehicleName: '',
    manufacturer: '',
    year: null,
    electricVehicle: false
  };

  // =====================================================
  // REACTIVE FORM
  // =====================================================

  vehicleForm!: FormGroup;

  ngOnInit(): void {

    this.vehicleForm = new FormGroup({

      /*
       * FormControl Syntax
       *
       * new FormControl(
       *    initialValue,
       *    validators
       * )
       */

      vehicleName: new FormControl(
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ),

      manufacturer: new FormControl(
        '',
        Validators.required
      ),

      year: new FormControl(
        null,
        [
          Validators.required,
          Validators.min(2000)
        ]
      ),

      electricVehicle: new FormControl(false)
    });

    // ==========================================
    // valueChanges
    // Fires whenever form value changes
    // ==========================================

    this.vehicleForm.valueChanges.subscribe(value => {
      console.log('Form Value Changed');
      console.log(value);
    });

    // ==========================================
    // statusChanges
    // VALID / INVALID / PENDING
    // ==========================================

    this.vehicleForm.statusChanges.subscribe(status => {
      console.log('Form Status');
      console.log(status);
    });
  }

  // =====================================================
  // TEMPLATE FORM SUBMIT
  // =====================================================

  submitTemplateForm(form: NgForm): void {

    console.log('Template Form Submitted');

    console.log(form.value);

    console.log(form.valid);

    console.log(form.invalid);
  }

  // =====================================================
  // REACTIVE FORM SUBMIT
  // =====================================================

  submitReactiveForm(): void {

    console.log('Reactive Form Submitted');

    console.log(this.vehicleForm.value);

    console.log(this.vehicleForm.valid);
  }

  // =====================================================
  // setValue()
  //
  // Must update ALL controls
  // =====================================================

  loadCompleteVehicle(): void {

    this.vehicleForm.setValue({
      vehicleName: 'Nexon EV',
      manufacturer: 'Tata',
      year: 2024,
      electricVehicle: true
    });
  }

  // =====================================================
  // patchValue()
  //
  // Partial update allowed
  // =====================================================

  updateVehicleNameOnly(): void {

    this.vehicleForm.patchValue({
      vehicleName: 'Punch EV'
    });
  }

  // =====================================================
  // reset()
  // =====================================================

  resetReactiveForm(): void {

    this.vehicleForm.reset();
  }

  // =====================================================
  // Convenience Getter
  //
  // Frequently used in enterprise apps
  // =====================================================

  get vehicleNameControl() {
    return this.vehicleForm.get('vehicleName');
  }

}
