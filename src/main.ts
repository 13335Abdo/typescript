class User {
  private notebooks: NoteBook[] = [];
  constructor(
    public id: number,
    public name: string,
    protected email: string,
    private Password: string,
    protected Phone: string,
    public age: number,
  ) {
    if (age < 18 || age > 60) {
      throw new Error("Age must be between 18 and 60");
    }
  }
   addNotebook(notebook: NoteBook): void {
    if (!this.notebooks.includes(notebook)) {
      this.notebooks.push(notebook);
    }
  }

  removeNotebook(notebookId: number): boolean {
    const index = this.notebooks.findIndex((nb) => nb.id === notebookId);
    if (index === -1) return false;
    this.notebooks.splice(index, 1);
    return true;
  }

  getNotebooks(): NoteBook[] {
    return [...this.notebooks];
  }

  displayInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.Phone}`);
    console.log(`Age: ${this.age}`);
    console.log(`Password: ${"*".repeat(this.Password.length)}`);
  }
}

class Admin extends User {
  manageNotes(
    notebook: NoteBook,
    action: "list" | "remove",
    noteId?: number,
  ): void {
    if (action === "list") {
      notebook
        .getNotes()
        .forEach((n) => console.log(`${n.id}. ${n.title}: ${n.preview()}`));
    } else if (action === "remove" && noteId !== undefined) {
      notebook.removeNote(noteId);
    }
  }
}

class Note {
  constructor(
    public id: number,
    public title: string,
    public content: string,
    private _author: User,
  ) {}

  get author(): User {
    return this._author;
  }

  preview(length: number = 30): string {
    return this.content.length > length
      ? this.content.slice(0, length) + "..."
      : this.content;
  }

  displayAuthor(): void {
    console.log(`Note "${this.title}" was written by ${this.author.name}`);
  }
}

class NoteBook {
  private notes: Note[] = [];

  constructor(
    public id: number,
    public name: string,
  ) {}

  addNote(id: number, title: string, content: string, user: User): Note {
    const note = new Note(id, title, content, user);
    this.notes.push(note);
    return note;
  }

  removeNote(id: number): boolean {
    const index = this.notes.findIndex((n) => n.id === id);
    if (index === -1) return false;
    this.notes.splice(index, 1);
    return true;
  }

  getNotes(): Note[] {
    return [...this.notes];
  }
}

class Storage<T> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  removeItem(item: T): boolean {
    const index = this.items.indexOf(item);
    if (index === -1) return false;
    this.items.splice(index, 1);
    return true;
  }

  getAllItems(): T[] {
    return [...this.items];
  }
}