const API_URL = "http://localhost:3000/recursos";

document.getElementById("getBtn").onclick = async () => {
  const res = await fetch(API_URL);
  document.getElementById("getResponse").textContent = await res.text();
};

document.getElementById("postBtn").addEventListener("click", async (e) => {
    e.preventDefault();
    const data = document.getElementById("postData").value;
    const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: data,
    });
    document.getElementById("postResponse").textContent = await res.text();
});

document.getElementById("putBtn").onclick = async () => {
  const id = document.getElementById("putId").value;
  const data = document.getElementById("putData").value;
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: data,
  });
  document.getElementById("putResponse").textContent = await res.text();
};

document.getElementById("patchBtn").onclick = async () => {
  const id = document.getElementById("patchId").value;
  const data = document.getElementById("patchData").value;
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: data,
  });
  document.getElementById("patchResponse").textContent = await res.text();
};

document.getElementById("deleteBtn").onclick = async () => {
  const id = document.getElementById("deleteId").value;
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  document.getElementById("deleteResponse").textContent = res.ok
    ? "Eliminado correctamente"
    : "Error al eliminar";
};



  //axios
axios.get('http://localhost:3000/usuarios/1')
.then(response => {
  console.log(response.data);
})
.catch(error => {
  console.error('Error fetching data:', error.message);
});