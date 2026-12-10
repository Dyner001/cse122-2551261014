const formDangKy = document.querySelector('.thedk');
const oHoTen = document.getElementById('ho-ten');
const oEmail = document.getElementById('email');
const oMatKhau = document.getElementById('mat-khau');
const oXacNhan = document.getElementById('xac-nhan');
const oBaoCao = document.getElementById('baocao');

const MAU_EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const kiemTraTruong = {
  'ho-ten': (giaTri) => {
    const ten = giaTri.trim();
    if (ten === '') return 'Vui lòng nhập họ và tên.';
    if (ten.length < 2) return 'Họ và tên phải có ít nhất 2 ký tự.';
    return '';
  },
  email: (giaTri) => {
    const email = giaTri.trim();
    if (email === '') return 'Vui lòng nhập email.';
    if (!MAU_EMAIL.test(email)) return 'Email không đúng định dạng.';
    return '';
  },
  'mat-khau': (giaTri) => {
    if (giaTri === '') return 'Vui lòng nhập mật khẩu.';
    if (giaTri.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự.';
    return '';
  },
  'xac-nhan': (giaTri) => {
    if (giaTri === '') return 'Vui lòng nhập lại mật khẩu.';
    if (giaTri !== oMatKhau.value) return 'Mật khẩu xác nhận không khớp.';
    return '';
  },
};

function capNhatTruong(input) {
  const loi = kiemTraTruong[input.id](input.value);
  const oThongBao = document.getElementById(`tb-${input.id}`);

  input.classList.toggle('loi', loi !== '');
  input.classList.toggle('ok', loi === '');

  oThongBao.className = loi === '' ? 'tb ok' : 'tb loi';
  oThongBao.textContent = loi === '' ? '✓ Hợp lệ' : `✗ ${loi}`;

  return loi === '';
}

[oHoTen, oEmail, oMatKhau, oXacNhan].forEach((input) => {
  input.addEventListener('input', () => {
    capNhatTruong(input);
    if (input === oMatKhau && oXacNhan.value !== '') {
      capNhatTruong(oXacNhan);
    }
  });
});

formDangKy.addEventListener('submit', (event) => {
  event.preventDefault();

  const cacTruong = [oHoTen, oEmail, oMatKhau, oXacNhan];
  let hopLe = true;
  let truongLoiDauTien = null;

  cacTruong.forEach((input) => {
    const ok = capNhatTruong(input);
    if (!ok && truongLoiDauTien === null) truongLoiDauTien = input;
    hopLe = hopLe && ok;
  });

  if (!hopLe) {
    oBaoCao.className = 'baocao';
    oBaoCao.textContent = '';
    truongLoiDauTien.focus();
    return;
  }

  oBaoCao.className = 'baocao hien';
  oBaoCao.textContent = '✓ Đăng ký thành công! Thông tin của bạn đã được xác nhận.';
});
