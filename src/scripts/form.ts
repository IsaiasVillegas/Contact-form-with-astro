import { showToast } from "../utils/toast";
import { isValidEmail } from "../utils/validators";

export function initForm() {
  const form = document.getElementById("form") as HTMLFormElement;
  if (!form) return;

  const fields = [
    {
      name: "firstName",
      condition: () => form.firstName.value.trim(),
    },
    {
      name: "lastName",
      condition: () => form.lastName.value.trim(),
    },
    {
      name: "emailA",
      condition: () => isValidEmail(form.emailA.value.trim()),
    },
    {
      name: "queryType",
      condition: () => form.querySelector('input[name="queryType"]:checked'),
    },
    {
      name: "message",
      condition: () => form.message.value.trim(),
    },
    {
      name: "terms",
      condition: () => form.terms.checked,
    },
  ];

  const showError = (field: string) => {
    const errorEl = document.querySelector(`[data-error="${field}"]`);
    const input = form.querySelector(`[name="${field}"]`);

    if (errorEl !== null) {
      errorEl.classList.remove("hidden");
    }

    if (input !== null) {
      input.classList.add("border-red", "focus:border-red");
      input.classList.remove("border-grey-500", "focus:border-green-600");
    }
  };

  const clearError = (field: string) => {
    const errorEl = document.querySelector(`[data-error="${field}"]`);
    const input = form.querySelector(`[name="${field}"]`);

    if (errorEl !== null) {
      errorEl.classList.add("hidden");
    }
    if (input !== null) {
      input.classList.remove("border-red", "focus:border-red");
      input.classList.add("border-grey-500", "focus:border-green-600");
    }
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    fields.forEach((field) => {
      if (!field.condition()) {
        showError(field.name);
        isValid = false;
      } else {
        clearError(field.name);
      }
    });

    if (isValid) {
      setTimeout(() => {
        showToast(2000);
        form.reset();
      }, 500);
    }
  });
}
