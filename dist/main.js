"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    Password;
    Phone;
    age;
    constructor(id, name, email, Password, Phone, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.Password = Password;
        this.Phone = Phone;
        this.age = age;
        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60");
        }
    }
    displayInfo() {
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Email: ${this.email}`);
        console.log(`Phone: ${this.Phone}`);
        console.log(`Age: ${this.age}`);
        console.log(`Password: ${"*".repeat(this.Password.length)}`);
    }
}
class Admin extends User {
    notes = [];
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    addNote(note) {
        this.notes.push(note);
    }
    deleteNote(index) {
        this.notes.splice(index, 1);
    }
    manageNotes() {
        console.log(`Notes of ${this.name}:`);
        this.notes.forEach((note, i) => console.log(`${i + 1}. ${note}`));
    }
}
class Note {
    Id;
    title;
    content;
    userId;
    constructor(Id, title, content, userId) {
        this.Id = Id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }
    preview() {
        if (this.content.length >= 30) {
            return this.content.slice(0, 30) + "...";
        }
        else {
            return this.content || false;
        }
    }
}
class NoteBook extends Note {
    notes = [];
    constructor(id, title, content, userId) {
        super(id, title, content, userId);
    }
    addNote(note) {
        this.notes.push(note);
    }
    deleteNote(index) {
        this.notes.splice(index, 1);
    }
}
