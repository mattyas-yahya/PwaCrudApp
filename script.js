let dataArr = JSON.parse(localStorage.getItem("dataArr")) || [];

const form = document.getElementById("dataForm");
const dataList = document.getElementById("dataList");

function renderTable() {
  dataList.innerHTML = "";
  dataArr.forEach((item, index) => {
    dataList.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td>
          <button class="btn btn-sm btn-warning" onclick="editData(${index})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteData(${index})">Hapus</button>
        </td>
      </tr>
    `;
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  dataArr.push({ name, email });
  localStorage.setItem("dataArr", JSON.stringify(dataArr));
  form.reset();
  renderTable();
});

function editData(index) {
  const item = dataArr[index];
  document.getElementById("name").value = item.name;
  document.getElementById("email").value = item.email;
  dataArr.splice(index, 1);
  localStorage.setItem("dataArr", JSON.stringify(dataArr));
  renderTable();
}

function deleteData(index) {
  dataArr.splice(index, 1);
  localStorage.setItem("dataArr", JSON.stringify(dataArr));
  renderTable();
}

renderTable();

// Daftarkan service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("Service Worker registered"));
}