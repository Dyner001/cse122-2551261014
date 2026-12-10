const danhSachViec = [
  { ten: 'Học HTML5 cơ bản', xong: true },
  { ten: 'Làm bài tập JavaScript', xong: false },
  { ten: 'Ôn tập CSS Grid', xong: false },
];

const form = document.querySelector('.thanh-nhap');
const oNhap = document.getElementById('viec-moi');
const danhSachEl = document.getElementById('danh-sach');
const thongKeEl = document.getElementById('thong-ke');

function veDanhSach() {
  danhSachEl.innerHTML = '';

  danhSachViec.forEach((viec, chiSo) => {
    const li = document.createElement('li');
    if (viec.xong) li.classList.add('done');

    const nutKiem = document.createElement('button');
    nutKiem.type = 'button';
    nutKiem.className = 'o-kiem';
    nutKiem.setAttribute('aria-pressed', String(viec.xong));
    nutKiem.setAttribute(
      'aria-label',
      viec.xong ? 'Bỏ đánh dấu hoàn thành' : 'Đánh dấu hoàn thành'
    );

    const ten = document.createElement('span');
    ten.className = 'ten-viec';
    ten.textContent = viec.ten;

    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.className = 'nut-xoa';
    nutXoa.textContent = 'Xoá';

    li.append(nutKiem, ten, nutXoa);

    li.addEventListener('click', () => {
      danhSachViec[chiSo].xong = !danhSachViec[chiSo].xong;
      veDanhSach();
    });

    nutXoa.addEventListener('click', (event) => {
      event.stopPropagation();
      danhSachViec.splice(chiSo, 1);
      veDanhSach();
    });

    danhSachEl.append(li);
  });

  const chuaXong = danhSachViec.filter((viec) => !viec.xong).length;
  thongKeEl.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const ten = oNhap.value.trim();
  if (ten === '') return;
  danhSachViec.push({ ten, xong: false });
  oNhap.value = '';
  veDanhSach();
  oNhap.focus();
});

veDanhSach();
