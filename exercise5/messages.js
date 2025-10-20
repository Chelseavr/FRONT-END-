// messages.js

import helloWorld from './helloWorld.js';

const messages = async () => {
  console.log("Menunggu pesan dari helloWorld()... (2 detik)");
  
  const msg = await helloWorld(); 
  console.log(`Pesan berhasil diterima: ${msg}`);
};

// Panggil fungsi messages
messages();

console.log("Pesan ini muncul segera, karena messages() adalah async.");