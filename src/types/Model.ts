export const images = [
  {
    id: 1,
    name: '고다온',
    img_src: 'puppy3.png',
    profile_img: '/students/id_1.png',
  },
  {
    id: 2,
    name: '김세린',
    img_src: 'rabbit.png',
    profile_img: '/students/id_2.png',
  },
  {
    id: 3,
    name: '김아인',
    img_src: 'galaxy2.png',
    profile_img: '/students/id_3.png',
  },
  {
    id: 4,
    name: '김연서',
    img_src: 'puppy4.png',
    profile_img: '/students/id_4.png',
  },
  {
    id: 5,
    name: '문현준',
    img_src: 'puppy_1.png',
    profile_img: '/students/id_5.png',
  },
  {
    id: 6,
    name: '박세준',
    img_src: 'galaxy2.png',
    profile_img: '/students/id_6.png',
  },
  {
    id: 7,
    name: '박태빈',
    img_src: 'galaxy.png',
    profile_img: '/students/id_7.png',
  },
  {
    id: 8,
    name: '손다온',
    img_src: 'chick2.png',
    profile_img: '/students/id_8.png',
  },
  {
    id: 9,
    name: '송현우',
    img_src: 'pokemon2.png',
    profile_img: '/students/id_9.png',
  },
  {
    id: 10,
    name: '이강민',
    img_src: 'blackhole.png',
    profile_img: '/students/id_10.png',
  },
  {
    id: 11,
    name: '임다니',
    img_src: 'axolotl.png',
    profile_img: '/students/id_11.png',
  },
  {
    id: 12,
    name: '한이준',
    img_src: 'galaxy.png',
    profile_img: '/students/id_12.png',
  },
]

export function findObjectById(array, idToFind) {
  return array.find((student) => student.id === idToFind)
}
