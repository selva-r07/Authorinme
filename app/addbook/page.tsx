"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBooks } from '../context/BookContext';

const AddBookPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [bookTitle, setBookTitle] = useState<string>('');
  const [author, setAuthor] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();
  const { addBook } = useBooks();

  const handleSignOut = () => {
    setMessage('Signing out...');
    setTimeout(() => {
      setMessage(null);
      router.push('/login');
    }, 800);
  };

  const handleAddBook = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setBookTitle('');
    setAuthor('');
    setDescription('');
  };

  const handleSubmitBook = () => {
    if (!bookTitle.trim() || !author.trim()) {
      setMessage('Please fill in title and author');
      setTimeout(() => setMessage(null), 2000);
      return;
    }
    // Save book to context
    addBook(bookTitle, author);
    setMessage('Book added successfully!');
    setTimeout(() => {
      setMessage(null);
      handleCloseModal();
      router.push('/home');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white relative">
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
      <main className={`max-w-7xl mx-auto px-8 py-16 ${isModalOpen ? 'opacity-30' : ''}`}>
        {/* Page Title */}
        <div className="mb-32">
          <h2 className="text-5xl font-bold text-gray-800 mb-3">My Books</h2>
          <p className="text-gray-500 text-lg font-normal">Manage your literary collection</p>
        </div>

        {/* Empty State */}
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
      </main>

      {/* Floating Action Button */}
      <button
        onClick={handleAddBook}
        className="fixed bottom-10 right-10 w-20 h-20 bg-gray-700 hover:bg-gray-800 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all flex items-center justify-center group z-40"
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

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          {/* Modal */}
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl p-8 relative">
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

            {/* Modal Title */}
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Add New Book</h2>

            {/* Form Fields */}
            <div className="space-y-6">
              {/* Book Title */}
              <div>
                <label htmlFor="bookTitle" className="block text-gray-700 font-semibold mb-2">
                  Book Title
                </label>
                <input
                  type="text"
                  id="bookTitle"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  placeholder="Enter book title"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 focus:border-transparent transition-all"
                />
              </div>

              {/* Author */}
              <div>
                <label htmlFor="author" className="block text-gray-700 font-semibold mb-2">
                  Author
                </label>
                <input
                  type="text"
                  id="author"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Enter author name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 focus:border-transparent transition-all"
                />
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-gray-700 font-semibold mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter a short description"
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700 focus:border-transparent transition-all resize-none"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={handleCloseModal}
                className="px-6 py-3 text-gray-700 hover:text-gray-900 font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitBook}
                className="px-8 py-3 bg-gray-700 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all shadow-md hover:shadow-lg"
              >
                Add Book
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast message (no OK) */}
      {message && (
        <div className="fixed top-6 right-6 bg-gray-800 text-white px-4 py-2 rounded-md shadow-lg z-50">
          {message}
        </div>
      )}
    </div>
  );
};


export default AddBookPage;
