# Today's Learning – Express Server & Environment Variables

## Errors I Found

### 1. `.env` File Formatting

**Issue:**
I wrote the environment variable with spaces.

❌ Incorrect:

```env
PORT = 5000
```

✅ Correct:

```env
PORT=5000
NODE_ENV=development
```

**Learning:**

* There should be **no spaces** around the `=`.
* The `.env` file should be in the project's root directory.

---

### 2. Forgot to Pass the Port to `app.listen()`

**Issue:**
I wrote:

```javascript
app.listen(() => {
    console.log("Server started");
});
```

This starts the callback but never tells Express which port to listen on.

**Correct:**

```javascript
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
```

**Learning:**

* `app.listen()` requires the port as its first argument.
* The callback is the second argument and runs after the server starts successfully.

---

## Error I Saw

```
Server is running on: http://localhost:undefined
```

**Reason:**

* `process.env.PORT` was `undefined` because the `.env` file was incorrect.
* After fixing the `.env` file and passing `PORT` to `app.listen(PORT, callback)`, the server started correctly.

---

## Key Takeaways

* Always keep `.env` in the project root.
* Do not add spaces around `=` in environment variables.
* Import `dotenv` before using `process.env`.
* Always pass the port to `app.listen(PORT, callback)`.
* If the browser shows `ERR_CONNECTION_REFUSED`, first check whether the server is actually running and listening on the expected port.
