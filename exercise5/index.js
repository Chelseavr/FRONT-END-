// index.js
import { ambilDataUser } from './ambilDataUser.js';

// jalankan function
ambilDataUser();

//Bagian 2
//Mengapa kita butuh .json() setelah fetch()?
//Jawab: Karena fetch() mengembalikan response dalam bentuk ReadableStream.
//Untuk mengubahnya menjadi format yang bisa kita gunakan (seperti objek JavaScript),
//kita perlu memanggil metode .json() pada response tersebut, yang juga mengembalikan Promise.

//Jika API gagal merespons, bagaimana cara menambahkan error handling?
//Jawab: Kita bisa menambahkan blok .catch() setelah rangkaian .then() untuk menangani error.
//Contohnya sudah ada di dalam function ambilDataUser, di mana kita menangkap error
//dan menampilkannya di console menggunakan console.error().

//Bagian 3
//Apa perbedaan pendekatan Promise chaining dengan async/await?
//Jawab: Pendekatan Promise chaining menggunakan metode .then() untuk menangani hasil dari Promise secara berurutan, 
//sementara async/await memungkinkan penulisan kode yang lebih mirip dengan kode sinkron, membuatnya lebih mudah dibaca dan dipahami. 
//Async/await juga memerlukan penggunaan kata kunci 'async' pada fungsi yang mengandung 'await'.