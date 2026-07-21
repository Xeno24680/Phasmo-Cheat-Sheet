import { booleanAttribute, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {MatButtonToggleModule} from '@angular/material/button-toggle';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, MatButtonToggleModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('phasmoCheatSheet');
  emfState : number = 0;

  cycleEMF() {
    this.emfState++;
    if(this.emfState >=3){
      this.emfState = 0;
    }
    console.log(this.emfState);
  }

  dotsState : number = 0;

  cycleDOTS() {
    this.dotsState++;
    if(this.dotsState >=3){
      this.dotsState = 0;
    }
    console.log(this.dotsState);
  }

  uvState : number = 0;

  cycleUV() {
    this.uvState++;
    if(this.uvState >=3){
      this.uvState = 0;
    }
    console.log(this.uvState);
  }

  freezingState : number = 0;

  cycleFREEZING() {
    this.freezingState++;
    if(this.freezingState >=3){
      this.freezingState = 0;
    }
    console.log(this.freezingState);
  }

  ghostOrbState : number = 0;

  cycleGHOSTORB() {
    this.ghostOrbState++;
    if(this.ghostOrbState >=3){
      this.ghostOrbState = 0;
    }
    console.log(this.ghostOrbState);
  }

  ghostWritingState : number = 0;

  cycleGHOSTWRITING() {
    this.ghostWritingState++;
    if(this.ghostWritingState >=3){
      this.ghostWritingState = 0;
    }
    console.log(this.ghostWritingState);
  }

  spiritBoxState : number = 0;

  cycleSPIRITBOX() {
    this.spiritBoxState++;
    if(this.spiritBoxState >=3){
      this.spiritBoxState = 0;
    }
    console.log(this.spiritBoxState);
  }

  avgSanity : number = 50;

  geschwindigkeit : string = 'egal';

  setGeschwindigkeit(wert: string) {
    if (this.geschwindigkeit === wert) {
      this.geschwindigkeit = 'egal';
    } else {
      this.geschwindigkeit = wert;
    }
  }

  incense : boolean = false;
  huntCooldown: number = 25;
  huntDelay: number = 180;
}
