"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Book {
  id: string;
  title: string;
  author: string;
  description?: string;
  createdAt: string;
}

interface BookContextType {
  books: Book[];
  addBook: (title: string, author: string, description?: string) => void;
  updateBook: (id: string, title: string, author: string, description?: string) => void;
  removeBook: (id: string) => void;
}

const BookContext = createContext<BookContextType | undefined>(undefined);

export function BookProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Book[]>([]);

  const addBook = (title: string, author: string, description?: string) => {
    const newBook: Book = {
      id: Date.now().toString(),
      title,
      author,
      description,
      createdAt: new Date().toLocaleDateString(),
    };
    setBooks((prev) => [...prev, newBook]);
  };

  const updateBook = (id: string, title: string, author: string, description?: string) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id
          ? { ...book, title, author, description }
          : book
      )
    );
  };

  const removeBook = (id: string) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  return (
    <BookContext.Provider value={{ books, addBook, updateBook, removeBook }}>
      {children}
    </BookContext.Provider>
  );
}

export function useBooks() {
  const context = useContext(BookContext);
  if (context === undefined) {
    throw new Error('useBooks must be used within a BookProvider');
  }
  return context;
}
