"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBooks, Book } from '../context/BookContext';


const HomePage: React.FC = () => {
  const router = useRouter();
  const [toast, setToast] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isEditingBook, setIsEditingBook] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editAuthor, setEditAuthor] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const { books, removeBook, updateBook } = useBooks();

  const handleSignOut = () => {
    // show a small message then redirect to login
    setToast('Signing out...');
    setTimeout(() => {
      setToast(null);
      router.push('/login');
    }, 800);
  };

  const handleAddBook = () => {
    // show a brief message then navigate to add book page
    setToast('Opening Add Book...');
    setTimeout(() => {
      setToast(null);
      router.push('/addbook');
    }, 300);
  };

  const handleViewBook = (book: Book) => {
    setSelectedBook(book);
    setIsEditingBook(false);
  };

  const handleEditBook = () => {
    if (selectedBook) {
      setEditTitle(selectedBook.title);
      setEditAuthor(selectedBook.author);
      setEditDescription(selectedBook.description || '');
      setIsEditingBook(true);
    }
  };

  const handleSaveEdit = () => {
    if (selectedBook && editTitle.trim() && editAuthor.trim()) {
      updateBook(selectedBook.id, editTitle, editAuthor, editDescription);
      setToast('Book updated successfully!');
      setTimeout(() => {
        setToast(null);
        setSelectedBook(null);
        setIsEditingBook(false);
      }, 800);
    }
  };

  const handleDeleteBook = () => {
    if (selectedBook) {
      removeBook(selectedBook.id);
      setToast('Book deleted successfully!');
      setTimeout(() => {
        setToast(null);
        setSelectedBook(null);
      }, 800);
    }
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
    setIsEditingBook(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-orange-500 text-2xl font-bold">📖</div>
            <h1 className="text-xl font-normal text-gray-700">
              Author in <span className="text-orange-500 font-semibold">Me</span>
            </h1>
          </div>

          {/* Sign Out Button */}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-base"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 py-16">
        {/* Page Title */}
        <div className="mb-12">
          <h2 className="text-5xl font-bold text-gray-800 mb-3">My Books</h2>
          <p className="text-gray-500 text-lg font-normal">Manage your literary collection</p>
        </div>

        {/* Books Grid or Empty State */}
        {books.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="text-center">
              <h3 className="text-3xl font-semibold text-gray-800 mb-4">
                No books yet
              </h3>
              <p className="text-gray-500 text-lg">
                Start building your collection by adding your first book
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <div
                key={book.id}
                className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{book.title}</h3>
                <p className="text-gray-600 mb-1">
                  <span className="font-medium">Author:</span> {book.author}
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  <span className="font-medium">Added:</span> {book.createdAt}
                </p>
                <button
                  onClick={() => handleViewBook(book)}
                  className="w-full px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-md text-sm font-medium transition-colors"
                >
                  View
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* View/Edit Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-8 relative max-h-screen overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close modal"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {isEditingBook ? (
              // Edit Mode
              <>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Edit Book</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Title</label>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Author</label>
                    <input
                      type="text"
                      value={editAuthor}
                      onChange={(e) => setEditAuthor(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Description</label>
                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 resize-none"
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setIsEditingBook(false)}
                    className="px-6 py-2 text-gray-700 hover:text-gray-900 font-semibold"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSaveEdit}
                    className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg"
                  >
                    Save
                  </button>
                </div>
              </>
            ) : (
              // View Mode
              <>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">{selectedBook.title}</h2>
                <p className="text-gray-600 mb-4">
                  <span className="font-medium">Author:</span> {selectedBook.author}
                </p>
                <p className="text-gray-500 text-sm mb-6">
                  <span className="font-medium">Added:</span> {selectedBook.createdAt}
                </p>
                {selectedBook.description && (
                  <div className="mb-6">
                    <p className="text-gray-700 font-medium mb-2">Description:</p>
                    <p className="text-gray-600 whitespace-pre-wrap">{selectedBook.description}</p>
                  </div>
                )}
                <div className="flex gap-4">
                  <button
                    onClick={handleCloseModal}
                    className="px-6 py-2 text-gray-700 hover:text-gray-900 font-semibold"
                  >
                    Close
                  </button>
                  <button
                    onClick={handleEditBook}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg"
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleDeleteBook}
                    className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Toast message (no OK) */}
      {toast && (
        <div className="fixed top-6 right-6 bg-gray-800 text-white px-4 py-2 rounded-md shadow-lg">
          {toast}
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={handleAddBook}
        className="fixed bottom-10 right-10 w-20 h-20 bg-gray-700 hover:bg-gray-800 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all flex items-center justify-center group"
        aria-label="Add new book"
      >
        <svg
          className="w-8 h-8 transition-transform group-hover:rotate-90"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4v16m8-8H4"
          />
        </svg>
      </button>
    </div>
  );
};



export default HomePage;
