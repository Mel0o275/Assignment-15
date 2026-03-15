"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    password;
    phone;
    age;
    static _count = 0;
    static get count() {
        return User._count;
    }
    static set count(value) {
        User._count = value;
    }
    constructor(name, email, password, phone, age) {
        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60.");
        }
        this.id = ++User._count;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
    }
    displayInfo() {
        console.log(`ID: ${this.id}, Name: ${this.name}, Phone: ${this.phone}`);
    }
}
class Admin extends User {
    note;
    constructor(name, email, password, phone, age, note) {
        super(name, email, password, phone, age);
        this.note = note;
    }
    manageNote(note) {
        console.log(`Admin ${this.name} is managing note: "${note.title}"`);
    }
    displayAdminInfo() {
        console.log(`Admin Name: ${this.name}, Phone: ${this.phone}`);
    }
}
class Note {
    static count = 0;
    _id;
    get id() {
        return this._id;
    }
    set id(value) {
        this._id = value;
    }
    title;
    content;
    user;
    constructor(id, title, content, user) {
        this.title = title;
        this.content = content;
        this.user = user;
        this._id = Note.count++;
    }
    displayNoteDetails() {
        console.log(`Note ID: ${this.id}`);
        console.log(`Title: ${this.title}`);
        console.log(`Content: ${this.content}`);
        console.log(`Created by: ${this.user.name}`);
    }
    preview() {
        return `Preview of Note "${this.title}": ${this.content.substring(0, 20)}...`;
    }
}
class NoteBook {
    notes = [];
    counter = 0;
    addNote(title, content, author) {
        const newNote = new Note(++this.counter, title, content, author);
        this.notes.push(newNote);
    }
    removeNote(id) {
        this.notes = this.notes.filter(note => note.id !== id);
    }
    listNotes() {
        this.notes.forEach(n => console.log(`- ${n.title}: ${n.preview()}`));
    }
}
class UserWithNotebooks extends User {
    notebooks = [];
    addNoteBook(nb) {
        this.notebooks.push(nb);
    }
}
class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        this.items = this.items.filter(i => i !== item);
    }
    getAll() {
        return this.items;
    }
}
const myUser = new User("Alice", "alice@example.com", "pass123", "555-0102", 25);
const myNotebook = new NoteBook();
myNotebook.addNote("Deep Work", "This is a long note about focus and productivity.", myUser);
myNotebook.listNotes();
const userStorage = new Storage();
userStorage.addItem(myUser);
//# sourceMappingURL=main.js.map