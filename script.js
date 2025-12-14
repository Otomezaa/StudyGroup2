//arrow function
const greetings = (nama) => console.log(`Halo ${nama}, Selamat Siang.`)

//spread operator
//data awal
const dataNilai = {
    matkul: "Algoritma dan Pemrograman",
    nilai: 90,
    status: "Lulus"
};

//data tambahan
const dataTambahan = { semester: 2, aktif: true};

//menggabungkan dataNilai dan dataTambahan
const dataMahasiswa = {...dataNilai, ...dataTambahan};
console.log("Data Mahasiswa:", dataMahasiswa);

//fungsi async
const getDataMahasiswa = async (id) => {
    //try-catch
    try{
        console.log("Proses Ambil data dari server");

        //await-fetch
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)

        if(!response.ok){
            throw new Error("Mahasiswa tidak ditemukan di database kampus!");
        }

        const dataAPI = await response.json();
        //destructuring

        const {name, email, phone} = dataAPI;

        console.log("Data berhasil didapatkan!")

        return{
            id: id,
            namaLengkap: name,
            email: email,
            kontak: phone,
        };
    } catch(error){
        console.log("Terjadi Error:", error.message);
    } finally{
        console.log("Request Selesai");
    }
}

const main = async () => {
    const sukses = await getDataMahasiswa(1);
    console.log("Hasil Fetch Data Mahasiswa:", sukses);

    const gagal = await getDataMahasiswa(999);
    console.log("Error:", gagal);
};

main();