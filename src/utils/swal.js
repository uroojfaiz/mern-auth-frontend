import Swal from "sweetalert2";

const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  background: "#1e1b4b",
  color: "#e2e8f0",
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  },
});

export const showSuccess = (message) =>
  Toast.fire({ icon: "success", title: message });

export const showError = (message) =>
  Toast.fire({ icon: "error", title: message });

export const showWarning = (message) =>
  Toast.fire({ icon: "warning", title: message });

export const showInfo = (message) =>
  Toast.fire({ icon: "info", title: message });

export const confirmLogout = () =>
  Swal.fire({
    title: "Log Out?",
    text: "Are you sure you want to log out of your account?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Yes, Log Out",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6366f1",
    background: "#1e1b4b",
    color: "#e2e8f0",
    backdrop: "rgba(0,0,0,0.6)",
    customClass: {
      popup: "swal-popup",
      title: "swal-title",
    },
  });

export const showAccountCreated = () =>
  Swal.fire({
    title: "Account Created!",
    text: "Your account has been created successfully. Welcome aboard!",
    icon: "success",
    confirmButtonText: "Get Started",
    confirmButtonColor: "#6366f1",
    background: "#1e1b4b",
    color: "#e2e8f0",
    backdrop: "rgba(0,0,0,0.6)",
    timer: 2500,
    timerProgressBar: true,
  });
