# MongoDB Atlas Backend Setup Guide

## Quick Start (Copy & Paste Commands)

### 1. Install Dependencies

```powershell
npm install mongoose
```

### 2. Create `.env.local` in project root

```powershell
# Replace YOUR_PASSWORD and cluster URL with your MongoDB credentials
@"
MONGODB_URI=mongodb+srv://author_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/authorinme?retryWrites=true&w=majority
"@ | Out-File -FilePath .env.local -Encoding UTF8
```

### 3. Run Dev Server

```powershell
npm run dev
```

---

## MongoDB Atlas Setup Steps (Detailed)

### Step 1: Create Account

- Go to https://www.mongodb.com/cloud/atlas
- Sign up with email or Google/GitHub

### Step 2: Create Free Cluster

- Click **Create** → Choose **M0 Free**
- Select region (nearest to you)
- Wait 2-3 minutes for cluster to be ready

### Step 3: Create Database User

- Left sidebar → **Database Access**
- Click **Add New Database User**
- Username: `author_user`
- Password: Click "Auto-generate" or create a strong one
- **Save the password** (you'll need it)
- Click **Add User**

### Step 4: Allow Network Access

- Left sidebar → **Network Access**
- Click **Add IP Address**
- Select **Allow Access from Anywhere** (0.0.0.0/0)
- Confirm

### Step 5: Get Connection String

- Go to **Clusters** tab
- Click **Connect** button
- Choose **Connect your application**
- Copy the connection string
- Replace `<password>` with your actual password

### Step 6: Create Database

- Go back to **Clusters**
- Click on your cluster name
- Click **Collections** tab
- Click **Create Database**
- Database name: `authorinme`
- Collection name: `books`
- Click **Create**

---

## API Endpoints Created

### Get All Books

```
GET /api/books
Response: { success: true, data: [book1, book2, ...] }
```

### Get Single Book

```
GET /api/books/[id]
Response: { success: true, data: book }
```

### Create Book

```
POST /api/books
Body: { title: "...", author: "...", description: "..." }
Response: { success: true, data: newBook }
```

### Update Book

```
PUT /api/books/[id]
Body: { title: "...", author: "...", description: "..." }
Response: { success: true, data: updatedBook }
```

### Delete Book

```
DELETE /api/books/[id]
Response: { success: true, data: deletedBook }
```

---

## Files Created

1. **`app/lib/db.ts`** - MongoDB connection handler
2. **`app/lib/models/Book.ts`** - Book schema/model
3. **`app/api/books/route.ts`** - GET/POST books
4. **`app/api/books/[id]/route.ts`** - GET/PUT/DELETE single book

---

## Next: Connect Frontend to Backend

Once backend is working, update BookContext to call these APIs instead of local state:

```typescript
// Replace local addBook() with:
const addBook = async (title: string, author: string, description?: string) => {
  const res = await fetch("/api/books", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author, description }),
  });
  const result = await res.json();
  if (result.success) {
    // Update local state with returned book
    setBooks((prev) => [...prev, result.data]);
  }
};
```

Similar updates for updateBook, removeBook, and initial fetch.

---

## Troubleshooting

### Connection string error

- Check MONGODB_URI in `.env.local` is correct
- Verify password doesn't have special characters (or encode them: https://docs.mongodb.com/manual/reference/connection-string/)

### Permission denied

- Verify database user exists in **Database Access**
- Verify IP is whitelisted in **Network Access**

### Collections not showing

- In MongoDB Atlas, create the database and collection manually first (see Step 6)
- Or: They auto-create when you insert first document

---

## Testing API Endpoints

Use a tool like Postman or curl:

```powershell
# Get all books
curl http://localhost:3000/api/books

# Create a book
curl -X POST http://localhost:3000/api/books `
  -H "Content-Type: application/json" `
  -d '{"title":"My Book","author":"Me","description":"A story"}'
```
