// export const ambilDataUser = () => {
//   fetch("https://reqres.in/api/users")
//     .then((response) => {
//       return response.json();
//     })
//     .then((data) => {
//       // akses data array user
//       data.data.forEach(({ first_name, last_name }) => {
//         console.log(`${first_name} ${last_name}`);
//       });
//     })
//     .catch((error) => {
//       // Error handling jika API gagal merespons
//       console.error("Terjadi error saat fetch data:", error);
//     });
// };


//Bagian 3 – Async Await
// ambilDataUser.js
export const ambilDataUser = async () => {
  try {
    const response = await fetch("https://reqres.in/api/users");
    const data = await response.json();

    // tampilkan nama lengkap dengan format: "Nama Lengkap: FirstName LastName"
    data.data.forEach(({ first_name, last_name }) => {
      console.log(`Nama Lengkap: ${first_name} ${last_name}`);
    });
  } catch (error) {
    // error handling jika API gagal merespons
    console.error("Terjadi error saat fetch data:", error);
  }
};