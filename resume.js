// Print the resume using the browser's native print dialog.
const printButton = document.querySelector("#print-resume");
printButton?.addEventListener("click", () => window.print());
