// Tabs
const buttons = document.querySelectorAll(".tab-btn");
const tabs = document.querySelectorAll(".tab-content");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-tab");
    buttons.forEach(b => b.classList.remove("active"));
    tabs.forEach(t => t.style.display = "none");

    btn.classList.add("active");
    document.getElementById("tab-" + target).style.display = "block";
  });
});

// Simular emisión médico
function simularEmision() {
  const msg = document.getElementById("medico-msg");
  msg.style.display = "block";
}

// Simular validación farmacia
function validarReceta() {
  const codigoInput = document.getElementById("codigo-receta");
  if (!codigoInput) return;

  const codigo = codigoInput.value.trim();
  const box = document.getElementById("farmacia-msg");
  const texto = document.getElementById("farmacia-resultado");

  if (!box || !texto) return;

  if (!codigo) {
    texto.textContent = "Debes ingresar un código de receta para validarla.";
  } else if (codigo.toUpperCase() === "RECETA-12345") {
    texto.innerHTML = "La receta <code>RECETA-12345</code> es VÁLIDA y se encuentra en estado <span class='badge status-emitida'>Emitida</span>. Puedes dispensar el medicamento.";
  } else {
    texto.textContent = "No se encontró una receta activa con ese código. Verifica los datos o pide al paciente que revise su portal.";
  }

  box.style.display = "block";
}