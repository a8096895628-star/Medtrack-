let patients = [];

function addPatient() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let disease = document.getElementById("disease").value;

  if (name === "" || age === "" || disease === "") {
    alert("Please fill all fields");
    return;
  }

  let patient = { name, age, disease };
  patients.push(patient);

  displayPatients();

  // clear inputs
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("disease").value = "";
}

function displayPatients() {
  let table = document.getElementById("tableBody");
  table.innerHTML = "";

  patients.forEach(p => {
    let row = `<tr>
      <td>${p.name}</td>
      <td>${p.age}</td>
      <td>${p.disease}</td>
    </tr>`;
    table.innerHTML += row;
  });
}
