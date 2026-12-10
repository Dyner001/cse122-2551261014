const oPhepTinh = document.getElementById('phep-tinh');
const oKetQua = document.getElementById('ket-qua');
const cacNut = document.querySelectorAll('.ban-phim button');

const TOAN_TU = ['+', '−', '×', '÷', '%'];
let bieuThuc = '';
let vuaBang = false;

function veManHinh() {
  oPhepTinh.textContent = bieuThuc;
}

function kyTuCuoi() {
  return bieuThuc.slice(-1);
}

function themChuSo(ky) {
  if (vuaBang) {
    bieuThuc = '';
    vuaBang = false;
  }

  if (ky === '.') {
    const soHienTai = bieuThuc.match(/[\d.]*$/)[0];
    if (soHienTai.includes('.')) return;
    if (soHienTai === '') bieuThuc += '0';
  }

  bieuThuc += ky;
  veManHinh();
}

function themToanTu(op) {
  if (vuaBang) {
    bieuThuc = '';
    vuaBang = false;
  }

  if (bieuThuc === '') {
    if (op === '−') bieuThuc = '−';
    veManHinh();
    return;
  }

  if (TOAN_TU.includes(kyTuCuoi())) {
    if (bieuThuc.length === 1) return;
    bieuThuc = bieuThuc.replace(/\s?[+−×÷%]\s?$/, '');
  }

  if (kyTuCuoi() === '(') {
    if (op === '−') bieuThuc += '−';
    veManHinh();
    return;
  }

  bieuThuc += ` ${op} `;
  veManHinh();
}

function themMoNgoac() {
  if (vuaBang) {
    bieuThuc = '';
    vuaBang = false;
  }
  bieuThuc += '(';
  veManHinh();
}

function themDongNgoac() {
  const mo = (bieuThuc.match(/\(/g) || []).length;
  const dong = (bieuThuc.match(/\)/g) || []).length;
  const cuoi = kyTuCuoi();
  if (mo > dong && cuoi !== '' && !TOAN_TU.includes(cuoi) && cuoi !== '(') {
    bieuThuc += ')';
    veManHinh();
  }
}

function tinhBieuThuc(chuoi) {
  const s = chuoi.replace(/\s+/g, '');
  const tokens = [];
  let i = 0;

  while (i < s.length) {
    const c = s[i];
    if ('0123456789.'.includes(c)) {
      let so = '';
      while (i < s.length && '0123456789.'.includes(s[i])) {
        so += s[i];
        i++;
      }
      if (so === '.' || (so.match(/\./g) || []).length > 1) {
        throw new Error('Số không hợp lệ');
      }
      tokens.push(parseFloat(so));
    } else if ('+−×÷%()'.includes(c)) {
      tokens.push(c);
      i++;
    } else {
      throw new Error('Ký tự không hợp lệ');
    }
  }

  let pos = 0;
  const xem = () => tokens[pos];

  function docBieuThuc() {
    let giaTri = docHang();
    while (xem() === '+' || xem() === '−') {
      const op = tokens[pos++];
      const phai = docHang();
      giaTri = op === '+' ? giaTri + phai : giaTri - phai;
    }
    return giaTri;
  }

  function docHang() {
    let giaTri = docNhanTu();
    while (xem() === '×' || xem() === '÷' || xem() === '%') {
      const op = tokens[pos++];
      const phai = docNhanTu();
      if (op === '×') giaTri *= phai;
      else if (op === '÷') giaTri /= phai;
      else giaTri %= phai;
    }
    return giaTri;
  }

  function docNhanTu() {
    const t = xem();
    if (t === '−') {
      pos++;
      return -docNhanTu();
    }
    if (t === '+') {
      pos++;
      return docNhanTu();
    }
    if (t === '(') {
      pos++;
      const giaTri = docBieuThuc();
      if (xem() !== ')') throw new Error('Thiếu dấu ngoặc đóng');
      pos++;
      return giaTri;
    }
    if (typeof t !== 'number') throw new Error('Biểu thức không hợp lệ');
    pos++;
    return t;
  }

  const ketQua = docBieuThuc();
  if (pos < tokens.length) throw new Error('Biểu thức không hợp lệ');
  return ketQua;
}

function tinhKetQua() {
  if (bieuThuc.trim() === '') return;
  try {
    const ketQua = tinhBieuThuc(bieuThuc);
    if (!Number.isFinite(ketQua)) throw new Error('Kết quả không hợp lệ');
    oKetQua.textContent = String(parseFloat(ketQua.toPrecision(12)));
  } catch (loi) {
    oKetQua.textContent = 'Lỗi';
  }
  vuaBang = true;
}

function xoaHet() {
  bieuThuc = '';
  vuaBang = false;
  oPhepTinh.textContent = '';
  oKetQua.textContent = '0';
}

function xoaMotKyTu() {
  if (vuaBang) return;
  if (/\s[+−×÷%]\s$/.test(bieuThuc)) {
    bieuThuc = bieuThuc.replace(/\s[+−×÷%]\s$/, '');
  } else {
    bieuThuc = bieuThuc.slice(0, -1);
  }
  veManHinh();
  if (bieuThuc === '') oKetQua.textContent = '0';
}

function xuLyGiaTri(giaTri) {
  if (giaTri === 'C') {
    xoaHet();
  } else if (giaTri === '=') {
    tinhKetQua();
  } else if (TOAN_TU.includes(giaTri)) {
    themToanTu(giaTri);
  } else if (giaTri === '(') {
    themMoNgoac();
  } else if (giaTri === ')') {
    themDongNgoac();
  } else {
    themChuSo(giaTri);
  }
}

cacNut.forEach((nut) => {
  nut.addEventListener('click', () => {
    xuLyGiaTri(nut.dataset.giaTri);
  });
});

document.addEventListener('keydown', (event) => {
  const phim = event.key;
  const bangPhim = {
    '*': '×',
    '/': '÷',
    x: '×',
    X: '×',
    '-': '−',
    Enter: '=',
    '=': '=',
    Escape: 'C',
    Backspace: null,
  };

  if (/^[0-9.]$/.test(phim) || ['+', '%', '(', ')'].includes(phim)) {
    event.preventDefault();
    xuLyGiaTri(phim);
  } else if (phim in bangPhim) {
    event.preventDefault();
    if (phim === 'Backspace') xoaMotKyTu();
    else xuLyGiaTri(bangPhim[phim]);
  }
});
