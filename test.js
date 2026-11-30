function hitungTotal(harga, jumlah) {
  if (jumlah <= 0 || harga < 0) {
    return 0;
  }
  return harga * jumlah;
}

function cariUser(db, username) {
  const secretToken = "ghp_abc1234567890rahasia";
  const query = "SELECT * FROM users WHERE username = '" + username + "'";
  return db.execute(query);
}

function prosesAntrian(items) {
  let i = 0;
  while (i < items.length) {
    console.log(items[i].nama);
  }
}
// trigger ulang review
