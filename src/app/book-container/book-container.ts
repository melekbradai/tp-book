import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookFormComponent } from '../book-form/book-form';
import { BookListComponent } from '../book-list/book-list';
import { Book } from '../book';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-container',
  standalone: true,
  imports: [CommonModule, BookFormComponent, BookListComponent,FormsModule],
  templateUrl: './book-container.html',
  styleUrls: ['./book-container.css']
})
export class BookContainerComponent {
  books: Book[] = [
    new Book(1, 'Le Seigneur des Anneaux', 'J.R.R. Tolkien', 'tolkien@email.com', '21234567', '1954-07-29', 'Roman', true, 5),
    new Book(2, 'Python pour Débutants', 'Mark Lutz', 'lutz@email.com', '22345678', '2013-06-15', 'Informatique', true, 10),
    new Book(3, 'Histoire de France', 'Jules Michelet', 'michelet@email.com', '23456789', '1833-01-01', 'Histoire', false, 3),
  ];

  categories = ['Roman', 'Science', 'Histoire', 'Informatique', 'Art', 'Autres'];
  selectedBook: Book | null = null;
  searchTerm: string = '';
  sortBy: string = 'none';

  addBook(book: Book) {
    if (this.selectedBook) {
      this.updateBook(book);
    } else {
      book.id = this.generateId();
      this.books.push(book);
    }
  }

  deleteBook(id: number) {
    this.books = this.books.filter(b => b.id !== id);
  }

  editBook(book: Book) {
    this.selectedBook = JSON.parse(JSON.stringify(book));
  }

  updateBook(book: Book) {
    const index = this.books.findIndex(b => b.id === book.id);
    if (index > -1) {
      this.books[index] = book;
      this.selectedBook = null;
    }
  }

  cancelEdit() {
    this.selectedBook = null;
  }

  private generateId(): number {
    return this.books.length > 0 ? Math.max(...this.books.map(b => b.id)) + 1 : 1;
  }

  get filteredAndSortedBooks(): Book[] {
    let filtered = this.books.filter(book =>
      book.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(this.searchTerm.toLowerCase())
    );

    if (this.sortBy === 'category') {
      filtered.sort((a, b) => a.category.localeCompare(b.category));
    } else if (this.sortBy === 'available') {
      filtered.sort((a, b) => (b.isAvailable ? 1 : 0) - (a.isAvailable ? 1 : 0));
    }

    return filtered;
  }

  get totalBooks(): number {
    return this.books.length;
  }
}