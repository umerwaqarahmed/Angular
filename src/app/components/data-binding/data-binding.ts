import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-data-binding',
  styleUrl: './data-binding.css',
  templateUrl: './data-binding.html',
})
export class DataBinding {

  //interpolation data binding
  courseName = "Angular";
  rollNo = 23;
  videoCount = 2;

  // property data binding
  textColorName = "text-danger";
  inputType = "password";
  totalRows = 4;
  textareaPlaceholder = "Enter Address";

  // event data binding
  showWelcomeButtonAlert() {
    alert("Welcom button clicked");
  }

  showSelectedLanguage(lang: string) {
    alert("Selected language is " + lang);
  }

  onDropdownChange() {
    alert("dropdown change");
  }

  inputChanges() {
    console.log("Input box value changes");
  }

  selectedCity : string = "";
  isActive = false;
}
