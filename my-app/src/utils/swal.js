import Swal from 'sweetalert2';

// Toast notifikasi cepat (pojok kanan atas)
const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2200,
  timerProgressBar: true,
});

export function notifySuccess(title = 'Berhasil', text = '') {
  return Toast.fire({
    icon: 'success',
    title,
    text,
  });
}

export function notifyError(title = 'Terjadi Kesalahan', text = '') {
  return Swal.fire({
    icon: 'error',
    title,
    text,
    confirmButtonColor: '#c62828',
    confirmButtonText: 'OK',
  });
}

export function notifyWarning(title = 'Perhatian', text = '') {
  return Swal.fire({
    icon: 'warning',
    title,
    text,
    confirmButtonColor: '#c62828',
    confirmButtonText: 'Mengerti',
  });
}

export async function confirmAction({
  title = 'Apakah Anda yakin?',
  text = 'Tindakan ini tidak dapat dibatalkan.',
  confirmButtonText = 'Ya, Lanjutkan',
  cancelButtonText = 'Batal',
  icon = 'warning',
} = {}) {
  const result = await Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonColor: '#c62828',
    cancelButtonColor: '#6b7280',
    confirmButtonText,
    cancelButtonText,
    reverseButtons: true,
  });

  return Boolean(result.isConfirmed);
}