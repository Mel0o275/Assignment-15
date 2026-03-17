class User {
    private id: number;
    public name: string;
    public email: string;
    private password: string;
    protected phone: string;
    private age: number;
    private static _count: number = 0;
    public notebooks: NoteBook[] = [];

    public static get count(): number {
        return User._count;
    }
    public static set count(value: number) {
        User._count = value;
    }

    constructor(name: string, email: string, password: string, phone: string, age: number) {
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

    public displayInfo(): void {
        console.log(`ID: ${this.id}, Name: ${this.name}, Phone: ${this.phone}`);
    }

    public addNotebook(nb: NoteBook): void {
        this.notebooks.push(nb);
    }
}

class Admin extends User {

    constructor(name: string, email: string, password: string, phone: string, age: number) {
        super(name, email, password, phone, age);
    }

    public manageNote(note: Note): void {
        console.log(`Admin ${this.name} is managing note: "${note.title}"`);
    }

    public displayAdminInfo(): void {
        console.log(`Admin Name: ${this.name}, Phone: ${this.phone}`);
    }
}

class Note {
    public static count: number = 0;
    private _id: number;
    private user: User;
    public title: string;
    public content: string;

    public get id(): number {
        return this._id;
    }
    public set id(value: number) {
        this._id = value;
    }

    constructor(id: number, title: string, content: string, user: User) {
        this.title = title;
        this.content = content;
        this.user = user;
        this._id = Note.count++;
    }

    public displayNoteDetails(): void {
        console.log(`Note ID: ${this.id}`);
        console.log(`Title: ${this.title}`);
        console.log(`Content: ${this.content}`);
        console.log(`Created by: ${this.user.name}`);
    }

    public preview(): string { 
        return `Preview of Note "${this.title}": ${this.content.substring(0, 20)}...`;
    }
}

class NoteBook {
    private notes: Note[] = [];
    private counter: number = 0;

    public addNote(title: string, content: string, author: User): void {
        const newNote = new Note(++this.counter, title, content, author);
        this.notes.push(newNote);
    }

    public removeNote(id: number): void {
        this.notes = this.notes.filter(note => note.id !== id);
    }

    public listNotes(): void {
        this.notes.forEach(n => console.log(`- ${n.title}: ${n.preview()}`));
    }
}

class Storage<T> {
    private items: T[] = [];

    public addItem(item: T): void {
        this.items.push(item);
    }

    public removeItem(item: T): void {
        this.items = this.items.filter(i => i !== item);
    }

    public getAll(): T[] {
        return this.items;
    }
}

const user = new User("Melo", "melo@mail.com", "123", "010000000", 22);
const notebook = new NoteBook();

user.addNotebook(notebook);

notebook.addNote("Study", "This is a note about studying TypeScript OOP.", user);
notebook.listNotes();

const storage = new Storage<User>();
storage.addItem(user);
