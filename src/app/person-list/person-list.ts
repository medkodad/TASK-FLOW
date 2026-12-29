import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Person, PersonComponent } from '../person/person';

@Component({
    selector: 'app-person-list',
    standalone: true,
    imports: [FormsModule, PersonComponent],
    templateUrl: './person.html',
    styleUrl: './person.css',
})
export class PersonList {
    persons = signal<Person[]>([
        { id: 1, nom: 'Kodad', prenom: 'Mohammed', email: 'med.kodad@example.com', role: 'Développeur' },
    ]);

    count = computed(() => this.persons().length);

    newNom = '';
    newPrenom = '';
    newEmail = '';
    newRole = 'Développeur';

    addPerson() {
        const nom = this.newNom.trim();
        const prenom = this.newPrenom.trim();
        const email = this.newEmail.trim();
        if (!nom || !prenom || !email) return;

        const next: Person = {
            id: Date.now(),
            nom,
            prenom,
            email,
            role: this.newRole,
        };

        this.persons.update((list) => [...list, next]);
        this.newNom = '';
        this.newPrenom = '';
        this.newEmail = '';
    }

    removePerson(id: number) {
        this.persons.update((list) => list.filter((p) => p.id !== id));
    }

    clearAll() {
        this.persons.set([]);
    }
}
