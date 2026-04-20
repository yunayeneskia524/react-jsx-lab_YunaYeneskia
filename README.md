# React JSX Lab

## Deskripsi
Project ini merupakan implementasi dasar React menggunakan JSX untuk memahami konsep dasar React, meliputi:

- Functional Component
- Rendering ke DOM
- Dynamic Data
- Render List
- Reusable Component

Project ini dibuat menggunakan React 18 dan Babel Standalone sesuai kebutuhan lab.

---

## Teknologi yang Digunakan

- HTML5
- JavaScript
- React 18 (CDN)
- ReactDOM
- Babel Standalone

---

## Struktur Project

```text
react-jsx-lab/
├── public/
│   └── index.html
├── README.md
```

---

## Fitur yang Diimplementasikan

### Step 1 — Functional Component
Membuat komponen React dasar:

```javascript
function App() {
return <h1>Hello, React with JSX!</h1>;
}
```

Output:

Hello, React with JSX!

---

### Step 2 — Render ke DOM

Render komponen ke halaman menggunakan:

```javascript
ReactDOM.createRoot(...).render(<App />);
```

---

### Step 5 — Dynamic Data

Menampilkan data dinamis:

```javascript
const name = "Yuna";
```

Output:

Hello, Yuna!

Welcome to React with JSX.

---

### Step 6 — Render List

Menampilkan daftar menggunakan:

```javascript
items.map()
```

Output:

- Item 1
- Item 2
- Item 3

---

### Step 7 — Reusable Component

Membuat komponen reusable:

```javascript
function Item(props){
return <li>{props.name}</li>;
}
```

Digunakan di dalam:

```javascript
<Item key={index} name={item} />
```

---

## Output Final

Aplikasi menghasilkan tampilan:

```text
Hello, Yuna!

Welcome to React with JSX.

My Items

• Item 1
• Item 2
• Item 3
```

---

## Cara Menjalankan Project

1. Buka project di VS Code

2. Jalankan menggunakan Live Server

3. Buka:

http://127.0.0.1:5500/public/index.html

---

## Validasi Hasil

- Step 4: React JSX berhasil tampil
- Step 5: Data dinamis berhasil tampil
- Step 6: List berhasil dirender
- Step 7: Reusable component berhasil digunakan

Semua requirement lab telah terpenuhi.

---

## Author

Yuna