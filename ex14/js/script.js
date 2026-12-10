const kyQuan = [
  {
    ten: 'Vịnh Hạ Long',
    anh: 'images/halong-bay.jpg',
    moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
  },
  {
    ten: 'Hang Sơn Đoòng',
    anh: 'images/son-doong-cave.jpg',
    moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
  },
  {
    ten: 'Thác Bản Giốc',
    anh: 'images/ban-gioc-falls.jpg',
    moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
  },
  {
    ten: 'Fansipan',
    anh: 'images/fansipan.jpg',
    moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
  },
  {
    ten: 'Đồng bằng sông Cửu Long',
    anh: 'images/mekong-delta.jpg',
    moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
  },
  {
    ten: 'Động Phong Nha',
    anh: 'images/phong-nha-cave.jpg',
    moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
  },
];

const luoiKyQuan = document.querySelector('.luoiky-quan');

kyQuan.forEach((kyQuanItem, chiSo) => {
  const the = document.createElement('article');
  the.className = 'the';

  const anh = document.createElement('img');
  anh.src = kyQuanItem.anh;
  anh.alt = kyQuanItem.ten;

  const thanThe = document.createElement('div');
  thanThe.className = 'than-the';

  const tieuDe = document.createElement('h3');
  tieuDe.textContent = `${chiSo + 1}. ${kyQuanItem.ten}`;

  const moTa = document.createElement('p');
  moTa.textContent = kyQuanItem.moTa;

  thanThe.append(tieuDe, moTa);
  the.append(anh, thanThe);
  luoiKyQuan.append(the);
});
