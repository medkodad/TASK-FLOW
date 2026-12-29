import { Component, input, output } from '@angular/core';

export interface Person {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-person',
  standalone: true,
  imports: [],
  templateUrl: './person.html',
  styleUrl: './person.css',
})
export class PersonComponent {
  person = input.required<Person>();
  remove = output<number>();

  onRemove() {
    this.remove.emit(this.person().id);
  }
}
