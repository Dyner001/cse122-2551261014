const anhHoa = document.getElementById('anh-hoa');
const cacNut = document.querySelectorAll('.nut-hieu-ung');
const DANH_SACH_HIEU_UNG = [
  'gray', 'xray', 'invert', 'flip-h', 'flip-v', 'glow', 'shadow',
  'bold-shadow', 'dropshadow', 'blur', 'wave', 'mask', 'alpha',
];

function apDungHieuUng(khoa) {
  DANH_SACH_HIEU_UNG.forEach((ten) => {
    anhHoa.classList.toggle(`hieu-ung-${ten}`, ten === khoa);
  });
}

cacNut.forEach((nut) => {
  nut.addEventListener('click', () => {
    cacNut.forEach((khac) => {
      const duocChon = khac === nut;
      khac.classList.toggle('dang-chon', duocChon);
      khac.setAttribute('aria-pressed', duocChon ? 'true' : 'false');
    });
    apDungHieuUng(nut.dataset.hieuUng);
  });
});
