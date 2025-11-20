import { Component, Input, Output, EventEmitter, ViewChild, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Book } from '../book';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-form.html',
  styleUrls: ['./book-form.css']
})
export class BookFormComponent implements OnChanges {
  @Input() categories: string[] = [];
  @Input() selectedBook: Book | null = null;
  @Output() bookAdded = new EventEmitter<Book>();
  @Output() editCancelled = new EventEmitter<void>();
  @ViewChild('bookForm') bookForm!: NgForm;

  book: Book = this.initializeBook();
  isEditMode = false;

  private initializeBook(): Book {
    return new Book(0, '', '', '', '', '', '', false);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedBook'] && this.selectedBook) {
      this.isEditMode = true;
      this.book = JSON.parse(JSON.stringify(this.selectedBook));
    }
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.bookAdded.emit(this.book);
      this.resetForm();
    }
  }

  resetForm() {
    this.book = this.initializeBook();
    this.bookForm.resetForm();
    this.isEditMode = false;
  }

  cancelEdit() {
    this.resetForm();
    this.editCancelled.emit();
  }

  isNumberOnly(value: string): boolean {
    return /^\d+$/.test(value);
  }
}