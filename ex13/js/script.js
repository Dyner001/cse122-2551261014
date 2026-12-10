const oGioChuc = document.getElementById('gio-chuc');
const oGioDonVi = document.getElementById('gio-dv');
const oPhutChuc = document.getElementById('phut-chuc');
const oPhutDonVi = document.getElementById('phut-dv');
const oGiayChuc = document.getElementById('giay-chuc');
const oGiayDonVi = document.getElementById('giay-dv');
const khoiChao = document.getElementById('loi-chao');

function ganSo(oAnh, so) {
  oAnh.src = `images/0${so}.gif`;
}

function capNhatLoiChao() {
  const gio = new Date().getHours();
  let loiChao = 'Chào buổi tối!';
  if (gio < 12) loiChao = 'Chào buổi sáng!';
  else if (gio < 18) loiChao = 'Chào buổi chiều!';
  khoiChao.textContent = loiChao;
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  ganSo(oGioChuc, Math.floor(gio / 10));
  ganSo(oGioDonVi, gio % 10);
  ganSo(oPhutChuc, Math.floor(phut / 10));
  ganSo(oPhutDonVi, phut % 10);
  ganSo(oGiayChuc, Math.floor(giay / 10));
  ganSo(oGiayDonVi, giay % 10);

  capNhatLoiChao();
}

capNhat();
setInterval(capNhat, 1000);
