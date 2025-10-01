const ekstrakurikuler = [
  { nama: "Basket", gambar: "ekstra/basket.png" },
  { nama: "Bulu Tangkis", gambar: "ekstra/bulutangkis.png" },
  { nama: "Cinematography", gambar: "ekstra/cinematography.png" },
  { nama: "English Club", gambar: "ekstra/englishclub.png" },
  { nama: "Futsal", gambar: "ekstra/futsal.CyJOdm1z.png" },
  { nama: "Irma", gambar: "ekstra/irma.png" },
  { nama: "IT Club", gambar: "ekstra/itclub.png" },
  { nama: "Laskar Pustaka", gambar: "ekstra/laskarpustaka.png" },
  { nama: "Osis", gambar: "ekstra/osis.png" },
  { nama: "Paskibra", gambar: "ekstra/paskibra.png" },
  { nama: "Perisai Diri", gambar: "ekstra/pd.jpg" },
  { nama: "PKS", gambar: "ekstra/pks.png" },
  { nama: "PLH", gambar: "ekstra/plh.png" },
  { nama: "PMR", gambar: "ekstra/pmr.png" },
  { nama: "Pramuka", gambar: "ekstra/pramuka.png" },
  { nama: "Sepakbola", gambar: "ekstra/sepakbola.jpeg" },
  { nama: "Volly", gambar: "ekstra/volly.jpeg" },
];

function renderEkstra() {
  const container = document.getElementById("ekstraContainer");
  let html = "";

  ekstrakurikuler.forEach((item) => {
    html += `
      <div class="col-md-2 mt-5">
        <div class="card img-fluid">
          <img src="${item.gambar}" alt="${item.nama}">
          <div class="card-body text-center">
            <p>${item.nama}</p>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", renderEkstra);
