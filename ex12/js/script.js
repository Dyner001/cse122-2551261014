const formLich = document.getElementById('formlich');
const oNgay = document.getElementById('ngay');
const oThang = document.getElementById('thang');
const oNam = document.getElementById('nam');
const khoiNam = document.querySelector('.tolich .nam');
const khoiThang = document.querySelector('.tolich .thang');
const khoiNgay = document.querySelector('.tolich .ngay');
const khoiThu = document.querySelector('.tolich .thu');
const khoiChao = document.getElementById('loi-chao');

const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function vietHoaDau(chuoi) {
  return chuoi.replace(/(^|\s)\p{L}/gu, (kyTu) => kyTu.toUpperCase());
}

function inLich(ngay, thang, nam) {
  const moc = new Date(nam, thang - 1, ngay);
  khoiNam.textContent = moc.getFullYear();
  khoiThang.textContent = `Tháng ${moc.getMonth() + 1}`;
  khoiNgay.textContent = moc.getDate();
  khoiThu.textContent = vietHoaDau(dinhDangThu.format(moc));
}

function capNhatLoiChao() {
  const gio = new Date().getHours();
  let loiChao = 'Chào buổi tối!';
  if (gio < 12) loiChao = 'Chào buổi sáng!';
  else if (gio < 18) loiChao = 'Chào buổi chiều!';
  khoiChao.textContent = loiChao;
}

formLich.addEventListener('submit', (event) => {
  event.preventDefault();
  inLich(Number(oNgay.value), Number(oThang.value), Number(oNam.value));
});

const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();
inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
capNhatLoiChao();
