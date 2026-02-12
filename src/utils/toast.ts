export function showToast(duraction = 3000) {
  const toast = document.getElementById("success-toast");
  if (!toast) return;

  toast.classList.remove("opacity-0", "invisible", "-translate-y-4");
  toast.classList.add("opacity-100", "visible", "translate-y-0");

  setTimeout(() => {
    toast.classList.remove("opacity-100", "visible", "translate-y-0");
    toast.classList.add("opacity-0", "invisible", "-translate-y-4");
  }, duraction);
}
